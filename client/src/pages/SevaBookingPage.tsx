import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Church, Clock, IndianRupee, Sparkles, Filter, Search } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { useUserAuth } from "@/hooks/useUserAuth";

const bookingFormSchema = insertSevaBookingSchema.extend({
  sevaDate: z.date(),
  bookingDate: z.date().default(() => new Date()),
  devoteeId: z.number().optional(),
  status: z.string().default("pending"),
});

interface SevaBookingPageProps {
  sevaItemId?: number;
}

export default function SevaBookingPage({ sevaItemId }: SevaBookingPageProps) {
  const { toast } = useToast();
  const { user, isLoading, isAuthenticated } = useUserAuth();
  const [, setLocation] = useLocation();
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSevaItem, setSelectedSevaItem] = useState<SevaItem | null>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to book sevas. Redirecting to login page...",
        variant: "destructive",
      });
      setTimeout(() => {
        setLocation("/users/login");
      }, 2000);
    }
  }, [isLoading, isAuthenticated, toast, setLocation]);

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
  const enabledGroupIds = new Set(enabledSevaGroups.map(group => group.id));

  // Filter seva items
  const filteredSevaItems = allSevaItems.filter((item) => {
    const belongsToEnabledGroup = enabledGroupIds.has(item.groupId);
    const matchesGroup = selectedGroup ? item.groupId === selectedGroup : true;
    const matchesSearch = searchQuery
      ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sevaType.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return belongsToEnabledGroup && matchesGroup && matchesSearch;
  });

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

  const bookingMutation = useMutation({
    mutationFn: async (data: z.infer<typeof bookingFormSchema>) => {
      const formattedData = {
        ...data,
        sevaDate: format(data.sevaDate, "yyyy-MM-dd"),
        bookingDate: format(data.bookingDate, "yyyy-MM-dd"),
        amount: data.amount.toString(),
      };

      const response = await apiRequest("POST", "/api/seva-bookings", formattedData);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Seva Booking Successful",
        description: "Your seva has been scheduled successfully.",
      });
      form.reset();
      setSelectedSevaItem(null);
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

  const onSubmit = async (values: z.infer<typeof bookingFormSchema>) => {
    try {
      if (!values.sevaDate) {
        toast({
          title: "Validation Error",
          description: "Please select a seva date.",
          variant: "destructive",
        });
        return;
      }

      bookingMutation.mutate(values);
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: error instanceof Error ? error.message : "Could not process booking. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 flex items-center justify-center">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-orange-800">Loading...</CardTitle>
            <CardDescription className="text-orange-600">
              Checking authentication status
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 flex items-center justify-center">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-orange-800">Authentication Required</CardTitle>
            <CardDescription className="text-orange-600">
              Please log in to book sevas and temple services
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-orange-700">
              You need to create an account or sign in to book sevas. This helps us manage your bookings and keep you updated about your services.
            </p>
            <div className="flex flex-col space-y-2">
              <Button
                onClick={() => setLocation("/users/login")}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                data-testid="button-sign-in"
              >
                Sign In
              </Button>
              <Button
                onClick={() => setLocation("/users/register")}
                variant="outline"
                className="w-full border-orange-300 text-orange-800 hover:bg-orange-50"
                data-testid="button-create-account"
              >
                Create Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <HeroSection
        title="Seva Booking"
        subtitle="Book temple services and contribute to the temple's divine activities"
        imageUrl="/images/temple-services-bg.jpg"
        height="sm"
      />

      <div className="container py-12 max-w-7xl mx-auto px-4">
        {/* Modern Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-800">Sacred Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-3">
            Choose Your Seva
          </h2>
          <p className="text-orange-700 max-w-2xl mx-auto">
            Select from our divine temple services and book your preferred date
          </p>
        </div>

        {/* Seva Groups Section */}
        {enabledSevaGroups.length > 0 && (
          <div className="mb-10">
            <h3 className="text-xl font-semibold text-orange-900 mb-6 flex items-center gap-2">
              <Church className="h-5 w-5 text-orange-600" />
              Seva Categories
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {/* All Categories Button */}
              <Card
                className={`group cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedGroup === null
                    ? 'border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-amber-50 shadow-md'
                    : 'border border-orange-200 hover:border-orange-400'
                }`}
                onClick={() => setSelectedGroup(null)}
                data-testid="card-group-all"
              >
                <CardContent className="p-4 text-center">
                  <div className="aspect-square rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center mb-3">
                    <Sparkles className={`h-8 w-8 ${selectedGroup === null ? 'text-orange-600' : 'text-orange-500 group-hover:text-orange-600'}`} />
                  </div>
                  <h4 className={`font-semibold text-sm ${selectedGroup === null ? 'text-orange-900' : 'text-orange-800'}`}>
                    All Sevas
                  </h4>
                  <p className="text-xs text-orange-600 mt-1">
                    {allSevaItems.filter(item => enabledGroupIds.has(item.groupId)).length} sevas
                  </p>
                </CardContent>
              </Card>

              {/* Seva Group Cards */}
              {enabledSevaGroups.map((group) => {
                const groupSevasCount = allSevaItems.filter(item => item.groupId === group.id).length;
                const groupImage = group.images && Array.isArray(group.images) && group.images.length > 0 
                  ? group.images[0] 
                  : null;

                return (
                  <Card
                    key={group.id}
                    className={`group cursor-pointer transition-all duration-300 hover:shadow-lg ${
                      selectedGroup === group.id
                        ? 'border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-amber-50 shadow-md'
                        : 'border border-orange-200 hover:border-orange-400'
                    }`}
                    onClick={() => setSelectedGroup(group.id)}
                    data-testid={`card-group-${group.id}`}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-gradient-to-br from-orange-100 to-amber-100">
                        {groupImage ? (
                          <img
                            src={groupImage}
                            alt={group.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Church className={`h-8 w-8 ${selectedGroup === group.id ? 'text-orange-600' : 'text-orange-500 group-hover:text-orange-600'}`} />
                          </div>
                        )}
                      </div>
                      <h4 className={`font-semibold text-sm ${selectedGroup === group.id ? 'text-orange-900' : 'text-orange-800'}`}>
                        {group.name}
                      </h4>
                      {group.description && (
                        <p className="text-xs text-orange-600 mt-1 line-clamp-2">
                          {group.description}
                        </p>
                      )}
                      <p className="text-xs text-orange-600 mt-1">
                        {groupSevasCount} seva{groupSevasCount !== 1 ? 's' : ''}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter Section */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search sevas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-orange-200 focus-visible:ring-orange-500"
              data-testid="input-search-seva"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <Select value={selectedGroup?.toString() || "all"} onValueChange={(value) => setSelectedGroup(value === "all" ? null : Number(value))}>
              <SelectTrigger className="w-full md:w-48 border-orange-200">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {enabledSevaGroups.map((group) => (
                  <SelectItem key={group.id} value={group.id.toString()}>
                    {group.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seva Items - Card Grid */}
          <div className="lg:col-span-2">
            {isLoadingItems ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
                <p className="text-orange-700 mt-4">Loading sevas...</p>
              </div>
            ) : filteredSevaItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredSevaItems.map((item) => (
                  <Card 
                    key={item.id} 
                    className={`group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                      selectedSevaItem?.id === item.id ? 'border-orange-500 bg-orange-50' : 'border-orange-100 hover:border-orange-300'
                    }`}
                    onClick={() => {
                      setSelectedSevaItem(item);
                      form.setValue("sevaItemId", item.id);
                      form.setValue("amount", item.amount);
                      form.setValue("sevaTime", item.sevaTime);
                    }}
                    data-testid={`card-seva-${item.id}`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg text-orange-900 group-hover:text-orange-700 transition-colors">
                            {item.name}
                          </CardTitle>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="bg-amber-50 border-amber-200 text-amber-700 text-xs">
                              {item.sevaType}
                            </Badge>
                          </div>
                        </div>
                        <div className="bg-orange-100 p-2 rounded-lg">
                          <Church className="h-5 w-5 text-orange-600" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>{item.sevaTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <IndianRupee className="h-5 w-5 text-orange-600" />
                          <span className="text-2xl font-bold text-orange-700">{item.amount}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        className={`w-full ${
                          selectedSevaItem?.id === item.id 
                            ? 'bg-orange-600 hover:bg-orange-700' 
                            : 'bg-orange-500 hover:bg-orange-600'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSevaItem(item);
                          form.setValue("sevaItemId", item.id);
                          form.setValue("amount", item.amount);
                          form.setValue("sevaTime", item.sevaTime);
                        }}
                        data-testid={`button-select-seva-${item.id}`}
                      >
                        {selectedSevaItem?.id === item.id ? 'Selected' : 'Select Seva'}
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Church className="h-16 w-16 text-orange-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-orange-800 mb-2">No Sevas Found</h3>
                <p className="text-gray-600">Try adjusting your filters</p>
              </div>
            )}
          </div>

          {/* Booking Form - Sticky Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4 border-2 border-orange-200 shadow-xl">
              <CardHeader className="bg-gradient-to-br from-orange-50 to-amber-50">
                <CardTitle className="text-xl text-orange-900 flex items-center gap-2">
                  <Church className="h-5 w-5" />
                  Complete Booking
                </CardTitle>
                <CardDescription>
                  Fill the details to confirm your seva booking
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {selectedSevaItem && (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-orange-900">{selectedSevaItem.name}</p>
                            <p className="text-sm text-orange-700">{selectedSevaItem.sevaTime}</p>
                          </div>
                          <p className="text-xl font-bold text-orange-600">₹{selectedSevaItem.amount}</p>
                        </div>
                      </div>
                    )}

                    <FormField
                      control={form.control}
                      name="sevaDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Seva Date *</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={`w-full justify-start text-left font-normal ${
                                    !field.value && "text-muted-foreground"
                                  }`}
                                  data-testid="button-select-date"
                                >
                                  <CalendarIcon className="mr-2 h-4 w-4" />
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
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

                    <div className="pt-4">
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white shadow-lg hover:shadow-xl transition-all py-6 text-lg font-semibold"
                        disabled={bookingMutation.isPending || !selectedSevaItem}
                        data-testid="button-submit-booking"
                      >
                        {bookingMutation.isPending ? (
                          <div className="flex items-center justify-center gap-2">
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                            <span>Processing...</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-2">
                            <Church className="h-5 w-5" />
                            <span>Confirm Booking</span>
                          </div>
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
