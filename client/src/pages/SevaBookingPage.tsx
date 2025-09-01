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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format, addDays, isSameDay, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import { CalendarIcon, Clock, Church, Search, Users, Filter, Calendar as CalendarLucide, CheckCircle, Crown, BookOpen, Wheat } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { useUserAuth } from "@/hooks/useUserAuth";
import { useLocation } from "wouter";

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
  const { user, isLoading, isAuthenticated } = useUserAuth();
  const [, setLocation] = useLocation();
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSevaTab, setActiveSevaTab] = useState("daily_pooja");

  // Check authentication and redirect if necessary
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
  
  // Calendar and slot management state
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [currentWeek, setCurrentWeek] = useState(new Date());
  
  // Generate available time slots for seva bookings
  const timeSlots = [
    { time: "06:00 AM", label: "Morning Aarti", available: true },
    { time: "07:00 AM", label: "Suprabhatam", available: true },
    { time: "08:30 AM", label: "Morning Puja", available: true },
    { time: "12:00 PM", label: "Madhyahna Aarti", available: true },
    { time: "06:30 PM", label: "Evening Aarti", available: true },
    { time: "07:30 PM", label: "Sandhya Vandana", available: true },
    { time: "08:00 PM", label: "Night Puja", available: false },
    { time: "09:00 PM", label: "Shayana Aarti", available: true },
  ];
  
  // Get current week days
  const getWeekDays = (startDate: Date) => {
    const start = startOfWeek(startDate, { weekStartsOn: 0 }); // Sunday start
    const end = endOfWeek(startDate, { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  };
  
  // Handle slot selection
  const handleSlotSelection = (date: Date, timeSlot: string) => {
    setSelectedCalendarDate(date);
    setSelectedTimeSlot(timeSlot);
    // Update form with selected date and time
    form.setValue("sevaDate", date);
    const selectedSlot = timeSlots.find(slot => slot.time === timeSlot);
    if (selectedSlot) {
      form.setValue("sevaTime", selectedSlot.label);
    }
  };

  // Fetch seva groups
  const { data: sevaGroups = [] } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  // Fetch seva items
  const { data: allSevaItems = [], isLoading: isLoadingItems } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });

  // Define seva categories with their corresponding groups
  const sevaCategories = [
    {
      id: "daily_pooja",
      name: "Daily Pooja Sevas",
      icon: Church,
      description: "Daily temple rituals and puja services",
      color: "blue"
    },
    {
      id: "special_occasion",
      name: "Special Occasion Sevas",
      icon: Crown,
      description: "Festival and special ceremony services",
      color: "purple"
    },
    {
      id: "vedic_chanting",
      name: "Vedic Chanting Sevas",
      icon: BookOpen,
      description: "Sacred chanting and recitation services",
      color: "indigo"
    },
    {
      id: "annadana",
      name: "Annadana Seva",
      icon: Wheat,
      description: "Food donation and distribution services",
      color: "orange"
    }
  ];

  // Get enabled seva groups only
  const enabledSevaGroups = sevaGroups.filter(group => group.isEnabled);
  
  // Get set of enabled group IDs for efficient lookup
  const enabledGroupIds = new Set(enabledSevaGroups.map(group => group.id));
  
  // Filter seva items based on category and other criteria
  const getCategorySevaItems = (categoryId: string) => {
    return allSevaItems.filter((item) => {
      // Check if item belongs to an enabled group
      const belongsToEnabledGroup = enabledGroupIds.has(item.groupId);
      
      // Check if item matches selected group (if any)
      const matchesGroup = selectedGroup ? item.groupId === selectedGroup : true;
      
      // Check if item matches search query (if any)
      const matchesSearch = searchQuery
        ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.sevaType.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      
      // Category-based filtering logic
      let matchesCategory = true;
      if (categoryId === "daily_pooja") {
        // Show items from groups that are regular daily services
        const dailyGroups = sevaGroups.filter(g => 
          g.name.toLowerCase().includes("daily") || 
          g.name.toLowerCase().includes("pooja") ||
          g.name.toLowerCase().includes("regular")
        ).map(g => g.id);
        matchesCategory = dailyGroups.length > 0 ? dailyGroups.includes(item.groupId) : true;
      } else if (categoryId === "special_occasion") {
        // Show items for special occasions and festivals
        const specialGroups = sevaGroups.filter(g => 
          g.name.toLowerCase().includes("special") || 
          g.name.toLowerCase().includes("festival") ||
          g.name.toLowerCase().includes("occasion")
        ).map(g => g.id);
        matchesCategory = specialGroups.length > 0 ? specialGroups.includes(item.groupId) : 
          item.sevaType.toLowerCase().includes("special") || 
          item.sevaType.toLowerCase().includes("festival");
      } else if (categoryId === "vedic_chanting") {
        // Show items related to chanting and recitation
        matchesCategory = item.name.toLowerCase().includes("chant") ||
          item.name.toLowerCase().includes("recit") ||
          item.name.toLowerCase().includes("mantra") ||
          item.name.toLowerCase().includes("vedic") ||
          item.sevaType.toLowerCase().includes("chant");
      } else if (categoryId === "annadana") {
        // Show items related to food donation
        matchesCategory = item.name.toLowerCase().includes("annadana") ||
          item.name.toLowerCase().includes("food") ||
          item.name.toLowerCase().includes("prasad") ||
          item.name.toLowerCase().includes("naivedya") ||
          item.sevaType.toLowerCase().includes("food");
      }
      
      return belongsToEnabledGroup && matchesGroup && matchesSearch && matchesCategory;
    });
  };

  // Get filtered items for current active tab
  const filteredSevaItems = getCategorySevaItems(activeSevaTab);

  // Fetch devotees from the API
  const { data: fetchedDevotees = [], isLoading: isLoadingDevotees } = useQuery<any[]>({
    queryKey: ["/api/devotees"],
  });

  // State for devotee search and management
  const [devoteeSearchQuery, setDevoteeSearchQuery] = useState("");
  const [showDevoteeSearch, setShowDevoteeSearch] = useState(false);

  // Filter devotees based on search
  const filteredDevotees = fetchedDevotees.filter(devotee =>
    devotee.name.toLowerCase().includes(devoteeSearchQuery.toLowerCase()) ||
    (devotee.mobileNumber && devotee.mobileNumber.includes(devoteeSearchQuery))
  );

  // Combine filtered devotees with "New Devotee" option
  const devotees = [
    { id: -1, name: "🆕 Register New Devotee", devoteeGroup: "new" },
    ...filteredDevotees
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
      console.log("Booking mutation started with data:", data);
      
      // Convert dates to string format and amount to string format expected by the API
      const formattedData = {
        ...data,
        sevaDate: format(data.sevaDate, "yyyy-MM-dd"),
        bookingDate: format(data.bookingDate, "yyyy-MM-dd"),
        amount: data.amount.toString(),
      };
      
      console.log("Formatted booking data:", formattedData);
      
      const response = await apiRequest("POST", "/api/seva-bookings", formattedData);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      const result = await response.json();
      console.log("Booking response:", result);
      return result;
    },
    onSuccess: (data) => {
      console.log("Booking successful:", data);
      toast({
        title: "Seva Booking Successful",
        description: "Your seva has been scheduled successfully.",
      });
      form.reset();
      setIsNewDevotee(false);
      setDevoteeDetails({ name: "", mobileNumber: "" });
      queryClient.invalidateQueries({ queryKey: ["/api/seva-bookings"] });
    },
    onError: (error) => {
      console.error("Booking mutation error:", error);
      toast({
        title: "Booking Failed",
        description: error.message || "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Handle form submission
  const onSubmit = async (values: z.infer<typeof bookingFormSchema>) => {
    try {
      console.log("Form submission started with values:", values);
      
      // Validate required fields
      if (!values.sevaItemId) {
        toast({
          title: "Validation Error",
          description: "Please select a seva type.",
          variant: "destructive",
        });
        return;
      }

      if (!values.sevaDate) {
        toast({
          title: "Validation Error", 
          description: "Please select a seva date.",
          variant: "destructive",
        });
        return;
      }

      // Check if this is a new devotee
      if (isNewDevotee && devoteeDetails.name) {
        console.log("Creating new devotee:", devoteeDetails);
        
        // First create the new devotee
        const newDevoteeResponse = await apiRequest("POST", "/api/devotees", {
          name: devoteeDetails.name,
          mobileNumber: devoteeDetails.mobileNumber || "",
          devoteeGroup: "new",
          rashi: "Unknown",
          nakshatra: "Unknown", 
          gotra: "Unknown"
        });
        
        if (!newDevoteeResponse.ok) {
          const errorData = await newDevoteeResponse.json().catch(() => ({}));
          throw new Error(errorData.message || "Failed to create new devotee");
        }
        
        const newDevotee = await newDevoteeResponse.json();
        console.log("New devotee created:", newDevotee);
        
        // Update the values with the new devotee ID
        values.devoteeId = newDevotee.id;
        
        // Show success message for devotee creation
        toast({
          title: "New devotee registered",
          description: "Successfully registered devotee. Processing booking...",
        });
      }

      // Validate devotee selection
      if (!values.devoteeId) {
        toast({
          title: "Validation Error",
          description: "Please select a devotee or enter new devotee details.",
          variant: "destructive",
        });
        return;
      }

      console.log("Submitting booking with final values:", values);
      
      // Submit the booking
      bookingMutation.mutate(values);
      
    } catch (error) {
      console.error("Booking submission error:", error);
      toast({
        title: "Booking Failed",
        description: error instanceof Error ? error.message : "Could not process booking. Please try again.",
        variant: "destructive", 
      });
    }
  };

  // Show loading state while checking authentication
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

  // Show authentication required message if not authenticated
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
              >
                Sign In
              </Button>
              <Button 
                onClick={() => setLocation("/users/register")}
                variant="outline"
                className="w-full border-orange-300 text-orange-800 hover:bg-orange-50"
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
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100">
      <HeroSection
        title="Seva Booking"
        subtitle="Book temple services and contribute to the temple's activities"
        imageUrl="/images/temple-services-bg.jpg"
        height="sm"
      />

      {/* Decorative elements */}
      <div className="relative">
        <div className="absolute top-0 left-0 w-32 h-32 bg-[url('/images/flower-decoration.svg')] bg-no-repeat bg-contain opacity-15 -rotate-12"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-[url('/images/om-symbol.svg')] bg-no-repeat bg-contain opacity-10"></div>
      </div>

      <div className="container py-12 max-w-7xl mx-auto relative z-10">
        {/* Welcome Message for Authenticated User */}
        {user && (
          <div className="mb-8">
            <Card className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-full">
                      <Users className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-green-800">
                        Welcome back, {user.name}!
                      </h3>
                      <p className="text-green-600">
                        Ready to book your seva? Choose from our available temple services below.
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">Authenticated</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        {/* Intro message */}
        <div className="mb-8 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-800 mb-4">Sacred Seva Offerings</h2>
          <p className="text-orange-700 mb-3">Participate in the divine through our temple services and contribute to the spiritual community</p>
          <div className="flex items-center justify-center">
            <div className="h-0.5 w-16 bg-orange-300"></div>
            <div className="mx-2">
              <Church className="h-6 w-6 text-orange-500" />
            </div>
            <div className="h-0.5 w-16 bg-orange-300"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content - Seva items listing and calendar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Seva Slot Calendar Section */}
            <Card className="border-orange-100 bg-gradient-to-b from-white to-amber-50/30 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-amber-500"></div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-orange-800 flex items-center">
                  <span className="bg-orange-100 p-1.5 rounded-full mr-2">
                    <CalendarLucide className="h-5 w-5 text-orange-700" />
                  </span>
                  Seva Slot Calendar
                </CardTitle>
                <CardDescription>
                  Select your preferred date and time slot for the seva
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="calendar" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-orange-50 border border-orange-100">
                    <TabsTrigger value="calendar" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
                      <CalendarLucide className="h-4 w-4 mr-2" />
                      Calendar View
                    </TabsTrigger>
                    <TabsTrigger value="weekly" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
                      <Clock className="h-4 w-4 mr-2" />
                      Weekly Slots
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="calendar" className="mt-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Month Calendar */}
                      <div className="space-y-4">
                        <h3 className="font-medium text-orange-800 flex items-center">
                          <CalendarLucide className="h-4 w-4 mr-2" />
                          Select Date
                        </h3>
                        <div className="border border-orange-100 rounded-lg p-4 bg-white">
                          <Calendar
                            mode="single"
                            selected={selectedCalendarDate || undefined}
                            onSelect={(date) => {
                              if (date) {
                                setSelectedCalendarDate(date);
                                form.setValue("sevaDate", date);
                              }
                            }}
                            disabled={(date) => date < new Date()}
                            className="rounded-md"
                            classNames={{
                              day_selected: "bg-orange-500 text-white hover:bg-orange-600",
                              day_today: "bg-orange-100 text-orange-800",
                            }}
                          />
                        </div>
                      </div>
                      
                      {/* Time Slots for Selected Date */}
                      <div className="space-y-4">
                        <h3 className="font-medium text-orange-800 flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          Available Time Slots
                          {selectedCalendarDate && (
                            <span className="ml-2 text-sm text-orange-600">
                              for {format(selectedCalendarDate, "MMM dd")}
                            </span>
                          )}
                        </h3>
                        <div className="grid grid-cols-1 gap-2 max-h-80 overflow-y-auto">
                          {timeSlots.map((slot) => (
                            <Button
                              key={slot.time}
                              variant={selectedTimeSlot === slot.time ? "default" : "outline"}
                              disabled={!slot.available || !selectedCalendarDate}
                              className={`w-full justify-between p-3 h-auto ${
                                selectedTimeSlot === slot.time
                                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                                  : "border-orange-200 text-orange-700 hover:bg-orange-50"
                              } ${!slot.available ? "opacity-50" : ""}`}
                              onClick={() => {
                                if (selectedCalendarDate && slot.available) {
                                  handleSlotSelection(selectedCalendarDate, slot.time);
                                }
                              }}
                            >
                              <div className="flex flex-col items-start">
                                <span className="font-medium">{slot.time}</span>
                                <span className="text-xs opacity-80">{slot.label}</span>
                              </div>
                              {selectedTimeSlot === slot.time && (
                                <CheckCircle className="h-4 w-4" />
                              )}
                              {!slot.available && (
                                <span className="text-xs text-red-500">Booked</span>
                              )}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="weekly" className="mt-4">
                    <div className="space-y-4">
                      {/* Week Navigation */}
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-orange-800 flex items-center">
                          <CalendarLucide className="h-4 w-4 mr-2" />
                          Week of {format(startOfWeek(currentWeek, { weekStartsOn: 0 }), "MMM dd, yyyy")}
                        </h3>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentWeek(addDays(currentWeek, -7))}
                            className="border-orange-200 text-orange-700 hover:bg-orange-50"
                          >
                            ← Previous
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentWeek(addDays(currentWeek, 7))}
                            className="border-orange-200 text-orange-700 hover:bg-orange-50"
                          >
                            Next →
                          </Button>
                        </div>
                      </div>
                      
                      {/* Weekly Grid */}
                      <div className="border border-orange-100 rounded-lg overflow-hidden bg-white">
                        <div className="grid grid-cols-8 divide-x divide-orange-100">
                          {/* Header */}
                          <div className="p-3 bg-orange-50 text-center font-medium text-orange-800 text-sm">
                            Time
                          </div>
                          {getWeekDays(currentWeek).map((day) => (
                            <div key={day.toISOString()} className="p-3 bg-orange-50 text-center">
                              <div className="font-medium text-orange-800 text-sm">
                                {format(day, "EEE")}
                              </div>
                              <div className="text-xs text-orange-600">
                                {format(day, "dd")}
                              </div>
                            </div>
                          ))}
                          
                          {/* Time Slots Grid */}
                          {timeSlots.map((slot) => (
                            <div key={slot.time} className="contents">
                              <div className="p-3 bg-orange-50/50 text-center text-sm text-orange-700 font-medium border-t border-orange-100">
                                <div>{slot.time}</div>
                                <div className="text-xs text-orange-600">{slot.label}</div>
                              </div>
                              {getWeekDays(currentWeek).map((day) => {
                                const isPast = day < new Date();
                                const isSelected = selectedCalendarDate && isSameDay(day, selectedCalendarDate) && selectedTimeSlot === slot.time;
                                
                                return (
                                  <div
                                    key={`${day.toISOString()}-${slot.time}`}
                                    className="p-2 border-t border-orange-100 min-h-[60px] relative"
                                  >
                                    <Button
                                      variant={isSelected ? "default" : "ghost"}
                                      size="sm"
                                      disabled={isPast || !slot.available}
                                      className={`w-full h-full text-xs ${
                                        isSelected
                                          ? "bg-orange-500 hover:bg-orange-600 text-white"
                                          : slot.available && !isPast
                                          ? "border border-orange-200 text-orange-700 hover:bg-orange-50"
                                          : "opacity-30"
                                      }`}
                                      onClick={() => {
                                        if (slot.available && !isPast) {
                                          handleSlotSelection(day, slot.time);
                                        }
                                      }}
                                    >
                                      {slot.available && !isPast ? (
                                        isSelected ? (
                                          <CheckCircle className="h-3 w-3" />
                                        ) : (
                                          "Available"
                                        )
                                      ) : isPast ? (
                                        "Past"
                                      ) : (
                                        "Booked"
                                      )}
                                    </Button>
                                  </div>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Selected Slot Display */}
                      {selectedCalendarDate && selectedTimeSlot && (
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-orange-800">Selected Slot</p>
                              <p className="text-sm text-orange-600">
                                {format(selectedCalendarDate, "EEEE, MMMM dd, yyyy")} at {selectedTimeSlot}
                              </p>
                            </div>
                            <CheckCircle className="h-6 w-6 text-green-500" />
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
            {/* Seva Categories Tabs */}
            <Card className="border-orange-100 bg-gradient-to-b from-white to-amber-50/30 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-amber-500"></div>
              <CardHeader className="pb-3">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <CardTitle className="text-xl text-orange-800 flex items-center">
                      <span className="bg-orange-100 p-1.5 rounded-full mr-2">
                        <Church className="h-5 w-5 text-orange-700" />
                      </span>
                      Sacred Seva Categories
                    </CardTitle>
                    <CardDescription>
                      Choose from different types of temple services and offerings
                    </CardDescription>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-orange-500" />
                      <Input
                        placeholder="Search seva services..."
                        className="pl-8 w-full border-orange-200 focus-visible:ring-orange-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    
                    <Select 
                      value={selectedGroup?.toString() || "all"} 
                      onValueChange={(value) => setSelectedGroup(value === "all" ? null : Number(value))}
                    >
                      <SelectTrigger className="w-full md:w-48 border-orange-200">
                        <div className="flex items-center">
                          <Filter className="mr-2 h-4 w-4 text-orange-500" />
                          <SelectValue placeholder="All Groups" />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Groups</SelectItem>
                        {enabledSevaGroups.map((group) => (
                          <SelectItem key={group.id} value={group.id.toString()}>
                            {group.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <Tabs value={activeSevaTab} onValueChange={setActiveSevaTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-4 mb-6">
                    {sevaCategories.map((category) => {
                      const IconComponent = category.icon;
                      const categoryItems = getCategorySevaItems(category.id);
                      return (
                        <TabsTrigger 
                          key={category.id} 
                          value={category.id}
                          className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 p-2 text-xs sm:text-sm"
                        >
                          <IconComponent className="h-4 w-4 flex-shrink-0" />
                          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-1">
                            <span className="hidden sm:inline">{category.name}</span>
                            <span className="sm:hidden text-[10px] leading-tight">{category.name.split(' ')[0]}</span>
                            <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4 min-w-[16px]">
                              {categoryItems.length}
                            </Badge>
                          </div>
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>

                  {sevaCategories.map((category) => {
                    const IconComponent = category.icon;
                    const categoryItems = getCategorySevaItems(category.id);
                    
                    return (
                      <TabsContent key={category.id} value={category.id} className="mt-4">
                        <div className="space-y-4">
                          {/* Category Header */}
                          <div className={`p-4 rounded-lg bg-gradient-to-r ${
                            category.color === 'blue' ? 'from-blue-50 to-blue-100 border-blue-200' :
                            category.color === 'purple' ? 'from-purple-50 to-purple-100 border-purple-200' :
                            category.color === 'indigo' ? 'from-indigo-50 to-indigo-100 border-indigo-200' :
                            'from-orange-50 to-orange-100 border-orange-200'
                          } border`}>
                            <div className="flex items-center gap-3">
                              <div className={`p-3 rounded-full ${
                                category.color === 'blue' ? 'bg-blue-100' :
                                category.color === 'purple' ? 'bg-purple-100' :
                                category.color === 'indigo' ? 'bg-indigo-100' :
                                'bg-orange-100'
                              }`}>
                                <IconComponent className={`h-6 w-6 ${
                                  category.color === 'blue' ? 'text-blue-700' :
                                  category.color === 'purple' ? 'text-purple-700' :
                                  category.color === 'indigo' ? 'text-indigo-700' :
                                  'text-orange-700'
                                }`} />
                              </div>
                              <div>
                                <h3 className={`text-lg font-semibold ${
                                  category.color === 'blue' ? 'text-blue-800' :
                                  category.color === 'purple' ? 'text-purple-800' :
                                  category.color === 'indigo' ? 'text-indigo-800' :
                                  'text-orange-800'
                                }`}>
                                  {category.name}
                                </h3>
                                <p className={`text-sm ${
                                  category.color === 'blue' ? 'text-blue-600' :
                                  category.color === 'purple' ? 'text-purple-600' :
                                  category.color === 'indigo' ? 'text-indigo-600' :
                                  'text-orange-600'
                                }`}>
                                  {category.description}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Seva Items for this category */}
                          {isLoadingItems ? (
              <div className="text-center py-16 bg-amber-50/50 rounded-lg border border-amber-100">
                <div className="relative mx-auto w-16 h-16 mb-4">
                  <div className="absolute inset-0 bg-orange-200 rounded-full opacity-30 animate-ping"></div>
                  <div className="absolute inset-2 bg-orange-100/80 rounded-full flex items-center justify-center animate-pulse">
                    <Church className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
                <h3 className="text-lg font-medium text-orange-800 mb-2">Loading Sevas</h3>
                <p className="text-muted-foreground">Please wait while we retrieve available temple sevas...</p>
              </div>
            ) : categoryItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {categoryItems.map((item) => (
                  <Card 
                    key={item.id} 
                    className="overflow-hidden hover:shadow-lg transition-all duration-300 border-orange-100 hover:border-orange-300 group bg-gradient-to-b from-white to-amber-50/30"
                  >
                    <div className="relative">
                      {/* Decorative background element */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-bl-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
                      <div className="absolute top-6 right-6">
                        <div className="flex items-center justify-center w-10 h-10 bg-amber-100 rounded-full opacity-30 group-hover:opacity-70 transition-opacity">
                          <Church className="h-5 w-5 text-orange-700" />
                        </div>
                      </div>
                    </div>
                    
                    <CardHeader className="p-5 pb-2 relative">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg font-medium text-orange-800 group-hover:text-orange-700 transition-colors">
                          {item.name}
                        </CardTitle>
                        <Badge className="bg-orange-500 text-white hover:bg-orange-600 group-hover:shadow-sm transition-all">
                          ₹{item.amount}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <Clock className="h-3 w-3 text-orange-500" />
                        <span>{item.sevaTime}</span>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="p-5 pt-2 relative">
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className="bg-orange-50 border-orange-200 text-orange-700 group-hover:border-orange-300 transition-colors">
                          {item.sevaType}
                        </Badge>
                        
                        <Badge variant="outline" className="bg-amber-50 border-amber-200 text-amber-700">
                          {sevaGroups.find(g => g.id === item.groupId)?.name}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3 group-hover:text-orange-900/70 transition-colors">
                        {item.instructions || "No special instructions."}
                      </p>
                      
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-orange-200 to-transparent opacity-50 my-3"></div>
                    </CardContent>
                    
                    <CardFooter className="p-5 pt-0 relative">
                      <Button
                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition-all shadow group-hover:shadow-md"
                        onClick={() => {
                          form.setValue("sevaItemId", item.id);
                          form.setValue("amount", item.amount);
                          form.setValue("sevaTime", item.sevaTime);
                          // Scroll to booking form
                          document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        <div className="flex items-center justify-center">
                          <Church className="h-4 w-4 mr-2 opacity-80" />
                          Book Now
                        </div>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 border rounded-lg bg-amber-50/50 border-amber-100">
                <div className="relative mx-auto w-20 h-20 mb-4">
                  <div className="absolute inset-0 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
                  <div className="absolute inset-2 bg-orange-100 rounded-full flex items-center justify-center">
                    <Church className="h-8 w-8 text-orange-500" />
                  </div>
                </div>
                <h3 className="text-lg font-medium text-orange-800 mb-2">No Matching Sevas Found</h3>
                <p className="text-muted-foreground max-w-md mx-auto mb-4">
                  We couldn't find any seva items matching your current selection criteria. Please try adjusting your filters.
                </p>
                <Button
                  variant="outline"
                  className="border-orange-200 text-orange-700 hover:bg-orange-100 hover:text-orange-800"
                  onClick={() => {
                    setSelectedGroup(null);
                    setSearchQuery("");
                  }}
                >
                  <div className="flex items-center">
                    Clear All Filters
                    <div className="h-4 w-4 ml-2">×</div>
                  </div>
                </Button>
              </div>
            )}
                        </div>
                      </TabsContent>
                    );
                  })}
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Booking form */}
          <div id="booking-form" className="space-y-6">
            <Card className="border-orange-100 sticky top-4 bg-gradient-to-b from-white to-amber-50 shadow-md overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-orange-500"></div>
              <div className="absolute top-0 right-0 w-16 h-16 bg-[url('/images/lotus-flower.svg')] bg-no-repeat bg-contain opacity-10"></div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-orange-800 flex items-center">
                  <span className="bg-orange-100 p-1.5 rounded-full mr-2">
                    <Church className="h-4 w-4 text-orange-700" />
                  </span>
                  Book a Seva
                </CardTitle>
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
                          <FormLabel className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-orange-600" />
                            Select Devotee
                            {isLoadingDevotees && (
                              <div className="animate-spin h-3 w-3 border border-orange-300 border-t-transparent rounded-full"></div>
                            )}
                          </FormLabel>
                          
                          {/* Devotee Search Toggle */}
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              variant={showDevoteeSearch ? "default" : "outline"}
                              size="sm"
                              onClick={() => setShowDevoteeSearch(!showDevoteeSearch)}
                              className="text-xs"
                            >
                              <Search className="h-3 w-3 mr-1" />
                              {showDevoteeSearch ? "Hide Search" : "Search Devotees"}
                            </Button>
                            <Badge variant="outline" className="text-xs">
                              {fetchedDevotees.length} devotees
                            </Badge>
                          </div>
                          
                          {/* Devotee Search */}
                          {showDevoteeSearch && (
                            <div className="space-y-2 p-3 border border-orange-200 rounded-md bg-orange-50/50">
                              <Label htmlFor="devotee-search" className="text-xs">
                                Search by name or mobile number
                              </Label>
                              <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-3 w-3 text-orange-500" />
                                <Input
                                  id="devotee-search"
                                  placeholder="Type to search devotees..."
                                  value={devoteeSearchQuery}
                                  onChange={(e) => setDevoteeSearchQuery(e.target.value)}
                                  className="pl-7 text-sm"
                                />
                              </div>
                              {devoteeSearchQuery && (
                                <p className="text-xs text-orange-600">
                                  Found {filteredDevotees.length} devotee{filteredDevotees.length !== 1 ? 's' : ''}
                                </p>
                              )}
                            </div>
                          )}
                          
                          <Select
                            onValueChange={(value) => {
                              const selectedId = Number(value);
                              field.onChange(selectedId);
                              setIsNewDevotee(selectedId === -1);
                            }}
                            value={field.value?.toString()}
                          >
                            <FormControl>
                              <SelectTrigger className="border-orange-200">
                                <SelectValue placeholder="Choose a devotee..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="max-h-60">
                              {devotees.map((devotee) => (
                                <SelectItem key={devotee.id} value={devotee.id.toString()}>
                                  <div className="flex items-center justify-between w-full">
                                    <span className="font-medium">{devotee.name}</span>
                                    {devotee.id !== -1 && (
                                      <div className="flex items-center gap-2 ml-2">
                                        {devotee.mobileNumber && (
                                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                                            {devotee.mobileNumber}
                                          </span>
                                        )}
                                        {devotee.devoteeGroup && (
                                          <Badge variant="secondary" className="text-xs">
                                            {devotee.devoteeGroup}
                                          </Badge>
                                        )}
                                      </div>
                                    )}
                                  </div>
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

                    <div className="pt-2">
                      <div className="relative">
                        <div className="absolute inset-0 bg-orange-200 rounded-md blur opacity-30"></div>
                        <Button 
                          type="submit" 
                          className="relative w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-md hover:shadow-lg transition-all font-medium py-2"
                          disabled={bookingMutation.isPending}
                        >
                          {bookingMutation.isPending ? (
                            <div className="flex items-center justify-center">
                              <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-opacity-50 border-t-transparent rounded-full"></div>
                              Processing...
                            </div>
                          ) : (
                            <div className="flex items-center justify-center">
                              <Church className="mr-2 h-4 w-4" />
                              Book Seva
                            </div>
                          )}
                        </Button>
                      </div>
                      <p className="text-xs text-center text-muted-foreground mt-2">
                        By booking, you agree to temple's terms and policies
                      </p>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Additional information */}
            <Card className="border-orange-100 bg-gradient-to-b from-amber-50 to-white overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[url('/images/om-symbol.svg')] bg-no-repeat bg-contain opacity-5"></div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-orange-800 flex items-center">
                  <span className="bg-orange-100 p-1.5 rounded-full mr-2">
                    <Users className="h-4 w-4 text-orange-700" />
                  </span>
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 bg-amber-50 p-3 rounded-lg border border-amber-100">
                  <div className="bg-white p-2 rounded-full shadow-sm">
                    <Users className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-orange-900">New Devotee?</p>
                    <p className="text-xs text-muted-foreground">
                      Register as a devotee to book sevas and receive temple updates.
                    </p>
                    <Link href="/devotee/register">
                      <Button variant="link" className="h-auto p-0 text-orange-600 mt-1">
                        Register Now →
                      </Button>
                    </Link>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 bg-amber-50 p-3 rounded-lg border border-amber-100">
                  <div className="bg-white p-2 rounded-full shadow-sm">
                    <Church className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-orange-900">Seva Information</p>
                    <p className="text-xs text-muted-foreground">
                      For special arrangements or group bookings, please contact the temple office.
                    </p>
                    <p className="text-xs font-medium text-orange-700 mt-1">
                      Temple Office: <span className="text-orange-800">+91 1234567890</span>
                    </p>
                  </div>
                </div>
                
                <div className="relative mt-2 pt-6 border-t border-orange-100">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3">
                    <div className="flex items-center space-x-1">
                      <div className="h-1 w-1 rounded-full bg-orange-300"></div>
                      <div className="h-1 w-1 rounded-full bg-orange-400"></div>
                      <div className="h-1 w-1 rounded-full bg-orange-500"></div>
                    </div>
                  </div>
                  <p className="text-center text-xs text-orange-800 italic">
                    "Seva is the path to divine connection and spiritual growth"
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}