import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const devoteeRegistrationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  devoteeGroup: z.string().min(1, "Devotee group is required"),
  mobileNumber: z.string().min(10, "Mobile number must be 10 digits"),
  rashi: z.string().min(1, "Rashi is required"),
  nakshatra: z.string().min(1, "Nakshatra is required"),
  gotra: z.string().min(1, "Gotra is required"),
});

type DevoteeRegistrationForm = z.infer<typeof devoteeRegistrationSchema>;

export default function DevoteeRegistrationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<DevoteeRegistrationForm>({
    resolver: zodResolver(devoteeRegistrationSchema),
    defaultValues: {
      name: "",
      devoteeGroup: "",
      mobileNumber: "",
      rashi: "",
      nakshatra: "",
      gotra: "",
    },
  });

  async function onSubmit(values: DevoteeRegistrationForm) {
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
        const error = await response.json();
        throw new Error(error.message || "Failed to register devotee");
      }

      toast({
        title: "Registration Successful",
        description: "Your details have been saved successfully.",
      });

      // Reset form
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: error instanceof Error ? error.message : "Failed to register devotee",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Devotee Registration</CardTitle>
          <CardDescription>
            Please enter your details to register as a devotee.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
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
                    <FormLabel>Devotee Group</FormLabel>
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
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter 10-digit mobile number" 
                        type="tel"
                        pattern="[0-9]{10}"
                        {...field} 
                      />
                    </FormControl>
                    <FormDescription>
                      Please enter a valid 10-digit mobile number
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rashi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rashi</FormLabel>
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
                    <FormLabel>Nakshatra</FormLabel>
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
                    <FormLabel>Gotra</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your gotra" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Registering..." : "Register"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
