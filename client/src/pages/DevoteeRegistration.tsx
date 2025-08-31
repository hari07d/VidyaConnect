import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, Plus, Trash2, User, Users } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";

// Family member schema
const familyMemberSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  relation: z.string().min(1, "Please specify relation"),
  rashi: z.string().optional(),
  nakshatra: z.string().optional(),
  gotra: z.string().optional(),
});

// Main devotee registration schema
const devoteeRegistrationSchema = z.object({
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
  familyMembers: z.array(familyMemberSchema).default([]),
});

type DevoteeRegistrationForm = z.infer<typeof devoteeRegistrationSchema>;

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

const relationOptions = [
  "Father", "Mother", "Spouse", "Son", "Daughter", "Brother", "Sister",
  "Grandfather", "Grandmother", "Uncle", "Aunt", "Nephew", "Niece",
  "Son-in-law", "Daughter-in-law", "Other"
];

export default function DevoteeRegistration() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<DevoteeRegistrationForm>({
    resolver: zodResolver(devoteeRegistrationSchema),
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
      familyMembers: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "familyMembers",
  });

  const mutation = useMutation({
    mutationFn: async (data: DevoteeRegistrationForm) => {
      const response = await apiRequest('/api/devotees', 'POST', data);
      return response;
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful",
        description: "Devotee has been registered successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/devotees'] });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Failed to register devotee. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: DevoteeRegistrationForm) => {
    setIsSubmitting(true);
    try {
      await mutation.mutateAsync(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  const addFamilyMember = () => {
    append({
      name: "",
      relation: "",
      rashi: "",
      nakshatra: "",
      gotra: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/admin">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              <TranslatedText textKey="backToAdmin" defaultText="Back to Admin" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full text-white">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                <TranslatedText textKey="devoteeRegistration" defaultText="Devotee Registration" />
              </h1>
              <p className="text-gray-600">
                <TranslatedText textKey="registerNewDevotee" defaultText="Register a new devotee with family members" />
              </p>
            </div>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <TranslatedText textKey="personalInformation" defaultText="Personal Information" />
                </CardTitle>
                <CardDescription>
                  <TranslatedText textKey="basicPersonalDetails" defaultText="Basic personal details of the devotee" />
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        <TranslatedText textKey="fullName" defaultText="Full Name" /> *
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter full name" {...field} />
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
                        <Input type="email" placeholder="Enter email address" {...field} />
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
                        <Input type="date" {...field} />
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                        <Input placeholder="Enter mobile number" {...field} />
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
                        <Input placeholder="Enter WhatsApp number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Address Information */}
            <Card>
              <CardHeader>
                <CardTitle>
                  <TranslatedText textKey="addressInformation" defaultText="Address Information" />
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>
                        <TranslatedText textKey="address" defaultText="Address" />
                      </FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter complete address" {...field} />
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
                        <Input placeholder="Enter city" {...field} />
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
                        <Input placeholder="Enter state" {...field} />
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
                        <Input {...field} />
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
                        <Input placeholder="Enter pincode" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Spiritual Information */}
            <Card>
              <CardHeader>
                <CardTitle>
                  <TranslatedText textKey="spiritualInformation" defaultText="Spiritual Information" />
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="devoteeGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        <TranslatedText textKey="devoteeGroup" defaultText="Devotee Group" /> *
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                        <Input placeholder="Enter gotra" {...field} />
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                        <Textarea placeholder="Any special notes or requirements" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Family Members */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <TranslatedText textKey="familyMembers" defaultText="Family Members" />
                </CardTitle>
                <CardDescription>
                  <TranslatedText textKey="addFamilyMembersOptional" defaultText="Add family members (optional)" />
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {fields.map((field, index) => (
                    <Card key={field.id} className="bg-gray-50">
                      <CardContent className="pt-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <FormField
                            control={form.control}
                            name={`familyMembers.${index}.name`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>
                                  <TranslatedText textKey="name" defaultText="Name" /> *
                                </FormLabel>
                                <FormControl>
                                  <Input placeholder="Enter name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name={`familyMembers.${index}.relation`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>
                                  <TranslatedText textKey="relation" defaultText="Relation" /> *
                                </FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select relation" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {relationOptions.map((relation) => (
                                      <SelectItem key={relation} value={relation}>
                                        {relation}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div className="flex items-end">
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              onClick={() => remove(index)}
                              className="w-full"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Remove
                            </Button>
                          </div>

                          <FormField
                            control={form.control}
                            name={`familyMembers.${index}.rashi`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>
                                  <TranslatedText textKey="rashi" defaultText="Rashi" />
                                </FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                            name={`familyMembers.${index}.nakshatra`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>
                                  <TranslatedText textKey="nakshatra" defaultText="Nakshatra" />
                                </FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                            name={`familyMembers.${index}.gotra`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>
                                  <TranslatedText textKey="gotra" defaultText="Gotra" />
                                </FormLabel>
                                <FormControl>
                                  <Input placeholder="Enter gotra" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    onClick={addFamilyMember}
                    className="w-full"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    <TranslatedText textKey="addFamilyMember" defaultText="Add Family Member" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isSubmitting || mutation.isPending}
                className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8 py-2"
              >
                {isSubmitting || mutation.isPending ? (
                  <TranslatedText textKey="registering" defaultText="Registering..." />
                ) : (
                  <TranslatedText textKey="registerDevotee" defaultText="Register Devotee" />
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}