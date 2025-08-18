import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { insertDevoteeSchema } from "@shared/schema";
import type { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { UserPlus, Phone, Mail, MapPin, Users, Calendar, Plus, Trash2, UserCheck } from "lucide-react";

type DevoteeFormData = z.infer<typeof insertDevoteeSchema>;

interface FamilyMember {
  name: string;
  relation: string;
  rashi?: string;
  nakshatra?: string;
  gotra?: string;
}

export default function DevoteeRegistrationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [showFamilyForm, setShowFamilyForm] = useState(false);
  const [currentFamilyMember, setCurrentFamilyMember] = useState<FamilyMember>({
    name: "",
    relation: "",
    rashi: "",
    nakshatra: "",
    gotra: ""
  });
  const { toast } = useToast();

  const form = useForm<DevoteeFormData>({
    resolver: zodResolver(insertDevoteeSchema),
    defaultValues: {
      name: "",
      email: "",
      mobileNumber: "",
      whatsappNumber: "",
      devoteeGroup: "",
      address: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
      rashi: "",
      nakshatra: "",
      gotra: "",
      preferredLanguage: "en",
      specialNotes: "",
      familyMembers: [],
      dateOfBirth: "",
      gender: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: DevoteeFormData) => {
      return apiRequest("POST", "/api/devotees", data);
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful",
        description: "Devotee has been registered successfully!",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: error.message || "Failed to register devotee. Please try again.",
      });
    },
    onSettled: () => {
      setIsSubmitting(false);
    },
  });

  const onSubmit = async (data: DevoteeFormData) => {
    setIsSubmitting(true);
    // Include family members in the form data
    const finalData = {
      ...data,
      familyMembers: familyMembers
    };
    createMutation.mutate(finalData);
  };

  const addFamilyMember = () => {
    if (currentFamilyMember.name && currentFamilyMember.relation) {
      setFamilyMembers([...familyMembers, currentFamilyMember]);
      setCurrentFamilyMember({
        name: "",
        relation: "",
        rashi: "",
        nakshatra: "",
        gotra: ""
      });
      setShowFamilyForm(false);
      toast({
        title: "Family Member Added",
        description: "Family member has been added successfully!",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please fill in name and relation for the family member.",
      });
    }
  };

  const removeFamilyMember = (index: number) => {
    setFamilyMembers(familyMembers.filter((_, i) => i !== index));
    toast({
      title: "Family Member Removed",
      description: "Family member has been removed successfully!",
    });
  };

  const relationOptions = [
    "Spouse", "Father", "Mother", "Son", "Daughter", "Brother", "Sister",
    "Grandfather", "Grandmother", "Uncle", "Aunt", "Nephew", "Niece",
    "Father-in-law", "Mother-in-law", "Son-in-law", "Daughter-in-law",
    "Brother-in-law", "Sister-in-law", "Other"
  ];

  const gotras = [
    "Angirasa", "Atri", "Bharadwaja", "Bhrigu", "Jamadagni", "Kashyapa", "Vashishta",
    "Agastya", "Gautama", "Vishwamitra", "Parashar", "Kaushika", "Kaundinya", "Sandilya",
    "Mudgala", "Harita", "Dhananjaya", "Shaunaka", "Upamanyu", "Vatsa", "Kanva",
    "Garga", "Maitreya", "Katyayana", "Daksha", "Pulastya", "Pulaha", "Kratu"
  ];

  const devoteeGroups = [
    "Regular Devotee",
    "Life Member", 
    "Patron",
    "Volunteer",
    "Student",
    "Senior Citizen",
    "Family"
  ];

  const rashis = [
    "Mesha",
    "Vrishabha", 
    "Mithuna",
    "Karka",
    "Simha",
    "Kanya",
    "Tula",
    "Vrishchika",
    "Dhanu",
    "Makara",
    "Kumbha",
    "Meena"
  ];

  const nakshatras = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
    "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
    "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishtha", "Shatabhisha",
    "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-4">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-xl border-orange-200">
          <CardHeader className="text-center bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-t-lg">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-3 rounded-full">
                <UserPlus className="h-8 w-8" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">Devotee Registration</CardTitle>
            <CardDescription className="text-orange-100">
              Join our spiritual community by registering as a devotee
            </CardDescription>
          </CardHeader>

          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <UserPlus className="h-5 w-5" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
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
                          <FormLabel className="flex items-center gap-1">
                            <Mail className="h-4 w-4" />
                            Email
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
                      name="mobileNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            Mobile Number *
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
                          <FormLabel>WhatsApp Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter WhatsApp number" {...field} />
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
                          <FormLabel className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Date of Birth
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
                          <FormLabel>Gender</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                {/* Address Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Address Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Address</FormLabel>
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
                          <FormLabel>City</FormLabel>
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
                          <FormLabel>State</FormLabel>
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
                          <FormLabel>Country</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter country" {...field} />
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
                          <FormLabel>PIN Code</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter PIN code" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                {/* Spiritual Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Spiritual & Community Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="devoteeGroup"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Devotee Group *</FormLabel>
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
                      name="preferredLanguage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Language</FormLabel>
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
                      name="rashi"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rashi *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select rashi" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {rashis.map((rashi) => (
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
                          <FormLabel>Nakshatra *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select nakshatra" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {nakshatras.map((nakshatra) => (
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
                          <FormLabel>Gotra *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter gotra" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                {/* Family Members Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <UserCheck className="h-5 w-5" />
                      Family Members
                    </h3>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowFamilyForm(!showFamilyForm)}
                      className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white border-none"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      {showFamilyForm ? 'Hide Form' : 'Add Family Member'}
                    </Button>
                  </div>
                  
                  {/* Current Family Members List */}
                  {familyMembers.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-3">Added Family Members</h4>
                      <div className="space-y-3">
                        {familyMembers.map((member, index) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-lg">
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                              <div>
                                <span className="font-medium text-gray-700">Name:</span> {member.name}
                              </div>
                              <div>
                                <span className="font-medium text-gray-700">Relation:</span> {member.relation}
                              </div>
                              {member.rashi && (
                                <div>
                                  <span className="font-medium text-gray-700">Rashi:</span> {member.rashi}
                                </div>
                              )}
                              {member.nakshatra && (
                                <div>
                                  <span className="font-medium text-gray-700">Nakshatra:</span> {member.nakshatra}
                                </div>
                              )}
                              {member.gotra && (
                                <div>
                                  <span className="font-medium text-gray-700">Gotra:</span> {member.gotra}
                                </div>
                              )}
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeFamilyMember(index)}
                              className="ml-4 text-red-600 border-red-300 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add New Family Member Form */}
                  {showFamilyForm && (
                  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <h4 className="text-sm font-medium text-gray-700 mb-4">Add New Family Member</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Name *
                        </label>
                        <Input
                          placeholder="Enter family member name"
                          value={currentFamilyMember.name}
                          onChange={(e) => setCurrentFamilyMember({
                            ...currentFamilyMember,
                            name: e.target.value
                          })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Relation *
                        </label>
                        <Select
                          value={currentFamilyMember.relation}
                          onValueChange={(value) => setCurrentFamilyMember({
                            ...currentFamilyMember,
                            relation: value
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select relation" />
                          </SelectTrigger>
                          <SelectContent>
                            {relationOptions.map((relation) => (
                              <SelectItem key={relation} value={relation}>
                                {relation}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Rashi
                        </label>
                        <Select
                          value={currentFamilyMember.rashi}
                          onValueChange={(value) => setCurrentFamilyMember({
                            ...currentFamilyMember,
                            rashi: value
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select rashi" />
                          </SelectTrigger>
                          <SelectContent>
                            {rashis.map((rashi) => (
                              <SelectItem key={rashi} value={rashi}>
                                {rashi}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Nakshatra
                        </label>
                        <Select
                          value={currentFamilyMember.nakshatra}
                          onValueChange={(value) => setCurrentFamilyMember({
                            ...currentFamilyMember,
                            nakshatra: value
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select nakshatra" />
                          </SelectTrigger>
                          <SelectContent>
                            {nakshatras.map((nakshatra) => (
                              <SelectItem key={nakshatra} value={nakshatra}>
                                {nakshatra}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Gotra
                        </label>
                        <Select
                          value={currentFamilyMember.gotra}
                          onValueChange={(value) => setCurrentFamilyMember({
                            ...currentFamilyMember,
                            gotra: value
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gotra" />
                          </SelectTrigger>
                          <SelectContent>
                            {gotras.map((gotra) => (
                              <SelectItem key={gotra} value={gotra}>
                                {gotra}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        onClick={addFamilyMember}
                        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Family Member
                      </Button>
                    </div>
                  </div>
                  )}
                </div>

                <Separator />

                {/* Additional Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Additional Information
                  </h3>
                  <FormField
                    control={form.control}
                    name="specialNotes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Special Notes</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Any special notes or requirements..." 
                            className="min-h-[100px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          Please mention any specific requirements, health conditions, or other information you'd like us to know.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Submit Button */}
                <div className="flex justify-center pt-6">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg"
                  >
                    {isSubmitting ? "Registering..." : "Register as Devotee"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}