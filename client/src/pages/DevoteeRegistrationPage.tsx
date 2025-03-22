import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertDevoteeSchema } from "@shared/schema";
import type { InsertDevotee } from "@shared/schema";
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

export default function DevoteeRegistrationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertDevotee>({
    resolver: zodResolver(insertDevoteeSchema),
    defaultValues: {
      name: "",
      devoteeGroup: "",
      mobileNumber: "",
      rashi: "",
      nakshatra: "",
      gotra: "",
    },
  });

  async function onSubmit(values: InsertDevotee) {
    try {
      setIsSubmitting(true);

      const response = await fetch("/api/devotees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to register devotee");
      }

      toast({
        title: "Registration Successful",
        description: "Your details have been saved successfully.",
      });

      form.reset();
    } catch (error) {
      console.error("Registration error:", error);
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
          <CardTitle className="text-2xl">Devotee Registration</CardTitle>
          <CardDescription>
            Please enter your details to register as a devotee.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                        placeholder="Enter mobile number" 
                        type="tel"
                        pattern="[0-9]{10}"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Enter 10-digit mobile number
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

              <div className="pt-6">
                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Registering..." : "Submit Registration"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}