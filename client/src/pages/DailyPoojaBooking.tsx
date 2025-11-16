import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Plus, Trash2, Gift, IndianRupee, Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { GOTRAS, RASHIS, NAKSHATRAS, RASHI_NAKSHATRA_MAP, NAKSHATRA_RASHI_MAP } from "@shared/schema";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

interface SevaGroup {
  id: number;
  name: string;
  description: string;
  images: string[];
  isEnabled: boolean;
}

interface SevaItem {
  id: number;
  name: string;
  groupId: number;
  sevaTypeId: number | null;
  sevaType: string;
  amount: string;
  sevaTime: string;
  instructions: string | null;
}

interface SelectedSeva {
  sevaGroupId: number;
  sevaItemId: number;
  amount: string;
  sevaTime: string;
}

const bookingFormSchema = z.object({
  sevaKarthaName: z.string().min(2, "Name must be at least 2 characters"),
  gotra: z.string().min(1, "Please select a Gotra"),
  rashi: z.string().min(1, "Please select a Rashi"),
  nakshatra: z.string().min(1, "Please select a Nakshatra"),
  whatsappNumber: z.string().regex(/^[+]?[0-9]{10,15}$/, "Please enter a valid WhatsApp number"),
  sevaDate: z.date({ required_error: "Please select a date" }),
  paymentType: z.enum(["ONLINE"]),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

export default function DailyPoojaBooking() {
  const { toast } = useToast();
  const [selectedSevas, setSelectedSevas] = useState<SelectedSeva[]>([]);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      sevaKarthaName: "",
      gotra: "",
      rashi: "",
      nakshatra: "",
      whatsappNumber: "",
      paymentType: "ONLINE",
    },
  });

  // Auto-fill details when mobile number is entered
  const handleMobileNumberChange = async (mobile: string) => {
    // Update the form field
    form.setValue("whatsappNumber", mobile);

    // Check if current gotra is a custom value (not in predefined list)
    const currentGotra = form.getValues("gotra");
    const isCustomGotra = currentGotra && !(GOTRAS as readonly string[]).includes(currentGotra);

    // Clear all fields first (prevent stale data) EXCEPT custom gotras
    form.setValue("sevaKarthaName", "");
    if (!isCustomGotra) {
      form.setValue("gotra", ""); // Only clear if not custom
    }
    form.setValue("rashi", "");
    form.setValue("nakshatra", "");

    // Check if mobile number is valid (10-15 digits)
    const mobileRegex = /^[+]?[0-9]{10,15}$/;
    if (!mobileRegex.test(mobile)) {
      return; // Don't fetch if invalid
    }

    try {
      setIsLoadingDetails(true);
      const response = await fetch(`/api/booking-details-by-mobile/${mobile}`);
      
      if (response.ok) {
        const data = await response.json();
        
        // Auto-fill the form fields only if found
        form.setValue("sevaKarthaName", data.sevaKarthaName || "");
        // Only auto-fill gotra if user hasn't entered a custom one
        if (!isCustomGotra) {
          form.setValue("gotra", data.gotra || "");
        }
        form.setValue("rashi", data.rashi || "");
        form.setValue("nakshatra", data.nakshatra || "");
        
        toast({
          title: "Details Loaded",
          description: isCustomGotra 
            ? "Your previous booking details have been auto-filled! (Custom Gotra preserved)"
            : "Your previous booking details have been auto-filled!",
        });
      } else {
        // No previous booking found - fields already cleared above
        console.log("No previous booking found for this mobile number");
      }
    } catch (error) {
      // Silently fail - user can still enter details manually
      // Fields already cleared above
      console.log("No previous booking found for this mobile number");
    } finally {
      setIsLoadingDetails(false);
    }
  };

  const { data: sevaGroups = [] } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  // Get filtered Nakshatras based on selected Rashi
  const selectedRashi = form.watch("rashi");
  const selectedNakshatra = form.watch("nakshatra");
  
  // Only apply filtering when ONE field is selected, not both
  // This prevents "locking" the user into compatible-only selections
  const filteredNakshatras = selectedRashi && !selectedNakshatra
    ? RASHI_NAKSHATRA_MAP[selectedRashi] || NAKSHATRAS
    : NAKSHATRAS;

  // Get filtered Rashis based on selected Nakshatra
  const filteredRashis = selectedNakshatra && !selectedRashi
    ? NAKSHATRA_RASHI_MAP[selectedNakshatra] || RASHIS
    : RASHIS;

  // Clear Nakshatra if it's not valid for the selected Rashi
  useEffect(() => {
    const currentNakshatra = form.getValues("nakshatra");
    if (selectedRashi && currentNakshatra) {
      // Check if current Nakshatra is in the filtered list
      const isValidNakshatra = filteredNakshatras.includes(currentNakshatra as any);
      if (!isValidNakshatra) {
        form.setValue("nakshatra", "");
      }
    }
  }, [selectedRashi, filteredNakshatras, form]);

  // Clear Rashi if it's not valid for the selected Nakshatra
  useEffect(() => {
    const currentRashi = form.getValues("rashi");
    if (selectedNakshatra && currentRashi) {
      // Check if current Rashi is in the filtered list
      const isValidRashi = filteredRashis.includes(currentRashi as any);
      if (!isValidRashi) {
        form.setValue("rashi", "");
      }
    }
  }, [selectedNakshatra, filteredRashis, form]);

  const { data: sevaItems = [] } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });

  // Pre-populate selected seva from URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sevaId = urlParams.get('sevaId');
    const groupId = urlParams.get('groupId');
    const amount = urlParams.get('amount');
    const sevaTime = urlParams.get('sevaTime');
    
    if (sevaId && groupId && amount && sevaTime) {
      setSelectedSevas([{
        sevaGroupId: parseInt(groupId),
        sevaItemId: parseInt(sevaId),
        amount: amount,
        sevaTime: decodeURIComponent(sevaTime)
      }]);
    }
  }, []);

  // Filter Daily Pooja groups
  const dailyPoojaGroups = sevaGroups.filter(group => {
    const groupSevas = sevaItems.filter(item => item.groupId === group.id);
    return groupSevas.some(item => {
      const sevaType = item.sevaTypeId;
      return sevaType !== null;
    });
  });

  const getSevaItemsByGroup = (groupId: number) => {
    return sevaItems.filter(item => item.groupId === groupId);
  };

  const addSeva = () => {
    setSelectedSevas([...selectedSevas, { sevaGroupId: 0, sevaItemId: 0, amount: "0", sevaTime: "" }]);
  };

  const removeSeva = (index: number) => {
    setSelectedSevas(selectedSevas.filter((_, i) => i !== index));
  };

  const updateSeva = (index: number, field: keyof SelectedSeva, value: any) => {
    const updated = [...selectedSevas];
    updated[index] = { ...updated[index], [field]: value };

    // If group changes, reset item selection
    if (field === "sevaGroupId") {
      updated[index].sevaItemId = 0;
      updated[index].amount = "0";
      updated[index].sevaTime = "";
    }

    // If item changes, update amount and time
    if (field === "sevaItemId") {
      const item = sevaItems.find(si => si.id === value);
      if (item) {
        updated[index].amount = item.amount;
        updated[index].sevaTime = item.sevaTime;
      }
    }

    setSelectedSevas(updated);
  };

  const totalAmount = selectedSevas.reduce((sum, seva) => sum + parseFloat(seva.amount || "0"), 0);

  const bookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      if (selectedSevas.length === 0) {
        throw new Error("Please select at least one seva");
      }

      const validSevas = selectedSevas.filter(s => s.sevaGroupId > 0 && s.sevaItemId > 0);
      if (validSevas.length === 0) {
        throw new Error("Please complete all seva selections");
      }

      const bookingData = {
        sevaKarthaName: data.sevaKarthaName,
        gotra: data.gotra,
        rashi: data.rashi,
        nakshatra: data.nakshatra,
        whatsappNumber: data.whatsappNumber,
        sevaDate: format(data.sevaDate, "yyyy-MM-dd"),
        bookingDate: format(new Date(), "yyyy-MM-dd"),
        paymentType: data.paymentType,
        sevaItems: validSevas.map(s => ({
          sevaItemId: s.sevaItemId,
          groupId: s.sevaGroupId,
          amount: s.amount,
          sevaTime: s.sevaTime,
        })),
        totalAmount: totalAmount.toString(),
        status: "pending",
      };

      // Step 1: Create the booking first
      const bookingRes = await apiRequest("POST", "/api/daily-pooja-bookings", bookingData);
      const booking = await bookingRes.json();

      // Step 2: Initiate CC Avenue payment
      const paymentData = {
        orderId: `BOOKING_${booking.id}_${Date.now()}`,
        amount: totalAmount.toFixed(2),
        billingName: data.sevaKarthaName,
        billingEmail: 'booking@temple.com', // Use temple email or collect from user
        billingTel: data.whatsappNumber,
        merchantParam1: booking.id.toString() // Pass booking ID to track payment
      };

      const paymentRes = await apiRequest("POST", "/api/ccavenue/initiate-payment", paymentData);
      const payment = await paymentRes.json();

      return { booking, payment };
    },
    onSuccess: (response) => {
      // Submit the encrypted payment data to CC Avenue gateway
      const { payment } = response;
      
      // Create a hidden form and submit to CC Avenue
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = payment.gatewayUrl;

      const inputEnc = document.createElement('input');
      inputEnc.type = 'hidden';
      inputEnc.name = 'encRequest';
      inputEnc.value = payment.encRequest;
      form.appendChild(inputEnc);

      const inputAccess = document.createElement('input');
      inputAccess.type = 'hidden';
      inputAccess.name = 'access_code';
      inputAccess.value = payment.accessCode;
      form.appendChild(inputAccess);

      document.body.appendChild(form);
      form.submit();
    },
    onError: (error: any) => {
      toast({
        title: "Booking Failed",
        description: error.message || "Failed to submit booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    bookingMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-800 mb-2">Daily Pooja Booking</h1>
          <p className="text-muted-foreground">Book your Daily Pooja sevas with us</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-100 to-orange-50 border-b">
            <CardTitle className="flex items-center gap-2 text-orange-800">
              <Gift className="h-6 w-6" />
              Booking Details
            </CardTitle>
            <CardDescription>Please fill in all required information</CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Details Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-orange-800 border-b pb-2">Personal Details</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Mobile Number - NOW FIRST */}
                    <FormField
                      control={form.control}
                      name="whatsappNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>WhatsApp Number *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="+91 9876543210" 
                              {...field}
                              onChange={(e) => handleMobileNumberChange(e.target.value)}
                              data-testid="input-whatsapp-number"
                              disabled={isLoadingDetails}
                            />
                          </FormControl>
                          <FormMessage />
                          {isLoadingDetails && (
                            <p className="text-xs text-muted-foreground">Loading your details...</p>
                          )}
                        </FormItem>
                      )}
                    />

                    {/* Name - NOW SECOND */}
                    <FormField
                      control={form.control}
                      name="sevaKarthaName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Seva Kartha Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter full name" {...field} data-testid="input-seva-kartha-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="gotra"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Gotra *</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  role="combobox"
                                  className={cn(
                                    "justify-between font-normal",
                                    !field.value && "text-muted-foreground"
                                  )}
                                  data-testid="select-gotra"
                                >
                                  {field.value || "Select or type your Gotra"}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-full p-0" align="start">
                              <Command>
                                <CommandInput 
                                  placeholder="Search or type your Gotra..." 
                                  onValueChange={(value) => {
                                    // Allow typing custom gotra
                                    if (value && !(GOTRAS as readonly string[]).includes(value)) {
                                      field.onChange(value);
                                    }
                                  }}
                                />
                                <CommandList>
                                  <CommandEmpty>
                                    <div className="p-2 text-sm">
                                      <p className="text-muted-foreground mb-2">No matching Gotra found.</p>
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                          const input = document.querySelector('[placeholder="Search or type your Gotra..."]') as HTMLInputElement;
                                          if (input?.value) {
                                            field.onChange(input.value);
                                          }
                                        }}
                                        className="w-full"
                                      >
                                        Use custom Gotra
                                      </Button>
                                    </div>
                                  </CommandEmpty>
                                  <CommandGroup>
                                    {GOTRAS.map((gotra) => (
                                      <CommandItem
                                        key={gotra}
                                        value={gotra}
                                        onSelect={() => {
                                          field.onChange(gotra);
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            "mr-2 h-4 w-4",
                                            field.value === gotra ? "opacity-100" : "opacity-0"
                                          )}
                                        />
                                        {gotra}
                                      </CommandItem>
                                    ))}
                                  </CommandGroup>
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="rashi"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rashi *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-rashi">
                                <SelectValue placeholder="Select Rashi" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {filteredRashis.map((rashi) => (
                                <SelectItem key={rashi} value={rashi}>
                                  {rashi}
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
                      name="nakshatra"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nakshatra *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-nakshatra">
                                <SelectValue placeholder="Select Nakshatra" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {filteredNakshatras.map((nakshatra) => (
                                <SelectItem key={nakshatra} value={nakshatra}>
                                  {nakshatra}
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
                      name="sevaDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Seva Date *</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "pl-3 text-left font-normal",
                                    !field.value && "text-muted-foreground"
                                  )}
                                  data-testid="button-seva-date"
                                >
                                  {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Seva Selection Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-orange-800 border-b pb-2">Select Sevas</h3>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addSeva}
                      className="gap-2 border-orange-300 text-orange-700 hover:bg-orange-50"
                      data-testid="button-add-seva"
                    >
                      <Plus className="h-4 w-4" />
                      Add Seva
                    </Button>
                  </div>

                  {selectedSevas.length === 0 && (
                    <div className="text-center py-8 bg-orange-50 rounded-lg border border-orange-200">
                      <p className="text-muted-foreground">No sevas selected. Click "Add Seva" to begin.</p>
                    </div>
                  )}

                  {selectedSevas.map((seva, index) => (
                    <Card key={index} className="bg-orange-50/50 border-orange-200">
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-4">
                          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <FormLabel>Seva Group *</FormLabel>
                              <Select
                                value={seva.sevaGroupId.toString()}
                                onValueChange={(value) => updateSeva(index, "sevaGroupId", parseInt(value))}
                              >
                                <SelectTrigger data-testid={`select-seva-group-${index}`}>
                                  <SelectValue placeholder="Select Group" />
                                </SelectTrigger>
                                <SelectContent>
                                  {dailyPoojaGroups.map((group) => (
                                    <SelectItem key={group.id} value={group.id.toString()}>
                                      {group.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <FormLabel>Seva Item *</FormLabel>
                              <Select
                                value={seva.sevaItemId.toString()}
                                onValueChange={(value) => updateSeva(index, "sevaItemId", parseInt(value))}
                                disabled={!seva.sevaGroupId}
                              >
                                <SelectTrigger data-testid={`select-seva-item-${index}`}>
                                  <SelectValue placeholder="Select Item" />
                                </SelectTrigger>
                                <SelectContent>
                                  {getSevaItemsByGroup(seva.sevaGroupId).map((item) => (
                                    <SelectItem key={item.id} value={item.id.toString()}>
                                      {item.name} - ₹{item.amount}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <FormLabel>Amount</FormLabel>
                              <div className="flex items-center gap-2 h-10 px-3 rounded-md border bg-white">
                                <IndianRupee className="h-4 w-4 text-muted-foreground" />
                                <span className="font-semibold text-orange-700">{seva.amount || "0"}</span>
                              </div>
                            </div>
                          </div>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeSeva(index)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            data-testid={`button-remove-seva-${index}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        {seva.sevaTime && (
                          <p className="text-sm text-muted-foreground mt-2">Time: {seva.sevaTime}</p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Payment Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-orange-800 border-b pb-2">Payment Details</h3>

                  <FormField
                    control={form.control}
                    name="paymentType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Payment Type *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-payment-type">
                              <SelectValue placeholder="Select payment type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="ONLINE">Online Payment (CC Avenue)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="bg-orange-100 border border-orange-300 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-orange-900">Total Amount:</span>
                      <span className="text-2xl font-bold text-orange-700 flex items-center gap-1">
                        <IndianRupee className="h-6 w-6" />
                        {totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-orange-600 hover:bg-orange-700"
                    disabled={bookingMutation.isPending || selectedSevas.length === 0}
                    data-testid="button-submit-booking"
                  >
                    {bookingMutation.isPending ? "Submitting..." : "Submit Booking"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
