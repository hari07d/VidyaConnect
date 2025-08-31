
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useUserAuth } from "@/hooks/useUserAuth";
import { useLocation } from "wouter";
import { Mail, ArrowLeft, Send } from "lucide-react";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function UserForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { forgotPassword } = useUserAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const [resetResponse, setResetResponse] = useState<any>(null);

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    try {
      const response = await forgotPassword(data.email);
      setResetResponse(response);
      setIsSubmitted(true);
      toast({
        title: "Reset instructions prepared!",
        description: response.developmentNote || "Please check your email for password reset instructions.",
        variant: "default",
      });
    } catch (error: any) {
      console.error("Forgot password error:", error);
      toast({
        title: "Request failed",
        description: error.message || "Failed to process password reset request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
          <CardHeader className="space-y-3 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-t-lg text-center">
            <CardTitle className="text-3xl font-bold flex items-center justify-center gap-3">
              <Send className="h-8 w-8" />
              Check Your Email
            </CardTitle>
            <CardDescription className="text-green-100 text-lg">
              Password reset instructions have been sent
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 text-center space-y-6">
            <div className="text-gray-600">
              {resetResponse?.resetLink ? (
                <>
                  <p className="mb-4 text-amber-600 font-semibold">
                    🚧 Development Mode
                  </p>
                  <p className="mb-4">
                    Since email is not configured, use the link below to reset your password:
                  </p>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                    <a 
                      href={resetResponse.resetLink}
                      className="text-blue-600 hover:text-blue-800 underline break-all text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {resetResponse.resetLink}
                    </a>
                  </div>
                  <p className="text-sm text-gray-500">
                    In production, this link would be sent to your email address.
                  </p>
                </>
              ) : (
                <>
                  <p className="mb-4">
                    We've sent password reset instructions to your email address.
                  </p>
                  <p className="mb-6">
                    Please check your inbox and follow the instructions to reset your password.
                  </p>
                  <p className="text-sm text-gray-500">
                    Didn't receive the email? Check your spam folder or try again.
                  </p>
                </>
              )}
            </div>
            
            <div className="space-y-3">
              <Button
                onClick={() => setIsSubmitted(false)}
                variant="outline"
                className="w-full"
              >
                Try Again
              </Button>
              
              <Button
                onClick={() => setLocation("/users/login")}
                className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
        <CardHeader className="space-y-3 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-t-lg">
          <CardTitle className="text-3xl font-bold text-center flex items-center justify-center gap-3">
            <Mail className="h-8 w-8" />
            Forgot Password
          </CardTitle>
          <CardDescription className="text-green-100 text-center text-lg">
            Enter your email to receive reset instructions
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-orange-800">Email Address</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-orange-500" />
                        <Input
                          {...field}
                          type="email"
                          placeholder="Enter your registered email"
                          className="pl-10 border-orange-200 focus:border-orange-500"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-semibold text-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Sending Instructions...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Send className="h-5 w-5" />
                    Send Reset Instructions
                  </div>
                )}
              </Button>
            </form>
          </Form>

          <div className="mt-8 text-center">
            <Button
              variant="link"
              className="text-green-700 hover:text-green-800 font-semibold"
              onClick={() => setLocation("/users/login")}
            >
              <div className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Login
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
