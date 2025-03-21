import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useAdminAuth } from "@/lib/adminAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, HelpCircle } from "lucide-react";
import AnimatedTempleWelcome from "@/components/admin/AnimatedTempleWelcome";
import LoginErrorGuide from "@/components/admin/LoginErrorGuide";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { login, isAuthenticated } = useAdminAuth();
  const [showErrorGuide, setShowErrorGuide] = useState(false);
  const [loginError, setLoginError] = useState<string>();

  console.log("LoginPage state:", { showErrorGuide, loginError }); // Debug log

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Redirect if already logged in
  if (isAuthenticated) {
    setLocation("/admin");
    return null;
  }

  async function onSubmit(data: LoginForm) {
    try {
      console.log("Attempting login with username:", data.username);
      await login(data.username, data.password);

      toast({
        title: "Login successful",
        description: "Welcome to the admin dashboard",
      });

      setLocation("/admin");
    } catch (error) {
      console.error("Login error:", error);
      const errorMessage = error instanceof Error ? error.message : "Invalid username or password";
      setLoginError(errorMessage);
      setShowErrorGuide(true); // Automatically show error guide on error

      toast({
        variant: "destructive",
        title: "Login failed",
        description: (
          <div className="flex items-center justify-between">
            <span>{errorMessage}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowErrorGuide(true)}
            >
              Need Help?
            </Button>
          </div>
        ),
      });
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-orange-50 to-yellow-50">
      <AnimatedTempleWelcome />
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-orange-900">Admin Login</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your username"
                        className="border-orange-200 focus:border-orange-500"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Enter your password"
                        className="border-orange-200 focus:border-orange-500"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="space-y-4">
                <Button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full text-muted-foreground"
                  onClick={() => setShowErrorGuide(true)}
                >
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Need help logging in?
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <LoginErrorGuide
        open={showErrorGuide}
        onClose={() => {
          console.log("Closing error guide"); // Debug log
          setShowErrorGuide(false);
        }}
        error={loginError}
      />
    </div>
  );
}