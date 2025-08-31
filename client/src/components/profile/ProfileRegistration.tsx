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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Edit, Save, User, UserCheck } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";

// Profile registration schema
const profileRegistrationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  dateOfBirth: z.string().optional(),
  gender: z.string().min(1, "Please select gender"),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().default("India"),
  pincode: z.string().optional(),
  devoteeGroup: z.string().min(1, "Please select devotee group"),
  mobileNumber: z.string().min(10, "Mobile number must be at least 10 digits"),
  whatsappNumber: z.string().optional(),
  rashi: z.string().min(1, "Please enter rashi"),
  nakshatra: z.string().min(1, "Please enter nakshatra"),
  gotra: z.string().min(1, "Please enter gotra"),
  preferredLanguage: z.string().default("en"),
  specialNotes: z.string().optional(),
});

type ProfileRegistrationForm = z.infer<typeof profileRegistrationSchema>;

const devoteeGroups = [
  "Regular Devotee",
  "Patron",
  "Life Member",
  "Youth Group",
  "Senior Citizen",
  "Student",
  "Volunteer"
];

const rashiOptions = [
  "Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Kataka (Cancer)",
  "Simha (Leo)", "Kanya (Virgo)", "Tula (Libra)", "Vrishchika (Scorpio)",
  "Dhanus (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"
];

const nakshatraOptions = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu",
  "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta",
  "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha",
  "Uttara Ashadha", "Shravana", "Dhanishtha", "Shatabhisha", "Purva Bhadrapada",
  "Uttara Bhadrapada", "Revati"
];

export default function ProfileRegistration() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);

  // Query to check if user already has a profile
  const { data: existingProfile, isLoading } = useQuery({
    queryKey: ['/api/my-profile'],
    retry: false,
  });

  useEffect(() => {
    if (existingProfile) {
      setHasProfile(true);
      // Pre-populate form with existing data
      form.reset({
        name: existingProfile.name || "",
        email: existingProfile.email || "",
        dateOfBirth: existingProfile.dateOfBirth || "",
        gender: existingProfile.gender || "",
        address: existingProfile.address || "",
        city: existingProfile.city || "",
        state: existingProfile.state || "",
        country: existingProfile.country || "India",
        pincode: existingProfile.pincode || "",
        devoteeGroup: existingProfile.devoteeGroup || "",
        mobileNumber: existingProfile.mobileNumber || "",
        whatsappNumber: existingProfile.whatsappNumber || "",
        rashi: existingProfile.rashi || "",
        nakshatra: existingProfile.nakshatra || "",
        gotra: existingProfile.gotra || "",
        preferredLanguage: existingProfile.preferredLanguage || "en",
        specialNotes: existingProfile.specialNotes || "",
      });
    } else if (!isLoading) {
      setHasProfile(false);
      setIsEditing(true); // Start in editing mode if no profile exists
    }
  }, [existingProfile, isLoading]);

  const form = useForm<ProfileRegistrationForm>({
    resolver: zodResolver(profileRegistrationSchema),
    defaultValues: {
      name: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      address: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
      devoteeGroup: "",
      mobileNumber: "",
      whatsappNumber: "",
      rashi: "",
      nakshatra: "",
      gotra: "",
      preferredLanguage: "en",
      specialNotes: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ProfileRegistrationForm) => {
      const endpoint = hasProfile ? `/api/my-profile` : '/api/devotees';
      const method = hasProfile ? 'PUT' : 'POST';
      const response = await apiRequest(endpoint, method, data);
      return response;
    },
    onSuccess: () => {
      toast({
        title: hasProfile ? "Profile Updated" : "Profile Created",
        description: hasProfile 
          ? "Your profile has been updated successfully!" 
          : "Your profile has been created successfully!",
      });
      setIsEditing(false);
      setHasProfile(true);
      queryClient.invalidateQueries({ queryKey: ['/api/my-profile'] });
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
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2"
            >
              <Edit className="h-4 w-4" />
              <TranslatedText textKey="edit" defaultText="Edit" />
            </Button>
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
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                name="dateOfBirth"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="dateOfBirth" defaultText="Date of Birth" />
                    </FormLabel>
                    <FormControl>
                      <Input 
                        type="date" 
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
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="gender" defaultText="Gender" /> *
                    </FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                      disabled={!isEditing}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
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

            {/* Address Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            {/* Spiritual Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="devoteeGroup"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="devoteeGroup" defaultText="Devotee Group" /> *
                    </FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                      disabled={!isEditing}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select devotee group" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {devoteeGroups.map((group) => (
                          <SelectItem key={group} value={group}>
                            {group}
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
                name="rashi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="rashi" defaultText="Rashi" /> *
                    </FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                      disabled={!isEditing}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select rashi" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {rashiOptions.map((rashi) => (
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
                      defaultValue={field.value}
                      disabled={!isEditing}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select nakshatra" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {nakshatraOptions.map((nakshatra) => (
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

              <FormField
                control={form.control}
                name="gotra"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="gotra" defaultText="Gotra" /> *
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter gotra" 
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
                name="preferredLanguage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <TranslatedText textKey="preferredLanguage" defaultText="Preferred Language" />
                    </FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                      disabled={!isEditing}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">Hindi</SelectItem>
                        <SelectItem value="kn">Kannada</SelectItem>
                        <SelectItem value="te">Telugu</SelectItem>
                        <SelectItem value="ta">Tamil</SelectItem>
                        <SelectItem value="sa">Sanskrit</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="specialNotes"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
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

            {/* Action Buttons */}
            {isEditing && (
              <div className="flex justify-end gap-3">
                {hasProfile && (
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsEditing(false)}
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
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}