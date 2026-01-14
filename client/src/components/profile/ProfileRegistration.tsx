import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Edit, Save, User, UserCheck, Check, ChevronsUpDown, KeyRound } from "lucide-react";
import { cn } from "@/lib/utils";
import TranslatedText from "@/components/TranslatedText";
import { GOTRAS, RASHIS, NAKSHATRAS, RASHI_NAKSHATRA_MAP, NAKSHATRA_RASHI_MAP } from "@shared/schema";
import FamilyMembersSection from "@/components/profile/FamilyMembersSection";
import { PasswordCreation } from "@/components/profile/PasswordCreation";
import { ChangePassword } from "@/components/profile/ChangePassword";

// Profile registration schema
const profileRegistrationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().default("India"),
  pincode: z.string().optional(),
  mobileNumber: z.string().min(10, "Mobile number must be at least 10 digits"),
  whatsappNumber: z.string().optional(),
  rashi: z.string().optional(),
  nakshatra: z.string().optional(),
  gotra: z.string().optional(),
  specialNotes: z.string().optional(),
});

type ProfileRegistrationForm = z.infer<typeof profileRegistrationSchema>;

export default function ProfileRegistration() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [showPasswordCreation, setShowPasswordCreation] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [hasPassword, setHasPassword] = useState(false);

  // Initialize form first
  const form = useForm<ProfileRegistrationForm>({
    resolver: zodResolver(profileRegistrationSchema),
    defaultValues: {
      name: "",
      email: "",
      address: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
      mobileNumber: "",
      whatsappNumber: "",
      rashi: "",
      nakshatra: "",
      gotra: "",
      specialNotes: "",
    },
  });

  // Query to check if user already has a profile
  const { data: existingProfile, isLoading, error } = useQuery<ProfileRegistrationForm>({
    queryKey: ['/api/my-profile'],
    retry: false,
  });

  // Query to check if OAuth user has a linked password account
  const { data: oauthUserData } = useQuery<any>({
    queryKey: ['/api/auth/oauth/user'],
    retry: false,
  });

  // Query to check current session status (including regular login)
  const { data: authStatus } = useQuery<any>({
    queryKey: ['/api/auth/status'],
    retry: false,
  });

  // Update hasPassword state when authStatus or oauthUserData changes
  useEffect(() => {
    // A user has a password if:
    // 1. They are logged in via email/password (authStatus.isAuthenticated is true and NOT an OAuth user)
    // 2. They are an OAuth user linked to a password account (oauthUserData.linkedUserId exists)
    const isRegularAuth = authStatus?.isAuthenticated && !authStatus?.userInfo?.provider;
    const isLinkedOAuth = !!oauthUserData?.linkedUserId;
    
    // DEBUG: Log password check details
    console.log("[ProfileRegistration] Password visibility check:", {
      isRegularAuth,
      isLinkedOAuth,
      isAuthenticated: authStatus?.isAuthenticated,
      provider: authStatus?.userInfo?.provider,
      linkedUserId: oauthUserData?.linkedUserId
    });
    
    const passwordExists = isRegularAuth || isLinkedOAuth;
    setHasPassword(passwordExists);
  }, [authStatus, oauthUserData]);

  console.log("[ProfileRegistration] Query state:", { 
    hasData: !!existingProfile, 
    isLoading, 
    hasError: !!error,
    profileName: existingProfile?.name,
    hasPassword,
    linkedUserId: oauthUserData?.linkedUserId 
  });

  // Bidirectional Rashi-Nakshatra filtering
  const selectedRashi = form.watch("rashi");
  const selectedNakshatra = form.watch("nakshatra");
  
  // Only apply filtering when ONE field is selected, not both
  const filteredNakshatras = selectedRashi && !selectedNakshatra
    ? RASHI_NAKSHATRA_MAP[selectedRashi] || NAKSHATRAS
    : NAKSHATRAS;
  
  const filteredRashis = selectedNakshatra && !selectedRashi
    ? NAKSHATRA_RASHI_MAP[selectedNakshatra] || RASHIS
    : RASHIS;

  // Clear Nakshatra if it's not valid for the selected Rashi
  useEffect(() => {
    const currentNakshatra = form.getValues("nakshatra");
    if (selectedRashi && currentNakshatra) {
      const isValidNakshatra = filteredNakshatras.includes(currentNakshatra as any);
      if (!isValidNakshatra) {
        form.setValue("nakshatra", "");
      }
    }
  }, [selectedRashi, filteredNakshatras, form]);

  // Clear Rashi if it's not valid for the selected Nakshatra
  useEffect(() => {
    const currentRashi = form.getValues("rashi");
    if (selectedNakshatra && currentRashi) {
      const isValidRashi = filteredRashis.includes(currentRashi as any);
      if (!isValidRashi) {
        form.setValue("rashi", "");
      }
    }
  }, [selectedNakshatra, filteredRashis, form]);

  // Pre-populate form with existing profile data
  useEffect(() => {
    console.log("[ProfileRegistration] useEffect triggered", { 
      hasExistingProfile: !!existingProfile, 
      isLoading,
      profileName: existingProfile?.name 
    });
    
    if (existingProfile) {
      console.log("[ProfileRegistration] Setting hasProfile to TRUE");
      setHasProfile(true);
      form.reset({
        name: existingProfile.name || "",
        email: existingProfile.email || "",
        address: existingProfile.address || "",
        city: existingProfile.city || "",
        state: existingProfile.state || "",
        country: existingProfile.country || "India",
        pincode: existingProfile.pincode || "",
        mobileNumber: existingProfile.mobileNumber || "",
        whatsappNumber: existingProfile.whatsappNumber || "",
        rashi: existingProfile.rashi || "",
        nakshatra: existingProfile.nakshatra || "",
        gotra: existingProfile.gotra || "",
        specialNotes: existingProfile.specialNotes || "",
      });
    } else if (!isLoading) {
      console.log("[ProfileRegistration] Setting hasProfile to FALSE");
      setHasProfile(false);
      setIsEditing(true); // Start in editing mode if no profile exists
    }
  }, [existingProfile, isLoading, form]);

  const mutation = useMutation({
    mutationFn: async (data: ProfileRegistrationForm) => {
      const method = hasProfile ? 'PUT' : 'POST';
      const response = await apiRequest(method, '/api/my-profile', data);
      return { response, wasUpdate: hasProfile };
    },
    onSuccess: (data) => {
      const wasUpdate = data.wasUpdate;
      toast({
        title: wasUpdate ? "Profile Updated" : "Profile Created",
        description: wasUpdate 
          ? "Your profile has been updated successfully!" 
          : "Your profile has been created successfully!",
      });
      setIsEditing(false);
      setHasProfile(true);
      queryClient.invalidateQueries({ queryKey: ['/api/my-profile'] });
      
      // Show password creation for new profiles only (not updates)
      if (!wasUpdate) {
        setShowPasswordCreation(true);
      }
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to save profile. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: ProfileRegistrationForm) => {
    await mutation.mutateAsync(data);
  };

  const handleCancel = () => {
    console.log("[ProfileRegistration] Cancel clicked - resetting form");
    // Reset form to original values from existingProfile
    if (existingProfile) {
      console.log("[ProfileRegistration] Resetting to:", existingProfile);
      form.reset({
        name: existingProfile.name || "",
        email: existingProfile.email || "",
        address: existingProfile.address || "",
        city: existingProfile.city || "",
        state: existingProfile.state || "",
        country: existingProfile.country || "India",
        pincode: existingProfile.pincode || "",
        mobileNumber: existingProfile.mobileNumber || "",
        whatsappNumber: existingProfile.whatsappNumber || "",
        rashi: existingProfile.rashi || "",
        nakshatra: existingProfile.nakshatra || "",
        gotra: existingProfile.gotra || "",
        specialNotes: existingProfile.specialNotes || "",
      });
    }
    console.log("[ProfileRegistration] Setting isEditing to false");
    setIsEditing(false);
    console.log("[ProfileRegistration] Cancel complete");
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Show password creation step after new profile creation
  if (showPasswordCreation) {
    return (
      <div className="space-y-6">
        <PasswordCreation 
          onComplete={() => setShowPasswordCreation(false)}
          onSkip={() => setShowPasswordCreation(false)}
        />
      </div>
    );
  }

  // Show change password step when user clicks change password
  if (showChangePassword) {
    return (
      <div className="space-y-6">
        <ChangePassword 
          onClose={() => setShowChangePassword(false)}
        />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {hasProfile ? <UserCheck className="h-5 w-5 text-green-600" /> : <User className="h-5 w-5" />}
            <CardTitle>
              <TranslatedText 
                textKey={hasProfile ? "myProfile" : "createProfile"} 
                defaultText={hasProfile ? "My Profile" : "Create Profile"} 
              />
            </CardTitle>
          </div>
          {hasProfile && !isEditing && (
            <div className="flex items-center gap-2">
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => {
                  if (hasPassword) {
                    setShowChangePassword(true);
                  } else {
                    setShowPasswordCreation(true);
                  }
                }}
                className="flex items-center gap-2 border-orange-300 text-orange-600 hover:bg-orange-50"
                data-testid={hasPassword ? "button-change-password" : "button-create-password"}
              >
                <KeyRound className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {hasPassword ? "Change Password" : "Create Password"}
                </span>
              </Button>
              <Button 
                size="sm" 
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white"
                data-testid="button-edit-profile"
              >
                <Edit className="h-4 w-4" />
                <TranslatedText textKey="edit" defaultText="Edit" />
              </Button>
            </div>
          )}
        </div>
        <CardDescription>
          <TranslatedText 
            textKey={hasProfile ? "updateProfileInfo" : "createNewProfile"} 
            defaultText={hasProfile ? "Update your profile information" : "Create your devotee profile"}
          />
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* View Mode - Single Line Display */}
        {hasProfile && !isEditing && (
          <div className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-200">
            <div className="text-center text-lg font-medium text-gray-800">
              <span className="font-semibold text-orange-600">{form.watch('name')}</span>
              {form.watch('gotra') && (
                <>
                  <span className="mx-2 text-gray-400">•</span>
                  <span className="text-gray-700">{form.watch('gotra')}</span>
                </>
              )}
              {form.watch('rashi') && (
                <>
                  <span className="mx-2 text-gray-400">•</span>
                  <span className="text-gray-700">{form.watch('rashi')}</span>
                </>
              )}
              {form.watch('nakshatra') && (
                <>
                  <span className="mx-2 text-gray-400">•</span>
                  <span className="text-gray-700">{form.watch('nakshatra')}</span>
                </>
              )}
            </div>
          </div>
        )}

        {/* Show form only when editing or creating new profile */}
        {(!hasProfile || isEditing) && (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Personal Information Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-700 border-b pb-2">
                  <TranslatedText textKey="personalInformation" defaultText="Personal Information" />
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="fullName" defaultText="Full Name" /> *
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter full name" 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="email" defaultText="Email" />
                    </FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="Enter email address" 
                        {...field} 
                        disabled={!isEditing}
                      />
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
                    <FormLabel>
                      <TranslatedText textKey="mobileNumber" defaultText="Mobile Number" /> *
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter mobile number" 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="whatsappNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="whatsappNumber" defaultText="WhatsApp Number" />
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter WhatsApp number" 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
                </div>
              </div>

              {/* Address Information Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-700 border-b pb-2">
                  <TranslatedText textKey="addressInformation" defaultText="Address Information" />
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>
                      <TranslatedText textKey="address" defaultText="Address" />
                    </FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Enter complete address" 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="city" defaultText="City" />
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter city" 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="state" defaultText="State" />
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter state" 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="country" defaultText="Country" />
                    </FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pincode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="pincode" defaultText="Pincode" />
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter pincode" 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
                </div>
              </div>

              {/* Spiritual Information Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-700 border-b pb-2">
                  <TranslatedText textKey="spiritualInformation" defaultText="Spiritual Information" />
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              <FormField
                control={form.control}
                name="gotra"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>
                      <TranslatedText textKey="gotra" defaultText="Gotra" /> *
                    </FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            disabled={!isEditing}
                            className={cn(
                              "justify-between font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                            data-testid="select-gotra"
                          >
                            {field.value || "Select or type your Gotra"}
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0" align="start">
                        <Command>
                          <CommandInput 
                            placeholder="Search or type your Gotra..." 
                            onValueChange={(value) => {
                              // Allow typing custom gotra
                              if (value && !(GOTRAS as readonly string[]).includes(value)) {
                                field.onChange(value);
                              }
                            }}
                          />
                          <CommandList>
                            <CommandEmpty>
                              <div className="p-2 text-sm">
                                <p className="text-muted-foreground mb-2">No matching Gotra found.</p>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    const input = document.querySelector('[placeholder="Search or type your Gotra..."]') as HTMLInputElement;
                                    if (input?.value) {
                                      field.onChange(input.value);
                                    }
                                  }}
                                  className="w-full"
                                >
                                  Use custom Gotra
                                </Button>
                              </div>
                            </CommandEmpty>
                            <CommandGroup>
                              {GOTRAS.map((gotra) => (
                                <CommandItem
                                  key={gotra}
                                  value={gotra}
                                  onSelect={() => {
                                    field.onChange(gotra);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      field.value === gotra ? "opacity-100" : "opacity-0"
                                    )}
                                  />
                                  {gotra}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rashi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="rashi" defaultText="Rashi" /> *
                    </FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      value={field.value}
                      disabled={!isEditing}
                    >
                      <FormControl>
                        <SelectTrigger data-testid="select-rashi">
                          <SelectValue placeholder="Select Rashi" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {filteredRashis.map((rashi) => (
                          <SelectItem key={rashi} value={rashi}>
                            {rashi}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nakshatra"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="nakshatra" defaultText="Nakshatra" /> *
                    </FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      value={field.value}
                      disabled={!isEditing}
                    >
                      <FormControl>
                        <SelectTrigger data-testid="select-nakshatra">
                          <SelectValue placeholder="Select Nakshatra" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {filteredNakshatras.map((nakshatra) => (
                          <SelectItem key={nakshatra} value={nakshatra}>
                            {nakshatra}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Special Notes */}
              <FormField
                control={form.control}
                name="specialNotes"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>
                      <TranslatedText textKey="specialNotes" defaultText="Special Notes" />
                    </FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Any special notes or requirements" 
                        {...field} 
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3">
                {hasProfile && (
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleCancel}
                    data-testid="button-cancel"
                  >
                    <TranslatedText textKey="cancel" defaultText="Cancel" />
                  </Button>
                )}
                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white"
                >
                  {mutation.isPending ? (
                    <TranslatedText textKey="saving" defaultText="Saving..." />
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      <TranslatedText 
                        textKey={hasProfile ? "updateProfile" : "createProfile"} 
                        defaultText={hasProfile ? "Update Profile" : "Create Profile"} 
                      />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        )}

        {/* Family Members Section - Show in view mode */}
        {hasProfile && !isEditing && (
          <div className="mt-6">
            <FamilyMembersSection />
          </div>
        )}
      </CardContent>
    </Card>
  );
}