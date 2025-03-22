import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

// Form validation schema
const devoteeSchema = z.object({
  name: z.string().min(1, "Name is required"),
  devoteeGroup: z.string().min(1, "Devotee group is required"),
  mobileNumber: z.string().min(10, "Mobile number must be 10 digits"),
  rashi: z.string().min(1, "Rashi is required"),
  nakshatra: z.string().min(1, "Nakshatra is required"),
  gotra: z.string().min(1, "Gotra is required"),
});

type DevoteeFormValues = z.infer<typeof devoteeSchema>;

export default function DevoteeRegistrationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<DevoteeFormValues>({
    resolver: zodResolver(devoteeSchema),
    defaultValues: {
      name: "",
      devoteeGroup: "",
      mobileNumber: "",
      rashi: "",
      nakshatra: "",
      gotra: "",
    },
  });

  async function onSubmit(values: DevoteeFormValues) {
    try {
      setIsSubmitting(true);

      const response = await fetch("/api/devotees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to register devotee");
      }

      toast({
        title: "Success!",
        description: "Registration completed successfully.",
      });

      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to register. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-xl mx-auto bg-card p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-6 text-orange-600">Devotee Registration</h1>
        <p className="text-muted-foreground mb-6">Please fill in your details below</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-700">Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="devoteeGroup"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-700">Devotee Group</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter devotee group" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mobileNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-700">Mobile Number</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="Enter mobile number"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>Enter 10-digit mobile number</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rashi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-700">Rashi</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your rashi" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="nakshatra"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-700">Nakshatra</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your nakshatra" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="gotra"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-700">Gotra</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your gotra" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full mt-6 bg-orange-500 text-white hover:bg-orange-600 h-12 text-lg font-medium shadow-lg transition-colors duration-200"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Registration"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}