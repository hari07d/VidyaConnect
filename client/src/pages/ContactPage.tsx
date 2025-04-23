import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { toast } from "@/hooks/use-toast";
import TranslatedText from "@/components/TranslatedText";

// Define the form data structure
type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  useEffect(() => {
    // Set page title
    document.title = "Contact | Poornaprajna Vidyapeetha";
  }, []);

  const form = useForm<ContactFormData>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });
  
  const onSubmit = async (data: ContactFormData) => {
    try {
      // Here we would normally send the data to the server
      console.log("Form submitted:", data);
      
      // Show success message
      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. We will get back to you soon.",
      });
      
      // Reset the form
      form.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "There was a problem sending your message. Please try again later.",
        variant: "destructive",
      });
    }
  };
  
  return (
    <div className="container mx-auto py-8">
      <div 
        className="max-w-2xl mx-auto bg-card rounded-lg shadow-lg overflow-hidden"
        style={{
          backgroundImage: 'url("/images/temple-pattern-bg.svg")',
          backgroundSize: '400px',
          backgroundRepeat: 'repeat',
          opacity: 0.95,
        }}
      >
        <div className="relative p-8 bg-background/95 backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-orange-600"></div>
          
          <CardHeader className="p-0 mb-8">
            <div className="flex items-center justify-center mb-4">
              <img 
                src="/images/om-symbol.svg" 
                alt="Om Symbol" 
                className="h-12 w-12 text-orange-500 opacity-90"
              />
            </div>
            <CardTitle className="text-2xl font-bold text-center">
              <TranslatedText textKey="contact.title" defaultText="Contact Us" />
            </CardTitle>
            <CardDescription className="text-center mt-2">
              <TranslatedText 
                textKey="contact.description" 
                defaultText="We'd love to hear from you. Fill out the form below to get in touch with us."
              />
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-0">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium">
                  <TranslatedText textKey="contact.nameLabel" defaultText="Your Name" />
                </label>
                <Input
                  id="name"
                  {...form.register("name", { required: true })}
                  className="w-full"
                  placeholder="John Doe"
                />
                {form.formState.errors.name && (
                  <p className="text-sm text-destructive">Name is required</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium">
                  <TranslatedText textKey="contact.emailLabel" defaultText="Email Address" />
                </label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email", { 
                    required: true,
                    pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i 
                  })}
                  className="w-full"
                  placeholder="john@example.com"
                />
                {form.formState.errors.email?.type === 'required' && (
                  <p className="text-sm text-destructive">Email is required</p>
                )}
                {form.formState.errors.email?.type === 'pattern' && (
                  <p className="text-sm text-destructive">Please enter a valid email</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="block text-sm font-medium">
                  <TranslatedText textKey="contact.subjectLabel" defaultText="Subject" />
                </label>
                <Input
                  id="subject"
                  {...form.register("subject", { required: true })}
                  className="w-full"
                  placeholder="Inquiry about temple services"
                />
                {form.formState.errors.subject && (
                  <p className="text-sm text-destructive">Subject is required</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium">
                  <TranslatedText textKey="contact.messageLabel" defaultText="Your Message" />
                </label>
                <Textarea
                  id="message"
                  {...form.register("message", { required: true })}
                  rows={5}
                  className="w-full"
                  placeholder="Please type your message here..."
                />
                {form.formState.errors.message && (
                  <p className="text-sm text-destructive">Message is required</p>
                )}
              </div>
              
              <div className="flex justify-center pt-4">
                <Button 
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <TranslatedText textKey="contact.submitButton" defaultText="Send Message" />
                </Button>
              </div>
            </form>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
              <div className="flex flex-col items-center">
                <h3 className="font-medium text-lg mb-2">
                  <TranslatedText textKey="contact.addressTitle" defaultText="Our Address" />
                </h3>
                <p className="text-center text-muted-foreground">
                  <TranslatedText 
                    textKey="contact.address" 
                    defaultText="Poornaprajna Vidyapeetha, Bengaluru, Karnataka, India - 560058" 
                  />
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <h3 className="font-medium text-lg mb-2">
                  <TranslatedText textKey="contact.contactTitle" defaultText="Contact Info" />
                </h3>
                <p className="text-center text-muted-foreground">
                  <TranslatedText 
                    textKey="contact.phone" 
                    defaultText="Phone: +91 80 2846 8626" 
                  /> <br />
                  <TranslatedText 
                    textKey="contact.email" 
                    defaultText="Email: info@poornaprajnavidyapeetha.org" 
                  />
                </p>
              </div>
            </div>
          </CardContent>
        </div>
      </div>
    </div>
  );
}