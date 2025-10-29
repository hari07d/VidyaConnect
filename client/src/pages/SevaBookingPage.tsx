import { useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSevaBookingSchema } from "@shared/schema";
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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Church } from "lucide-react";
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
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100">
      <HeroSection
        title="Seva Booking"
        subtitle="Book temple services and contribute to the temple's activities"
        imageUrl="/images/temple-services-bg.jpg"
        height="sm"
      />

      <div className="container py-12 max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-800 mb-4">Book Your Seva</h2>
          <p className="text-orange-700">Participate in the divine through our temple services</p>
        </div>

        <Card className="border-orange-100 bg-gradient-to-b from-white to-amber-50 shadow-md">
          <CardHeader>
            <CardTitle className="text-xl text-orange-800 flex items-center">
              <Church className="h-5 w-5 mr-2" />
              Seva Booking Form
            </CardTitle>
            <CardDescription>
              Fill out this form to book a seva at our temple
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                              data-testid="button-select-date"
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

                <div className="pt-4">
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-md hover:shadow-lg transition-all font-medium py-6"
                    disabled={bookingMutation.isPending}
                    data-testid="button-submit-booking"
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
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
