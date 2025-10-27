import { useState, useEffect, useCallback } from "react";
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
import { Eye, EyeOff, Mail, Phone, Lock, LogIn, UserPlus, MessageSquare, Shield, CheckCircle, Smartphone, Globe, Star, Heart, Zap, Timer, ArrowLeft, Loader2 } from "lucide-react";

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
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);
  const [rememberMe, setRememberMe] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<{
    score: number;
    feedback: string[];
    color: string;
  }>({
    score: 0,
    feedback: [],
    color: "bg-gray-200"
  });
  const [countdownActive, setCountdownActive] = useState(false);
  const [otpStep, setOtpStep] = useState<{
    show: boolean;
    identifier: string;
    type: 'login' | 'register' | 'reset';
    identifierType: string;
    countdown: number;
  }>({ show: false, identifier: "", type: "login", identifierType: "email", countdown: 0 });
  
  const { login, register, requestOtp, verifyOtp } = useUserAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Redirect if already authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Wait a bit to ensure logout has completed if user just logged out
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const res = await fetch('/api/user', { 
          credentials: 'include',
          cache: 'no-cache' // Prevent cached responses
        });
        
        if (res.ok) {
          const user = await res.json();
          if (user) {
            console.log('User already authenticated, redirecting to home');
            setLocation('/');
          }
        }
      } catch (err) {
        // User is not authenticated, stay on login page
        console.log('Not authenticated, showing login page');
      }
    };
    
    checkAuth();
  }, [setLocation]);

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


  // Load remembered user on component mount
  useEffect(() => {
    const rememberedUser = localStorage.getItem('temple_remember_user');
    if (rememberedUser) {
      loginForm.setValue('identifier', rememberedUser);
      setRememberMe(true);
    }
  }, [loginForm]);

  const otpForm = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  // Advanced helper functions
  const calculatePasswordStrength = useCallback((password: string) => {
    let score = 0;
    const feedback = [];
    
    if (password.length >= 8) score += 1;
    else feedback.push("At least 8 characters");
    
    if (/[a-z]/.test(password)) score += 1;
    else feedback.push("Include lowercase letters");
    
    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push("Include uppercase letters");
    
    if (/[0-9]/.test(password)) score += 1;
    else feedback.push("Include numbers");
    
    if (/[^a-zA-Z0-9]/.test(password)) score += 1;
    else feedback.push("Include special characters");
    
    let color = "bg-red-500";
    if (score >= 2) color = "bg-yellow-500";
    if (score >= 4) color = "bg-green-500";
    
    return { score, feedback, color };
  }, []);

  // Monitor password strength for registration
  const passwordValue = registrationForm.watch("password");
  useEffect(() => {
    if (passwordValue) {
      const strength = calculatePasswordStrength(passwordValue);
      setPasswordStrength(strength);
    } else {
      setPasswordStrength({ score: 0, feedback: [], color: "bg-gray-200" });
    }
  }, [passwordValue, calculatePasswordStrength]);

  // Also monitor login password strength
  const loginPasswordValue = loginForm.watch("password");
  useEffect(() => {
    if (loginPasswordValue && loginForm.watch("loginMethod") === "password") {
      const strength = calculatePasswordStrength(loginPasswordValue);
      setPasswordStrength(strength);
    }
  }, [loginPasswordValue, calculatePasswordStrength, loginForm]);

  const startCountdown = useCallback(() => {
    if (countdownActive) return;
    
    setCountdownActive(true);
    setOtpStep(prev => ({ ...prev, countdown: 120 }));
    
    const timer = setInterval(() => {
      setOtpStep(prev => {
        if (prev.countdown <= 1) {
          setCountdownActive(false);
          clearInterval(timer);
          return { ...prev, countdown: 0 };
        }
        return { ...prev, countdown: prev.countdown - 1 };
      });
    }, 1000);
  }, [countdownActive]);

  // Lockout handling
  useEffect(() => {
    if (lockoutTime) {
      const timer = setTimeout(() => {
        setLockoutTime(null);
        setLoginAttempts(0);
      }, lockoutTime);
      
      return () => clearTimeout(timer);
    }
  }, [lockoutTime]);

  // Helper function to validate identifier
  const validateIdentifier = (identifier: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[0-9]{10,15}$/;
    
    if (emailRegex.test(identifier)) return { isValid: true, type: 'email' };
    if (phoneRegex.test(identifier)) return { isValid: true, type: 'phone' };
    return { isValid: false, type: null };
  };

  // Enhanced login submission with security features
  const onLoginSubmit = async (data: LoginFormData) => {
    // Check for lockout
    if (lockoutTime) {
      const remaining = Math.ceil((lockoutTime - Date.now()) / 1000);
      toast({
        title: "Account temporarily locked",
        description: `Please wait ${remaining} seconds before trying again.`,
        variant: "destructive",
      });
      return;
    }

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
        
        // Reset login attempts on success
        setLoginAttempts(0);
        setLockoutTime(null);
        
        // Handle remember me
        if (rememberMe) {
          localStorage.setItem('temple_remember_user', data.identifier);
        }
        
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
          countdown: 120,
        });

        startCountdown();

        toast({
          title: "OTP sent!",
          description: response.message,
          variant: "default",
        });
      }
    } catch (error: any) {
      console.error("Login error:", error);
      
      // Increment login attempts for failed login
      const newAttempts = loginAttempts + 1;
      setLoginAttempts(newAttempts);
      
      // Lock account after 3 failed attempts
      if (newAttempts >= 3) {
        setLockoutTime(Date.now() + 300000); // 5 minutes lockout
        toast({
          title: "Account temporarily locked",
          description: "Too many failed login attempts. Please wait 5 minutes before trying again.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Login failed",
          description: `${error.message || "Please check your credentials and try again."} (${3 - newAttempts} attempts remaining)`,
          variant: "destructive",
        });
      }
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
          countdown: 120,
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
    setOtpStep({ show: false, identifier: "", type: "login", identifierType: "email", countdown: 0 });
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
            {/* Countdown Timer */}
            {otpStep.countdown > 0 && (
              <div className="text-center text-white/80 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <Timer className="h-4 w-4" />
                  <span>Code expires in {Math.floor(otpStep.countdown / 60)}:{(otpStep.countdown % 60).toString().padStart(2, '0')}</span>
                </div>
              </div>
            )}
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
              {/* Social Login with Individual Provider Buttons */}
              <div className="space-y-4">
                <div className="text-center text-sm text-gray-600 font-medium mb-3">
                  Or Sign in with
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {/* Apple Login Button - Coming Soon */}
                  <Button
                    type="button"
                    disabled
                    className="h-12 bg-gray-300 text-gray-500 border-0 transition-all duration-300 text-base font-medium cursor-not-allowed opacity-50"
                    data-testid="button-apple-login"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                    </svg>
                    Apple (Soon)
                  </Button>

                  {/* Google Login Button - Direct OAuth */}
                  <Button
                    type="button"
                    className="h-12 bg-[#DB4437] hover:bg-[#C33D2E] text-white border-0 transition-all duration-300 text-base font-medium"
                    onClick={() => window.location.href = '/api/auth/google'}
                    data-testid="button-google-login"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                  </Button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-gray-500">Or continue with email/phone</span>
                  </div>
                </div>
              </div>

              {/* Regular Login Form */}
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
                  <FormField
                    control={loginForm.control}
                    name="identifier"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-orange-500" />
                          Email or Phone Number
                        </FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300">
                              <Mail className="h-5 w-5 text-orange-500 group-focus-within:scale-110 group-focus-within:text-orange-600 transition-all duration-300" />
                            </div>
                            <Input
                              {...field}
                              type="text"
                              placeholder="Enter email or phone number"
                              className="pl-11 border-2 border-orange-200 focus:border-orange-500 focus:shadow-lg focus:shadow-orange-100 transition-all duration-300"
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
                          <FormLabel className="flex items-center gap-2">
                            <Shield className="h-4 w-4 text-orange-500" />
                            Password
                          </FormLabel>
                          <FormControl>
                            <div className="relative group">
                              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300">
                                <Lock className="h-5 w-5 text-orange-500 group-focus-within:scale-110 group-focus-within:text-orange-600 transition-all duration-300" />
                              </div>
                              <Input
                                {...field}
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                className="pl-11 pr-12 border-2 border-orange-200 focus:border-orange-500 focus:shadow-lg focus:shadow-orange-100 transition-all duration-300"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent group/eye"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? (
                                  <EyeOff className="h-5 w-5 text-orange-500 group-hover/eye:text-orange-600 group-hover/eye:scale-110 transition-all duration-300" />
                                ) : (
                                  <Eye className="h-5 w-5 text-orange-500 group-hover/eye:text-orange-600 group-hover/eye:scale-110 transition-all duration-300" />
                                )}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {/* Remember Me */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="remember-me"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500"
                      />
                      <Label htmlFor="remember-me" className="text-sm font-medium text-gray-700">
                        Remember me
                      </Label>
                    </div>
                    
                    {/* Login Attempts Warning */}
                    {loginAttempts > 0 && loginAttempts < 3 && (
                      <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                        <Shield className="h-4 w-4" />
                        <span>Warning: {loginAttempts} failed attempt{loginAttempts > 1 ? 's' : ''}. {3 - loginAttempts} attempt{3 - loginAttempts > 1 ? 's' : ''} remaining.</span>
                      </div>
                    )}
                    
                    {/* Lockout Warning */}
                    {lockoutTime && (
                      <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 p-2 rounded border border-red-200">
                        <Timer className="h-4 w-4" />
                        <span>Account temporarily locked. Please wait before trying again.</span>
                      </div>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    className="group relative w-full h-12 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 transform hover:scale-[1.02] transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl font-semibold"
                    disabled={isLoading || lockoutTime !== null}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                    {isLoading ? (
                      <div className="relative flex items-center justify-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Processing...</span>
                      </div>
                    ) : (
                      <div className="relative flex items-center justify-center gap-2">
                        <LogIn className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                        <span>{`Login with ${loginForm.watch("loginMethod") === "password" ? "Password" : "OTP"}`}</span>
                      </div>
                    )}
                  </Button>
                </form>
              </Form>
            </TabsContent>

            <TabsContent value="register" className="space-y-6">
              {/* Social Login with Individual Provider Buttons */}
              <div className="space-y-4">
                <div className="text-center text-sm text-gray-600 font-medium mb-3">
                  Or Sign up with
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {/* Apple Sign Up Button - Coming Soon */}
                  <Button
                    type="button"
                    disabled
                    className="h-12 bg-gray-300 text-gray-500 border-0 transition-all duration-300 text-base font-medium cursor-not-allowed opacity-50"
                    data-testid="button-apple-register"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                    </svg>
                    Apple (Soon)
                  </Button>

                  {/* Google Sign Up Button - Direct OAuth */}
                  <Button
                    type="button"
                    className="h-12 bg-[#DB4437] hover:bg-[#C33D2E] text-white border-0 transition-all duration-300 text-base font-medium"
                    onClick={() => window.location.href = '/api/auth/google'}
                    data-testid="button-google-register"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                  </Button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-gray-500">Or register with email/phone</span>
                  </div>
                </div>
              </div>

              <Form {...registrationForm}>
                <form onSubmit={registrationForm.handleSubmit(onRegistrationSubmit)} className="space-y-6">
                  <FormField
                    control={registrationForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Heart className="h-4 w-4 text-orange-500" />
                          Full Name
                        </FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300">
                              <UserPlus className="h-5 w-5 text-orange-500 group-focus-within:scale-110 group-focus-within:text-orange-600 transition-all duration-300" />
                            </div>
                            <Input
                              {...field}
                              type="text"
                              placeholder="Enter your full name"
                              className="pl-11 border-2 border-orange-200 focus:border-orange-500 focus:shadow-lg focus:shadow-orange-100 transition-all duration-300"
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
                          <FormLabel className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-orange-500" />
                            Email Address (Recommended)
                          </FormLabel>
                          <FormControl>
                            <div className="relative group">
                              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300">
                                <Mail className="h-5 w-5 text-orange-500 group-focus-within:scale-110 group-focus-within:text-orange-600 transition-all duration-300" />
                              </div>
                              <Input
                                {...field}
                                type="email"
                                placeholder="Enter your email address"
                                className="pl-11 border-2 border-orange-200 focus:border-orange-500 focus:shadow-lg focus:shadow-orange-100 transition-all duration-300"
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
                          <FormLabel className="flex items-center gap-2">
                            <Smartphone className="h-4 w-4 text-orange-500" />
                            Mobile Number (Recommended)
                          </FormLabel>
                          <FormControl>
                            <div className="relative group">
                              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300">
                                <Phone className="h-5 w-5 text-orange-500 group-focus-within:scale-110 group-focus-within:text-orange-600 transition-all duration-300" />
                              </div>
                              <Input
                                {...field}
                                type="tel"
                                placeholder="Enter your mobile number"
                                className="pl-11 border-2 border-orange-200 focus:border-orange-500 focus:shadow-lg focus:shadow-orange-100 transition-all duration-300"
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
                        <FormLabel className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-orange-500" />
                          Password (Optional - leave blank for OTP registration)
                        </FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300">
                              <Lock className="h-5 w-5 text-orange-500 group-focus-within:scale-110 group-focus-within:text-orange-600 transition-all duration-300" />
                            </div>
                            <Input
                              {...field}
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter password (optional)"
                              className="pl-11 pr-12 border-2 border-orange-200 focus:border-orange-500 focus:shadow-lg focus:shadow-orange-100 transition-all duration-300"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent group/eye"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? (
                                <EyeOff className="h-5 w-5 text-orange-500 group-hover/eye:text-orange-600 group-hover/eye:scale-110 transition-all duration-300" />
                              ) : (
                                <Eye className="h-5 w-5 text-orange-500 group-hover/eye:text-orange-600 group-hover/eye:scale-110 transition-all duration-300" />
                              )}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                        
                        {/* Password strength indicator for registration */}
                        {field.value && (
                          <div className="mt-2">
                            <div className="flex justify-between text-xs mb-1">
                              <span>Password Strength</span>
                              <span className="font-medium">
                                {passwordStrength.score < 2 ? 'Weak' : 
                                 passwordStrength.score < 4 ? 'Medium' : 'Strong'}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                                style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                              ></div>
                            </div>
                            {passwordStrength.feedback.length > 0 && (
                              <div className="mt-1 text-xs text-gray-600">
                                <span>Suggestions: </span>
                                {passwordStrength.feedback.join(', ')}
                              </div>
                            )}
                          </div>
                        )}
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