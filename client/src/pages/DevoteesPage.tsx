import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { insertDevoteeSchema } from "@shared/schema";
import type { z } from "zod";
import type { Devotee } from "@shared/schema";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { 
  UserPlus, 
  Phone, 
  Mail, 
  MapPin, 
  Users, 
  Calendar, 
  Plus, 
  Trash2, 
  UserCheck, 
  Edit,
  Search,
  Filter
} from "lucide-react";
import DevoteeProfile from "@/components/DevoteeProfile";

type DevoteeFormData = z.infer<typeof insertDevoteeSchema>;

interface FamilyMember {
  name: string;
  relation: string;
  rashi?: string;
  nakshatra?: string;
  gotra?: string;
}

export default function DevoteesPage() {
  const [showRegistrationForm, setShowRegistrationForm] = useState(true);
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
  const [selectedDevotee, setSelectedDevotee] = useState<Devotee | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  // Fetch all devotees
  const { data: devotees = [], isLoading: devoteesLoading } = useQuery<Devotee[]>({
    queryKey: ["/api/devotees"],
  });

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

  // Create devotee mutation
  const createMutation = useMutation({
    mutationFn: async (data: DevoteeFormData) => {
      const finalData = {
        ...data,
        familyMembers: familyMembers
      };
      return apiRequest("POST", "/api/devotees", finalData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/devotees"] });
      toast({
        title: "Registration Successful",
        description: "Devotee has been registered successfully!",
      });
      form.reset();
      setFamilyMembers([]);
      setShowRegistrationForm(false);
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

  // Delete devotee mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/devotees/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/devotees"] });
      toast({
        title: "Success",
        description: "Devotee deleted successfully",
      });
    },
  });

  const onSubmit = async (data: DevoteeFormData) => {
    setIsSubmitting(true);
    createMutation.mutate(data);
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
        title: "Missing Information",
        description: "Please fill in name and relation for the family member.",
        variant: "destructive",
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
    "Patron Member",
    "Youth Group",
    "Senior Citizen",
    "Student",
    "Family Group",
    "Corporate Member"
  ];

  const rashis = [
    "Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya",
    "Tula", "Vrischika", "Dhanu", "Makara", "Kumbha", "Meena"
  ];

  const nakshatras = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
    "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
    "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
    "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
  ];

  // Filter devotees based on search term
  const filteredDevotees = devotees.filter(devotee =>
    devotee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    devotee.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    devotee.mobileNumber?.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <Users className="h-8 w-8 text-orange-600" />
            Devotee Management
          </h1>
          <p className="text-gray-600">View all devotees and register new members</p>
        </div>

        {/* Registration Form Toggle Button */}
        <div className="flex justify-end mb-6">
          <Button
            onClick={() => setShowRegistrationForm(!showRegistrationForm)}
            className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white"
          >
            <UserPlus className="h-4 w-4 mr-2" />
            {showRegistrationForm ? 'Hide Registration Form' : 'Register New Devotee'}
          </Button>
        </div>

        {/* Registration Form Card - Shows when toggle is activated */}
        {showRegistrationForm && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="h-6 w-6 text-orange-600" />
                Register New Devotee
              </CardTitle>
              <CardDescription>
                Fill in the details below to register a new devotee in the temple database.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Personal Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <UserPlus className="h-5 w-5" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                        name="dateOfBirth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date of Birth</FormLabel>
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

                  {/* Contact Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Phone className="h-5 w-5" />
                      Contact Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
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
                            <FormLabel>Mobile Number *</FormLabel>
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
                            <FormDescription>
                              If different from mobile number
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Address Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Address Information
                    </h3>
                    <div className="grid grid-cols-1 gap-6">
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Address</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Enter complete address"
                                className="min-h-[80px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
                  </div>

                  <Separator />

                  {/* Spiritual Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Spiritual Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <FormField
                        control={form.control}
                        name="rashi"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Rashi (Zodiac Sign)</FormLabel>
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
                            <FormLabel>Nakshatra (Birth Star)</FormLabel>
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
                            <FormLabel>Gotra</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select gotra" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {gotras.map((gotra) => (
                                  <SelectItem key={gotra} value={gotra}>
                                    {gotra}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Registration Submit Button */}
                  <div className="flex justify-center">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full max-w-md bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white py-3 text-lg font-semibold"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Registering Devotee...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <UserPlus className="h-5 w-5" />
                          Register Devotee
                        </div>
                      )}
                    </Button>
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
                        <div className="space-y-2">
                          {familyMembers.map((member, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
                            >
                              <div className="flex-1">
                                <div className="font-medium text-green-900">{member.name}</div>
                                <div className="text-sm text-green-700">
                                  {member.relation}
                                  {member.rashi && ` • ${member.rashi}`}
                                  {member.nakshatra && ` • ${member.nakshatra}`}
                                  {member.gotra && ` • ${member.gotra}`}
                                </div>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFamilyMember(index)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Name *
                            </label>
                            <Input
                              value={currentFamilyMember.name}
                              onChange={(e) => setCurrentFamilyMember({
                                ...currentFamilyMember,
                                name: e.target.value
                              })}
                              placeholder="Enter family member name"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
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

                          <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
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

                  {/* Additional Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Additional Information
                    </h3>
                    <div className="grid grid-cols-1 gap-6">
                      <FormField
                        control={form.control}
                        name="preferredLanguage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred Language</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select preferred language" />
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
                          <FormItem>
                            <FormLabel>Special Notes</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Any special requirements or notes"
                                className="min-h-[80px]"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              Optional notes about dietary restrictions, accessibility needs, etc.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowRegistrationForm(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Registering...
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-4 w-4 mr-2" />
                          Register Devotee
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* Devotees List Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6 text-orange-600" />
              All Devotees ({filteredDevotees.length})
            </CardTitle>
            <CardDescription>
              Click on any devotee to view their profile and seva & donation history
            </CardDescription>
            
            {/* Search Bar */}
            <div className="flex items-center gap-4 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search devotees by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            {devoteesLoading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
                <span className="ml-3 text-gray-600">Loading devotees...</span>
              </div>
            ) : filteredDevotees.length === 0 ? (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchTerm ? 'No devotees found' : 'No devotees registered yet'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm ? 'Try adjusting your search terms' : 'Start by registering the first devotee'}
                </p>
                {!searchTerm && (
                  <Button
                    onClick={() => setShowRegistrationForm(true)}
                    className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Register First Devotee
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDevotees.map((devotee) => (
                  <Card 
                    key={devotee.id} 
                    className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 border-l-4 border-l-orange-500"
                    onClick={() => setSelectedDevotee(devotee)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-900 mb-1">
                            {devotee.name}
                          </h3>
                          <div className="space-y-1 text-sm text-gray-600">
                            {devotee.email && (
                              <div className="flex items-center gap-2">
                                <Mail className="h-3 w-3" />
                                <span className="truncate">{devotee.email}</span>
                              </div>
                            )}
                            {devotee.mobileNumber && (
                              <div className="flex items-center gap-2">
                                <Phone className="h-3 w-3" />
                                <span>{devotee.mobileNumber}</span>
                              </div>
                            )}
                            {devotee.city && (
                              <div className="flex items-center gap-2">
                                <MapPin className="h-3 w-3" />
                                <span>{devotee.city}</span>
                              </div>
                            )}
                          </div>
                          <div className="mt-3 flex items-center gap-2">
                            <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                              {devotee.devoteeGroup || 'General'}
                            </span>
                            {devotee.preferredLanguage && (
                              <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">
                                {devotee.preferredLanguage.toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>
                        <UserCheck className="h-5 w-5 text-green-600 ml-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Individual Devotee Profile Modal/Dialog */}
        {selectedDevotee && (
          <DevoteeProfile 
            devotee={selectedDevotee} 
            onClose={() => setSelectedDevotee(null)}
          />
        )}
      </div>
    </div>
  );
}