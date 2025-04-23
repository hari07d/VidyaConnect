import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Form,
  FormControl,
  FormDescription,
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
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Mail, Phone, Send, MapPin, Info, Check } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";
import { useToast } from "@/hooks/use-toast";

// Form validation schema
const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }).max(50),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().optional(),
  subject: z.string().min(3, {
    message: "Subject must be at least 3 characters.",
  }).max(100),
  message: z.string().min(10, {
    message: "Your message must be at least 10 characters.",
  }).max(1000),
  inquiryType: z.string()
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

// Temple locations for display
const templeLocations = [
  {
    name: "Sri Pejawara Adhokshaja Matha - Main",
    address: "Udupi, Karnataka 576101, India",
    phone: "+91 820-2520598",
    email: "info@pejawarmatha.org"
  },
  {
    name: "Poornaprajna Vidyapeetha",
    address: "Bangalore, Karnataka 560028, India",
    phone: "+91 080-23471403",
    email: "vidyapeetha@pejawarmatha.org"
  }
];

export default function ContactDialog() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      inquiryType: "general"
    },
  });

  // Form submission handler
  function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Form submitted:", data);
      setIsSubmitting(false);
      
      // Show success toast
      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. We will respond to your inquiry soon.",
        variant: "default",
      });
      
      // Reset form and close dialog
      form.reset();
      setOpen(false);
    }, 1500);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="relative group overflow-hidden h-8 px-2 text-sm"
          onClick={(e) => {
            e.preventDefault(); // Prevent navigation
          }}
        >
          <Mail className="h-4 w-4 mr-1 group-hover:text-primary transition-colors" />
          <TranslatedText textKey="contact" />
        </Button>
      </DialogTrigger>
      
      <DialogContent className="w-full max-w-lg sm:max-w-xl md:max-w-2xl overflow-hidden border-orange-300/40 dark:border-orange-700/40 bg-gradient-to-b from-orange-50 to-white dark:from-orange-950/40 dark:to-black/70">
        {/* Decorative pattern background */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="contactPattern" patternUnits="userSpaceOnUse" width="70" height="70" patternTransform="rotate(12)">
              <path d="M10,10 C20,20 30,20 40,10 M0,30 C10,40 20,40 30,30 M40,50 C50,60 60,60 70,50" stroke="currentColor" strokeWidth="1" fill="none" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#contactPattern)" />
          </svg>
        </div>

        {/* Header with ornamental design */}
        <DialogHeader className="pb-3 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-300 via-amber-400 to-orange-300"></div>
          <DialogTitle className="flex items-center gap-2 text-lg pt-3">
            <div className="p-2 bg-gradient-to-br from-orange-100 to-amber-200 dark:from-orange-800/50 dark:to-amber-700/40 rounded-full shadow-md">
              <Mail className="h-5 w-5 text-orange-700 dark:text-orange-300" /> 
            </div>
            <span className="text-orange-800 dark:text-orange-200 font-serif tracking-wide">
              <TranslatedText textKey="contact.title" defaultText="Contact Us" />
            </span>
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm opacity-80 text-orange-700 dark:text-orange-300">
            <TranslatedText 
              textKey="contact.description" 
              defaultText="Reach out to our temple staff for inquiries, seva bookings, or spiritual guidance" 
            />
          </DialogDescription>
          
          {/* Decorative divider */}
          <div className="mt-3 relative h-1 overflow-hidden rounded-full">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-200 via-amber-300 to-orange-200 dark:from-orange-800/40 dark:via-amber-700/50 dark:to-orange-800/40 animate-shimmer"></div>
          </div>
        </DialogHeader>
        
        <ScrollArea className="h-[450px] mt-2 px-1 pr-4 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Contact Form */}
            <div className="bg-white/80 dark:bg-black/20 p-4 rounded-lg border border-orange-200/50 dark:border-orange-800/30">
              <h3 className="text-md font-medium mb-3 flex items-center text-orange-800 dark:text-orange-200">
                <Info className="h-4 w-4 mr-2" />
                <TranslatedText textKey="contact.form.title" defaultText="Send a Message" />
              </h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <TranslatedText textKey="contact.form.name" defaultText="Name" />
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="Your full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <TranslatedText textKey="contact.form.email" defaultText="Email" />
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="Your email address" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <TranslatedText textKey="contact.form.phone" defaultText="Phone (Optional)" />
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="Your phone number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="inquiryType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <TranslatedText textKey="contact.form.inquiryType" defaultText="Inquiry Type" />
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select inquiry type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="general">General Information</SelectItem>
                            <SelectItem value="seva">Seva Bookings</SelectItem>
                            <SelectItem value="event">Event Information</SelectItem>
                            <SelectItem value="donation">Donations</SelectItem>
                            <SelectItem value="spiritual">Spiritual Guidance</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <TranslatedText textKey="contact.form.subject" defaultText="Subject" />
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="Message subject" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <TranslatedText textKey="contact.form.message" defaultText="Message" />
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Your message details" 
                            {...field} 
                            className="min-h-24"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white mt-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-1">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        <TranslatedText textKey="contact.form.sending" defaultText="Sending..." />
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Send className="h-4 w-4" />
                        <TranslatedText textKey="contact.form.submit" defaultText="Send Message" />
                      </span>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
            
            {/* Location Information */}
            <div className="flex flex-col gap-4">
              {templeLocations.map((location, index) => (
                <div 
                  key={index}
                  className="bg-white/80 dark:bg-black/20 p-4 rounded-lg border border-orange-200/50 dark:border-orange-800/30 flex flex-col gap-2"
                >
                  <h3 className="text-md font-medium text-orange-800 dark:text-orange-200">{location.name}</h3>
                  
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 mt-0.5 text-orange-600 dark:text-orange-400" />
                    <span>{location.address}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    <span>{location.phone}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    <span>{location.email}</span>
                  </div>
                </div>
              ))}
              
              {/* Additional contact info */}
              <div className="bg-gradient-to-br from-orange-100/50 to-amber-100/50 dark:from-orange-900/20 dark:to-amber-900/20 p-4 rounded-lg border border-orange-200/50 dark:border-orange-800/30">
                <h3 className="text-md font-medium mb-2 text-orange-800 dark:text-orange-200">
                  <TranslatedText textKey="contact.visitingHours" defaultText="Visiting Hours" />
                </h3>
                
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>
                      <TranslatedText textKey="contact.weekdays" defaultText="Weekdays" />
                    </span>
                    <span>6:00 AM - 8:30 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      <TranslatedText textKey="contact.weekends" defaultText="Weekends & Holidays" /> 
                    </span>
                    <span>5:30 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      <TranslatedText textKey="contact.specialAartis" defaultText="Special Aartis" />
                    </span>
                    <span>See Temple Schedule</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
        
        {/* Footer with ornamental design */}
        <DialogFooter className="mt-3 pt-3 flex items-center justify-between border-t border-orange-200/30 dark:border-orange-800/30 relative">
          {/* Decorative footer pattern */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-300 via-amber-400 to-orange-300"></div>
          
          <Button 
            variant="outline" 
            onClick={() => setOpen(false)}
            className="px-3 py-1.5 h-auto bg-gradient-to-b from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 border-orange-200 dark:from-orange-950/40 dark:to-amber-950/30 dark:hover:from-orange-900/50 dark:hover:to-amber-900/40 dark:border-orange-700 text-orange-800 dark:text-orange-200"
          >
            <TranslatedText textKey="close" defaultText="Close" />
          </Button>
          
          <div className="text-xs text-muted-foreground italic">
            <TranslatedText 
              textKey="contact.response" 
              defaultText="We aim to respond within 48 hours" 
            />
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}