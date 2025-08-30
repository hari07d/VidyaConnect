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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type DevoteeFormData = z.infer<typeof insertDevoteeSchema>;

interface FamilyMember {
  name: string;
  relation: string;
  rashi?: string;
  nakshatra?: string;
  gotra?: string;
}

export default function DevoteesPage() {
  const [activeTab, setActiveTab] = useState("list");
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
  const [isAddOpen, setIsAddOpen] = useState(false);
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
      setActiveTab("list");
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

  // Update devotee mutation
  const updateMutation = useMutation({
    mutationFn: async (values: z.infer<typeof insertDevoteeSchema>) => {
      return apiRequest("PUT", `/api/devotees/${selectedDevotee?.id}`, values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/devotees"] });
      setSelectedDevotee(null);
      toast({
        title: "Success",
        description: "Devotee updated successfully",
      });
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
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <Users className="h-8 w-8 text-orange-600" />
            Devotee Management
          </h1>
          <p className="text-gray-600">Register new devotees and manage existing devotee records</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="list" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Devotee List
            </TabsTrigger>
            <TabsTrigger value="register" className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Register New
            </TabsTrigger>
          </TabsList>

          {/* Devotee List Tab */}
          <TabsContent value="list" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>All Devotees</CardTitle>
                    <CardDescription>Manage and view all registered devotees</CardDescription>
                  </div>
                  <Button
                    onClick={() => setActiveTab("register")}
                    className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add New Devotee
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Search Bar */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search devotees by name, email, or phone..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline" className="shrink-0">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>

                {/* Devotees Table */}
                {devoteesLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
                    <p className="mt-2 text-gray-600">Loading devotees...</p>
                  </div>
                ) : (
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Group</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredDevotees.map((devotee) => (
                          <TableRow key={devotee.id}>
                            <TableCell>
                              <div>
                                <div className="font-medium">{devotee.name}</div>
                                {devotee.rashi && (
                                  <div className="text-sm text-gray-500">
                                    {devotee.rashi} - {devotee.nakshatra}
                                  </div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                {devotee.email && (
                                  <div className="flex items-center gap-1 text-sm">
                                    <Mail className="h-3 w-3" />
                                    {devotee.email}
                                  </div>
                                )}
                                {devotee.mobileNumber && (
                                  <div className="flex items-center gap-1 text-sm">
                                    <Phone className="h-3 w-3" />
                                    {devotee.mobileNumber}
                                  </div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">
                                {devotee.devoteeGroup}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1 text-sm">
                                <MapPin className="h-3 w-3" />
                                {devotee.city}, {devotee.state}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setSelectedDevotee(devotee)}
                                >
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Devotee</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to delete {devotee.name}? This action cannot be undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => deleteMutation.mutate(devotee.id)}
                                        className="bg-red-600 hover:bg-red-700"
                                      >
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Registration Tab */}
          <TabsContent value="register" className="space-y-6">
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
                        onClick={() => setActiveTab("list")}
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
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}