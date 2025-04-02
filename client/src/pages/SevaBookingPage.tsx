import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSevaBookingSchema, type SevaItem, type SevaGroup } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { CalendarIcon, Clock, Church, Search, Users, Filter } from "lucide-react";
import HeroSection from "@/components/HeroSection";

const bookingFormSchema = insertSevaBookingSchema.extend({
  sevaDate: z.date(),
  bookingDate: z.date().default(() => new Date()),
  devoteeId: z.number(),
  status: z.string().default("pending"),
});

interface SevaBookingPageProps {
  sevaItemId?: number;
}

export default function SevaBookingPage({ sevaItemId }: SevaBookingPageProps) {
  const { toast } = useToast();
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch seva groups
  const { data: sevaGroups = [] } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  // Fetch seva items
  const { data: allSevaItems = [], isLoading: isLoadingItems } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });

  // Get enabled seva groups only
  const enabledSevaGroups = sevaGroups.filter(group => group.isEnabled);
  
  // Get set of enabled group IDs for efficient lookup
  const enabledGroupIds = new Set(enabledSevaGroups.map(group => group.id));
  
  // Filter seva items based on:
  // 1. Selected group (if any)
  // 2. Search query
  // 3. Only show items from enabled groups
  const filteredSevaItems = allSevaItems.filter((item) => {
    // Check if item belongs to an enabled group
    const belongsToEnabledGroup = enabledGroupIds.has(item.groupId);
    
    // Check if item matches selected group (if any)
    const matchesGroup = selectedGroup ? item.groupId === selectedGroup : true;
    
    // Check if item matches search query (if any)
    const matchesSearch = searchQuery
      ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sevaType.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    
    return belongsToEnabledGroup && matchesGroup && matchesSearch;
  });

  // Fetch actual devotees from the API
  const { data: fetchedDevotees = [] } = useQuery<any[]>({
    queryKey: ["/api/devotees"],
  });

  // Combine fetched devotees with a "New Devotee" option
  const devotees = [
    { id: -1, name: "New Devotee (Enter details below)" },
    ...fetchedDevotees
  ];

  const [isNewDevotee, setIsNewDevotee] = useState(false);
  const [devoteeDetails, setDevoteeDetails] = useState({
    name: "",
    mobileNumber: "",
  });

  // Set up the form
  const form = useForm<z.infer<typeof bookingFormSchema>>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      bookingDate: new Date(),
      status: "pending",
      paymentType: "online",
      transactionId: "",
      sevaItemId: sevaItemId,
    },
  });
  
  // Effect to set the form values when a specific seva item is selected (either from URL or UI)
  useEffect(() => {
    if (sevaItemId && allSevaItems.length > 0) {
      const selectedItem = allSevaItems.find(item => item.id === sevaItemId);
      if (selectedItem) {
        form.setValue("sevaItemId", selectedItem.id);
        form.setValue("amount", selectedItem.amount);
        form.setValue("sevaTime", selectedItem.sevaTime);
        
        // Scroll to booking form after a short delay to ensure the DOM is ready
        setTimeout(() => {
          document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
        }, 500);
      }
    }
  }, [sevaItemId, allSevaItems, form]);

  // Booking mutation
  const bookingMutation = useMutation({
    mutationFn: async (data: z.infer<typeof bookingFormSchema>) => {
      // Convert dates to string format expected by the API
      const formattedData = {
        ...data,
        sevaDate: format(data.sevaDate, "yyyy-MM-dd"),
        bookingDate: format(data.bookingDate, "yyyy-MM-dd"),
      };
      
      const response = await apiRequest("POST", "/api/seva-bookings", formattedData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Seva Booking Successful",
        description: "Your seva has been scheduled successfully.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-bookings"] });
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: error.message || "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Handle form submission
  const onSubmit = async (values: z.infer<typeof bookingFormSchema>) => {
    // Check if this is a new devotee
    if (isNewDevotee && devoteeDetails.name) {
      try {
        // First create the new devotee
        const newDevoteeResponse = await apiRequest("POST", "/api/devotees", {
          name: devoteeDetails.name,
          mobileNumber: devoteeDetails.mobileNumber,
          devoteeGroup: "new"
        });
        
        if (!newDevoteeResponse.ok) {
          throw new Error("Failed to create new devotee");
        }
        
        const newDevotee = await newDevoteeResponse.json();
        
        // Update the values with the new devotee ID
        values.devoteeId = newDevotee.id;
        
        // Now submit the booking with the new devotee ID
        bookingMutation.mutate(values);
        
        // Show success message
        toast({
          title: "New devotee registered",
          description: "Successfully registered and connected to this booking.",
        });
      } catch (error) {
        toast({
          title: "Registration Failed",
          description: "Could not register new devotee. Please try again.",
          variant: "destructive",
        });
      }
    } else {
      // Regular submission with existing devotee
      bookingMutation.mutate(values);
    }
  };

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Seva Booking"
        subtitle="Book temple services and contribute to the temple's activities"
        imageUrl="/images/temple-services-bg.jpg"
        height="sm"
      />

      <div className="container py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content - Seva items listing */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <h2 className="text-2xl font-bold text-orange-800">Available Sevas</h2>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name or type..."
                    className="pl-8 w-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <Select 
                  value={selectedGroup?.toString() || "all"} 
                  onValueChange={(value) => setSelectedGroup(value === "all" ? null : Number(value))}
                >
                  <SelectTrigger className="w-full md:w-48">
                    <div className="flex items-center">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="All Categories" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {/* Only show enabled groups in the dropdown */}
                    {enabledSevaGroups.map((group) => (
                      <SelectItem key={group.id} value={group.id.toString()}>
                        {group.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {isLoadingItems ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading available sevas...</p>
              </div>
            ) : filteredSevaItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredSevaItems.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-all duration-300 hover:border-orange-200">
                    <CardHeader className="p-4 pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg font-medium text-orange-800">{item.name}</CardTitle>
                        <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                          ₹{item.amount}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{item.sevaTime}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-1">
                      <Badge variant="outline" className="mb-2 bg-orange-50 border-orange-200 text-orange-700">
                        {item.sevaType}
                      </Badge>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {item.instructions || "No special instructions."}
                      </p>
                      <div className="text-xs text-muted-foreground">
                        {sevaGroups.find(g => g.id === item.groupId)?.name}
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button
                        className="w-full bg-orange-600 hover:bg-orange-700"
                        onClick={() => {
                          form.setValue("sevaItemId", item.id);
                          form.setValue("amount", item.amount);
                          form.setValue("sevaTime", item.sevaTime);
                          // Scroll to booking form
                          document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        Book Now
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 border rounded-lg bg-muted/20">
                <Church className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No seva items found matching your criteria.</p>
                <Button
                  variant="link"
                  className="mt-2 text-orange-600"
                  onClick={() => {
                    setSelectedGroup(null);
                    setSearchQuery("");
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar - Booking form */}
          <div id="booking-form" className="space-y-6">
            <Card className="border-orange-100 sticky top-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-orange-800">Book a Seva</CardTitle>
                <CardDescription>
                  Fill out this form to book a seva at our temple
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="sevaItemId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Seva Type</FormLabel>
                          <Select
                            onValueChange={(value) => {
                              field.onChange(Number(value));
                              const selectedItem = allSevaItems.find(item => item.id === Number(value));
                              if (selectedItem) {
                                form.setValue("amount", selectedItem.amount);
                                form.setValue("sevaTime", selectedItem.sevaTime);
                              }
                            }}
                            value={field.value?.toString()}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a seva" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {/* Only show items from enabled groups in the dropdown */}
                              {allSevaItems
                                .filter(item => enabledGroupIds.has(item.groupId))
                                .map((item) => (
                                <SelectItem key={item.id} value={item.id.toString()}>
                                  {item.name} (₹{item.amount})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="devoteeId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Devotee</FormLabel>
                          <Select
                            onValueChange={(value) => {
                              const selectedId = Number(value);
                              field.onChange(selectedId);
                              setIsNewDevotee(selectedId === -1);
                            }}
                            value={field.value?.toString()}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select devotee" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {devotees.map((devotee) => (
                                <SelectItem key={devotee.id} value={devotee.id.toString()}>
                                  {devotee.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {isNewDevotee && (
                      <>
                        <div className="space-y-4 border p-3 rounded-md border-orange-200 bg-orange-50">
                          <h4 className="text-sm font-medium">New Devotee Details</h4>
                          
                          <div className="grid gap-3">
                            <div className="space-y-2">
                              <Label htmlFor="devotee-name">Devotee Name</Label>
                              <Input 
                                id="devotee-name"
                                placeholder="Enter devotee name" 
                                value={devoteeDetails.name}
                                onChange={(e) => setDevoteeDetails({...devoteeDetails, name: e.target.value})}
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="devotee-mobile">Mobile Number</Label>
                              <Input 
                                id="devotee-mobile"
                                placeholder="Enter mobile number" 
                                value={devoteeDetails.mobileNumber}
                                onChange={(e) => setDevoteeDetails({...devoteeDetails, mobileNumber: e.target.value})}
                              />
                            </div>
                          </div>
                          
                          <p className="text-xs text-muted-foreground">
                            Note: For more detailed registration, please visit the{" "}
                            <Link href="/devotee/register" className="text-orange-600 hover:underline">
                              Devotee Registration
                            </Link>{" "}
                            page.
                          </p>
                        </div>
                      </>
                    )}

                    <FormField
                      control={form.control}
                      name="sevaDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Seva Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={`w-full pl-3 text-left font-normal ${
                                    !field.value && "text-muted-foreground"
                                  }`}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date()}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="paymentType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Payment Method</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select payment method" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="online">Online Payment</SelectItem>
                              <SelectItem value="cash">Cash</SelectItem>
                              <SelectItem value="upi">UPI</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="transactionId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Transaction ID</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter transaction ID (if available)" 
                              value={field.value || ''}
                              onChange={field.onChange}
                              onBlur={field.onBlur} 
                              name={field.name}
                              ref={field.ref}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full bg-orange-600 hover:bg-orange-700"
                      disabled={bookingMutation.isPending}
                    >
                      {bookingMutation.isPending ? "Processing..." : "Book Seva"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Additional information */}
            <Card className="border-orange-100">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-orange-800">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <Users className="h-4 w-4 mt-1 text-orange-700" />
                  <div>
                    <p className="text-sm font-medium">New Devotee?</p>
                    <p className="text-xs text-muted-foreground">
                      Register as a devotee to book sevas and receive temple updates.
                    </p>
                    <Link href="/devotee/register">
                      <Button variant="link" className="h-auto p-0 text-orange-600">
                        Register Now
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Church className="h-4 w-4 mt-1 text-orange-700" />
                  <div>
                    <p className="text-sm font-medium">Seva Information</p>
                    <p className="text-xs text-muted-foreground">
                      For special arrangements or group bookings, please contact the temple office.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}