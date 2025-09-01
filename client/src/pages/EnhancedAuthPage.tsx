import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { useUserAuth } from "@/hooks/useUserAuth";
import type { UserLogin, UserRegistration, OtpRequest, OtpVerify } from "@/hooks/useUserAuth";
import { useLocation } from "wouter";
import { Eye, EyeOff, Mail, Phone, Lock, LogIn, UserPlus, MessageSquare, Shield, CheckCircle } from "lucide-react";

// Validation schemas
const loginSchema = z.object({
  identifier: z.string().min(1, "Email or phone number is required"),
  password: z.string().optional(),
  loginMethod: z.enum(["password", "otp"]).default("password"),
}).refine((data) => {
  if (data.loginMethod === "password" && !data.password) {
    return false;
  }
  return true;
}, {
  message: "Password is required for password login",
  path: ["password"],
});

const registrationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address").optional(),
  mobileNumber: z.string().regex(/^[+]?[0-9]{10,15}$/, "Please enter a valid mobile number").optional(),
  password: z.string().min(6, "Password must be at least 6 characters").optional(),
  confirmPassword: z.string().optional(),
}).refine((data) => data.email || data.mobileNumber, {
  message: "Either email or mobile number is required",
  path: ["email"],
}).refine((data) => {
  if (data.password && data.password !== data.confirmPassword) {
    return false;
  }
  return true;
}, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
});

type LoginFormData = z.infer<typeof loginSchema>;
type RegistrationFormData = z.infer<typeof registrationSchema>;
type OtpFormData = z.infer<typeof otpSchema>;

export default function EnhancedAuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpStep, setOtpStep] = useState<{
    show: boolean;
    identifier: string;
    type: 'login' | 'register' | 'reset';
    identifierType: string;
  }>({ show: false, identifier: "", type: "login", identifierType: "email" });
  
  const { login, register, requestOtp, verifyOtp } = useUserAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Form instances
  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
      loginMethod: "password",
    },
  });

  const registrationForm = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: "",
      email: "",
      mobileNumber: "",
      password: "",
      confirmPassword: "",
    },
  });

  const otpForm = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  // Helper function to validate identifier
  const validateIdentifier = (identifier: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[0-9]{10,15}$/;
    
    if (emailRegex.test(identifier)) return { isValid: true, type: 'email' };
    if (phoneRegex.test(identifier)) return { isValid: true, type: 'phone' };
    return { isValid: false, type: null };
  };

  // Login submission
  const onLoginSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const validation = validateIdentifier(data.identifier);
      if (!validation.isValid) {
        toast({
          title: "Invalid format",
          description: "Please enter a valid email address or phone number",
          variant: "destructive",
        });
        return;
      }

      if (data.loginMethod === "password") {
        // Password-based login
        const credentials: UserLogin = {
          identifier: data.identifier,
          password: data.password,
          loginMethod: "password",
        };

        await login(credentials);
        
        toast({
          title: "Login successful!",
          description: "Welcome back! You can now access all temple services.",
          variant: "default",
        });

        setLocation("/");
      } else {
        // OTP-based login - request OTP first
        const otpRequest: OtpRequest = {
          identifier: data.identifier,
          type: "login",
        };

        const response = await requestOtp(otpRequest);
        
        setOtpStep({
          show: true,
          identifier: data.identifier,
          type: "login",
          identifierType: response.identifierType,
        });

        toast({
          title: "OTP sent!",
          description: response.message,
          variant: "default",
        });
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast({
        title: "Login failed",
        description: error.message || "Please check your credentials and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Registration submission
  const onRegistrationSubmit = async (data: RegistrationFormData) => {
    setIsLoading(true);
    try {
      if (data.password) {
        // Password-based registration
        const userData: UserRegistration = {
          name: data.name,
          email: data.email || undefined,
          mobileNumber: data.mobileNumber || undefined,
          password: data.password,
        };

        await register(userData);
        
        toast({
          title: "Registration successful!",
          description: "Welcome to the temple community! You can now access all services.",
          variant: "default",
        });

        setLocation("/");
      } else {
        // OTP-based registration - request OTP first
        const identifier = data.email || data.mobileNumber!;
        const otpRequest: OtpRequest = {
          identifier,
          type: "register",
        };

        const response = await requestOtp(otpRequest);
        
        setOtpStep({
          show: true,
          identifier,
          type: "register",
          identifierType: response.identifierType,
        });

        toast({
          title: "OTP sent!",
          description: response.message,
          variant: "default",
        });
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      toast({
        title: "Registration failed",
        description: error.message || "Please check your information and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // OTP verification
  const onOtpSubmit = async (data: OtpFormData) => {
    setIsLoading(true);
    try {
      const otpVerify: OtpVerify = {
        identifier: otpStep.identifier,
        otp: data.otp,
        type: otpStep.type,
      };

      await verifyOtp(otpVerify);
      
      toast({
        title: "Verification successful!",
        description: `Welcome! You can now access all temple services.`,
        variant: "default",
      });

      setLocation("/");
    } catch (error: any) {
      console.error("OTP verification error:", error);
      toast({
        title: "Verification failed",
        description: error.message || "Please check your OTP and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackFromOtp = () => {
    setOtpStep({ show: false, identifier: "", type: "login", identifierType: "email" });
    otpForm.reset();
  };

  if (otpStep.show) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
          <CardHeader className="space-y-3 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white rounded-t-lg">
            <CardTitle className="text-2xl font-bold text-center flex items-center justify-center gap-3">
              <MessageSquare className="h-6 w-6" />
              Verify OTP
            </CardTitle>
            <CardDescription className="text-center text-white/90">
              {otpStep.identifierType === 'dual' 
                ? "Enter the 6-digit code sent to both your email and phone"
                : `Enter the 6-digit code sent to your ${otpStep.identifierType}`}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <Form {...otpForm}>
              <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-6">
                <FormField
                  control={otpForm.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>OTP Code</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="text"
                          placeholder="Enter 6-digit OTP"
                          maxLength={6}
                          className="text-center text-xl tracking-widest border-orange-200 focus:border-orange-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-4">
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
                    disabled={isLoading}
                  >
                    {isLoading ? "Verifying..." : "Verify OTP"}
                  </Button>
                  
                  <Button 
                    type="button" 
                    variant="outline"
                    className="w-full"
                    onClick={handleBackFromOtp}
                  >
                    Back
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
        <CardHeader className="space-y-3 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white rounded-t-lg">
          <CardTitle className="text-3xl font-bold text-center">
            🕉️ Temple Access
          </CardTitle>
          <CardDescription className="text-center text-white/90">
            Join our spiritual community
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <Tabs defaultValue="login" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login" className="flex items-center gap-2">
                <LogIn className="h-4 w-4" />
                Login
              </TabsTrigger>
              <TabsTrigger value="register" className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Register
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-6">
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
                  <FormField
                    control={loginForm.control}
                    name="identifier"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email or Phone Number</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
                            <Input
                              {...field}
                              type="text"
                              placeholder="Enter email or phone number"
                              className="pl-10 border-orange-200 focus:border-orange-500"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={loginForm.control}
                    name="loginMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Login Method</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex space-x-6"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="password" id="password" />
                              <Label htmlFor="password">Password</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="otp" id="otp" />
                              <Label htmlFor="otp">OTP</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {loginForm.watch("loginMethod") === "password" && (
                    <FormField
                      control={loginForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
                              <Input
                                {...field}
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                className="pl-10 pr-10 border-orange-200 focus:border-orange-500"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? (
                                  <EyeOff className="h-4 w-4 text-orange-500" />
                                ) : (
                                  <Eye className="h-4 w-4 text-orange-500" />
                                )}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
                    disabled={isLoading}
                  >
                    {isLoading ? "Processing..." : `Login with ${loginForm.watch("loginMethod") === "password" ? "Password" : "OTP"}`}
                  </Button>
                </form>
              </Form>
            </TabsContent>

            <TabsContent value="register" className="space-y-6">
              <Form {...registrationForm}>
                <form onSubmit={registrationForm.handleSubmit(onRegistrationSubmit)} className="space-y-6">
                  <FormField
                    control={registrationForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <UserPlus className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
                            <Input
                              {...field}
                              type="text"
                              placeholder="Enter your full name"
                              className="pl-10 border-orange-200 focus:border-orange-500"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-4 border border-orange-200 rounded-lg p-4 bg-orange-50/50">
                    <div className="flex items-center gap-2 text-sm text-orange-700 font-medium">
                      <Shield className="h-4 w-4" />
                      Enhanced Security Options
                    </div>
                    <p className="text-sm text-orange-600">
                      Provide both email and phone for dual OTP delivery - receive verification codes through both channels for enhanced security!
                    </p>
                    
                    <FormField
                      control={registrationForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address (Recommended)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
                              <Input
                                {...field}
                                type="email"
                                placeholder="Enter your email address"
                                className="pl-10 border-orange-200 focus:border-orange-500"
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={registrationForm.control}
                      name="mobileNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mobile Number (Recommended)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
                              <Input
                                {...field}
                                type="tel"
                                placeholder="Enter your mobile number"
                                className="pl-10 border-orange-200 focus:border-orange-500"
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {registrationForm.watch("email") && registrationForm.watch("mobileNumber") && (
                      <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 p-2 rounded">
                        <CheckCircle className="h-4 w-4" />
                        Great! You'll receive OTPs through both email and SMS for maximum security.
                      </div>
                    )}
                  </div>

                  <FormField
                    control={registrationForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password (Optional - leave blank for OTP registration)</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
                            <Input
                              {...field}
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter password (optional)"
                              className="pl-10 pr-10 border-orange-200 focus:border-orange-500"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4 text-orange-500" />
                              ) : (
                                <Eye className="h-4 w-4 text-orange-500" />
                              )}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {registrationForm.watch("password") && (
                    <FormField
                      control={registrationForm.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Confirm Password</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
                              <Input
                                {...field}
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm your password"
                                className="pl-10 pr-10 border-orange-200 focus:border-orange-500"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              >
                                {showConfirmPassword ? (
                                  <EyeOff className="h-4 w-4 text-orange-500" />
                                ) : (
                                  <Eye className="h-4 w-4 text-orange-500" />
                                )}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating Account..." : `Register${registrationForm.watch("password") ? " with Password" : " with OTP"}`}
                  </Button>
                </form>
              </Form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}