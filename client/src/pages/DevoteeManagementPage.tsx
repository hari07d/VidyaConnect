import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue
} from "@/components/ui/select";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, User, Edit, Heart, Target, Sparkles, Plus, UserPlus, Settings, Activity, Clock } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { InsertDevotee } from "@shared/schema";
import { useLanguage, useTranslation } from "@/hooks/use-language";
import TranslatedText from "@/components/TranslatedText";
import { cn } from "@/lib/utils";
import { OmSpinner } from "@/components/ui/spiritual-spinner";
import { apiRequest } from "@/lib/queryClient";

// Form validation schema with extended fields
const devoteeSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  dateOfBirth: z.date().optional(),
  gender: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().default("India"),
  pincode: z.string().optional(),
  devoteeGroup: z.string().min(1, "Devotee group is required"),
  mobileNumber: z.string().min(1, "Mobile number is required"),
  whatsappNumber: z.string().optional(),
  rashi: z.string().min(1, "Rashi is required"),
  nakshatra: z.string().min(1, "Nakshatra is required"),
  gotra: z.string().min(1, "Gotra is required"),
  preferredLanguage: z.string().default("en"),
  familyMembers: z.array(z.object({
    name: z.string(),
    relation: z.string(),
    rashi: z.string().optional(),
    nakshatra: z.string().optional()
  })).default([]),
  specialNotes: z.string().optional()
});

type DevoteeFormValues = z.infer<typeof devoteeSchema>;

// Dashboard interface types
interface SpiritualActivity {
  id: number;
  title: string;
  description: string;
  completionPercentage: number;
  lastUpdated: string;
  nextMilestone: string;
}

interface UpcomingEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  venue: string;
  attending: boolean;
}

interface SevaBooking {
  id: number;
  sevaName: string;
  sevaDate: string;
  sevaTime: string;
  status: string;
  paymentStatus: string;
}

interface JourneyMilestone {
  id: number;
  title: string;
  description: string;
  achievedDate: string;
  rewardPoints: number;
}

// Sample data for demonstration
const sampleActivities: SpiritualActivity[] = [
  {
    id: 1,
    title: "Daily Bhagavad Gita Reading",
    description: "Reading one shloka daily with commentary",
    completionPercentage: 78,
    lastUpdated: "2025-04-25",
    nextMilestone: "Complete Chapter 9"
  },
  {
    id: 2,
    title: "Mantra Meditation",
    description: "Daily japa meditation practice",
    completionPercentage: 65,
    lastUpdated: "2025-04-26",
    nextMilestone: "Reach 108 rounds"
  },
  {
    id: 3,
    title: "Temple Visits",
    description: "Regular visits to temple for darshan",
    completionPercentage: 42,
    lastUpdated: "2025-04-24",
    nextMilestone: "Complete 12 consecutive weeks"
  }
];

const sampleMilestones: JourneyMilestone[] = [
  {
    id: 1,
    title: "First Temple Visit",
    description: "Completed your first temple visit and darshan",
    achievedDate: "2025-01-15",
    rewardPoints: 100
  },
  {
    id: 2,
    title: "Weekly Regular",
    description: "Maintained weekly temple visits for one month",
    achievedDate: "2025-02-15",
    rewardPoints: 250
  },
  {
    id: 3,
    title: "Gita Student",
    description: "Started daily Bhagavad Gita reading practice",
    achievedDate: "2025-03-01",
    rewardPoints: 300
  }
];

export default function DevoteeManagementPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [familyMembers, setFamilyMembers] = useState<{name: string, relation: string, rashi?: string, nakshatra?: string}[]>([]);
  const [familyMemberName, setFamilyMemberName] = useState("");
  const [familyMemberRelation, setFamilyMemberRelation] = useState("");
  const [familyMemberRashi, setFamilyMemberRashi] = useState<string>("");
  const [familyMemberNakshatra, setFamilyMemberNakshatra] = useState<string>("");
  const [selectedDevoteeId, setSelectedDevoteeId] = useState<number | null>(null);
  const [dashboardDate, setDashboardDate] = useState<Date | undefined>(new Date());
  
  const { toast } = useToast();
  const { currentLanguage } = useLanguage();
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  // Fetch devotees list
  const { data: devotees, isLoading: devoteesLoading } = useQuery({
    queryKey: ["/api/devotees"],
    retry: false,
  });

  // Fetch selected devotee data
  const { data: selectedDevotee, isLoading: devoteeLoading } = useQuery({
    queryKey: ["/api/devotees", selectedDevoteeId],
    queryFn: async () => {
      if (!selectedDevoteeId) return null;
      const response = await apiRequest('GET', `/api/devotees/${selectedDevoteeId}`);
      return response.json();
    },
    enabled: !!selectedDevoteeId,
  });

  const form = useForm<DevoteeFormValues>({
    resolver: zodResolver(devoteeSchema),
    defaultValues: {
      name: "",
      email: "",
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
      preferredLanguage: currentLanguage,
      familyMembers: [],
      specialNotes: ""
    },
  });

  // Populate form when editing existing devotee
  useEffect(() => {
    if (selectedDevotee) {
      form.reset({
        name: selectedDevotee.name || "",
        email: selectedDevotee.email || "",
        gender: selectedDevotee.gender || "",
        address: selectedDevotee.address || "",
        city: selectedDevotee.city || "",
        state: selectedDevotee.state || "",
        country: selectedDevotee.country || "India",
        pincode: selectedDevotee.pincode || "",
        devoteeGroup: selectedDevotee.devoteeGroup || "",
        mobileNumber: selectedDevotee.mobileNumber || "",
        whatsappNumber: selectedDevotee.whatsappNumber || "",
        rashi: selectedDevotee.rashi || "",
        nakshatra: selectedDevotee.nakshatra || "",
        gotra: selectedDevotee.gotra || "",
        preferredLanguage: selectedDevotee.preferredLanguage || currentLanguage,
        familyMembers: selectedDevotee.familyMembers || [],
        specialNotes: selectedDevotee.specialNotes || "",
        dateOfBirth: selectedDevotee.dateOfBirth ? new Date(selectedDevotee.dateOfBirth) : undefined
      });
      setFamilyMembers(selectedDevotee.familyMembers || []);
    }
  }, [selectedDevotee, form, currentLanguage]);

  // Create/Update devotee mutation
  const createDevoteeMutation = useMutation({
    mutationFn: async (values: DevoteeFormValues) => {
      const url = selectedDevoteeId ? `/api/devotees/${selectedDevoteeId}` : "/api/devotees";
      const method = selectedDevoteeId ? "PUT" : "POST";
      const response = await apiRequest(method, url, values);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: selectedDevoteeId ? "Profile Updated" : "Registration Successful",
        description: selectedDevoteeId 
          ? "Devotee profile has been updated successfully."
          : "Welcome to our spiritual community! Your registration is complete.",
      });
      setSubmitSuccess(true);
      queryClient.invalidateQueries({ queryKey: ["/api/devotees"] });
      if (!selectedDevoteeId) {
        form.reset();
        setFamilyMembers([]);
      }
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to save devotee information",
        variant: "destructive",
      });
    },
  });

  const addFamilyMember = () => {
    if (familyMemberName && familyMemberRelation) {
      const newMember = {
        name: familyMemberName,
        relation: familyMemberRelation,
        rashi: familyMemberRashi || undefined,
        nakshatra: familyMemberNakshatra || undefined
      };
      
      setFamilyMembers([...familyMembers, newMember]);
      
      // Update the form value
      const currentFamilyMembers = form.getValues("familyMembers") || [];
      form.setValue("familyMembers", [...currentFamilyMembers, newMember]);
      
      // Reset the input fields
      setFamilyMemberName("");
      setFamilyMemberRelation("");
      setFamilyMemberRashi("");
      setFamilyMemberNakshatra("");
    }
  };

  const removeFamilyMember = (index: number) => {
    const updatedMembers = familyMembers.filter((_, i) => i !== index);
    setFamilyMembers(updatedMembers);
    form.setValue("familyMembers", updatedMembers);
  };

  async function onSubmit(values: DevoteeFormValues) {
    try {
      setIsSubmitting(true);
      values.familyMembers = familyMembers;
      await createDevoteeMutation.mutateAsync(values);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  const totalPoints = sampleMilestones.reduce((sum, milestone) => sum + milestone.rewardPoints, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold">ॐ</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold">
                  <TranslatedText textKey="devoteeManagement" defaultText="Devotee Management" />
                </h1>
                <p className="opacity-90">
                  <TranslatedText textKey="manageDevoteeProfiles" defaultText="Manage devotee profiles and spiritual journey" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              <TranslatedText textKey="dashboard" defaultText="Dashboard" />
            </TabsTrigger>
            <TabsTrigger value="register" className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              <TranslatedText textKey="register" defaultText="Register" />
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <TranslatedText textKey="profile" defaultText="Profile" />
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid gap-6">
              {/* Welcome Section */}
              <Card className="bg-gradient-to-r from-orange-100 to-amber-100">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <Avatar className="h-24 w-24 border-4 border-primary/20">
                      <AvatarImage src="/devotee-profile.jpg" alt="Devotee" />
                      <AvatarFallback className="text-4xl bg-orange-200">
                        {selectedDevotee?.name?.[0] || 'D'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-grow text-center md:text-left">
                      <h2 className="text-3xl font-bold">
                        <TranslatedText textKey="welcome" defaultText="Welcome" />, {selectedDevotee?.name || 'Devotee'}
                      </h2>
                      <p className="text-muted-foreground mt-1">
                        <TranslatedText textKey="spiritualJourneyDashboard" defaultText="Your spiritual journey dashboard" />
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2 justify-center md:justify-start">
                        <Badge variant="secondary" className="px-3 py-1">
                          <Sparkles className="mr-1 h-3 w-3" />
                          <span>{totalPoints} Points</span>
                        </Badge>
                        <Badge variant="outline" className="px-3 py-1">
                          <Target className="mr-1 h-3 w-3" />
                          <span>Level 3</span>
                        </Badge>
                        <Badge variant="outline" className="px-3 py-1">
                          <Heart className="mr-1 h-3 w-3" />
                          <span>Bhakti Path</span>
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Spiritual Activities Progress */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      <TranslatedText textKey="spiritualActivities" defaultText="Spiritual Activities" />
                    </CardTitle>
                    <CardDescription>
                      <TranslatedText textKey="trackYourProgress" defaultText="Track your spiritual progress and milestones" />
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {sampleActivities.map((activity) => (
                      <div key={activity.id} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <h4 className="font-medium">{activity.title}</h4>
                          <span className="text-sm font-medium">{activity.completionPercentage}%</span>
                        </div>
                        <Progress value={activity.completionPercentage} className="h-2" />
                        <p className="text-xs text-muted-foreground">{activity.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5" />
                      <TranslatedText textKey="achievements" defaultText="Achievements" />
                    </CardTitle>
                    <CardDescription>
                      <TranslatedText textKey="yourJourneyMilestones" defaultText="Your spiritual journey milestones" />
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {sampleMilestones.map((milestone) => (
                      <div key={milestone.id} className="flex items-center gap-3 p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                          <Sparkles className="h-5 w-5 text-orange-600" />
                        </div>
                        <div className="flex-grow">
                          <h4 className="font-medium">{milestone.title}</h4>
                          <p className="text-sm text-muted-foreground">{milestone.description}</p>
                        </div>
                        <Badge variant="secondary">
                          {milestone.rewardPoints} pts
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Registration Tab */}
          <TabsContent value="register" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5" />
                  <TranslatedText textKey="newDevoteeRegistration" defaultText="New Devotee Registration" />
                </CardTitle>
                <CardDescription>
                  <TranslatedText textKey="joinOurSpiritualCommunity" defaultText="Join our spiritual community and begin your journey" />
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitSuccess && !selectedDevoteeId ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      <TranslatedText textKey="registrationComplete" defaultText="Registration Complete!" />
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      <TranslatedText textKey="welcomeToOurCommunity" defaultText="Welcome to our spiritual community. Your journey begins now." />
                    </p>
                    <Button onClick={() => {
                      setSubmitSuccess(false);
                      setActiveTab("dashboard");
                    }}>
                      <TranslatedText textKey="viewDashboard" defaultText="View Dashboard" />
                    </Button>
                  </div>
                ) : (
                  <DevoteeRegistrationForm
                    form={form}
                    onSubmit={onSubmit}
                    isSubmitting={isSubmitting}
                    familyMembers={familyMembers}
                    familyMemberName={familyMemberName}
                    setFamilyMemberName={setFamilyMemberName}
                    familyMemberRelation={familyMemberRelation}
                    setFamilyMemberRelation={setFamilyMemberRelation}
                    familyMemberRashi={familyMemberRashi}
                    setFamilyMemberRashi={setFamilyMemberRashi}
                    familyMemberNakshatra={familyMemberNakshatra}
                    setFamilyMemberNakshatra={setFamilyMemberNakshatra}
                    addFamilyMember={addFamilyMember}
                    removeFamilyMember={removeFamilyMember}
                    isEditing={false}
                  />
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <TranslatedText textKey="editProfile" defaultText="Edit Profile" />
                </CardTitle>
                <CardDescription>
                  <TranslatedText textKey="updateYourInformation" defaultText="Update your personal information and preferences" />
                </CardDescription>
              </CardHeader>
              <CardContent>
                {devoteesLoading ? (
                  <div className="flex justify-center py-8">
                    <OmSpinner size="lg" />
                  </div>
                ) : devotees && Array.isArray(devotees) && devotees.length > 0 ? (
                  <div className="space-y-6">
                    {/* Devotee Selection */}
                    <div>
                      <h3 className="text-lg font-medium mb-4">
                        <TranslatedText textKey="selectDevoteeToEdit" defaultText="Select Devotee to Edit" />
                      </h3>
                      <div className="grid gap-4 mb-6">
                        {devotees.map((devotee: any) => (
                          <Card key={devotee.id} className={cn(
                            "cursor-pointer transition-all hover:shadow-md",
                            selectedDevoteeId === devotee.id ? "ring-2 ring-primary bg-primary/5" : ""
                          )} onClick={() => {
                            setSelectedDevoteeId(devotee.id);
                          }}>
                            <CardContent className="p-4">
                              <div className="flex items-center gap-4">
                                <Avatar>
                                  <AvatarFallback>{devotee.name?.[0] || 'D'}</AvatarFallback>
                                </Avatar>
                                <div className="flex-grow">
                                  <h4 className="font-medium">{devotee.name}</h4>
                                  <p className="text-sm text-muted-foreground">{devotee.email}</p>
                                  <p className="text-xs text-muted-foreground">{devotee.devoteeGroup}</p>
                                </div>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Edit Form */}
                    {selectedDevotee && (
                      <div>
                        <h3 className="text-lg font-medium mb-4">
                          <TranslatedText textKey="editProfile" defaultText="Edit Profile" /> - {selectedDevotee.name}
                        </h3>
                        <DevoteeRegistrationForm
                          form={form}
                          onSubmit={onSubmit}
                          isSubmitting={isSubmitting}
                          familyMembers={familyMembers}
                          familyMemberName={familyMemberName}
                          setFamilyMemberName={setFamilyMemberName}
                          familyMemberRelation={familyMemberRelation}
                          setFamilyMemberRelation={setFamilyMemberRelation}
                          familyMemberRashi={familyMemberRashi}
                          setFamilyMemberRashi={setFamilyMemberRashi}
                          familyMemberNakshatra={familyMemberNakshatra}
                          setFamilyMemberNakshatra={setFamilyMemberNakshatra}
                          addFamilyMember={addFamilyMember}
                          removeFamilyMember={removeFamilyMember}
                          isEditing={true}
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">
                      <TranslatedText textKey="noDevoteesFound" defaultText="No devotees found. Register the first devotee to get started." />
                    </p>
                    <Button onClick={() => setActiveTab("register")}>
                      <UserPlus className="h-4 w-4 mr-2" />
                      <TranslatedText textKey="registerFirstDevotee" defaultText="Register First Devotee" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>


        </Tabs>
      </div>
    </div>
  );
}

// Separate component for the registration form to avoid duplication
interface DevoteeRegistrationFormProps {
  form: any;
  onSubmit: (values: DevoteeFormValues) => void;
  isSubmitting: boolean;
  familyMembers: any[];
  familyMemberName: string;
  setFamilyMemberName: (name: string) => void;
  familyMemberRelation: string;
  setFamilyMemberRelation: (relation: string) => void;
  familyMemberRashi: string;
  setFamilyMemberRashi: (rashi: string) => void;
  familyMemberNakshatra: string;
  setFamilyMemberNakshatra: (nakshatra: string) => void;
  addFamilyMember: () => void;
  removeFamilyMember: (index: number) => void;
  isEditing: boolean;
}

function DevoteeRegistrationForm({
  form,
  onSubmit,
  isSubmitting,
  familyMembers,
  familyMemberName,
  setFamilyMemberName,
  familyMemberRelation,
  setFamilyMemberRelation,
  familyMemberRashi,
  setFamilyMemberRashi,
  familyMemberNakshatra,
  setFamilyMemberNakshatra,
  addFamilyMember,
  removeFamilyMember,
  isEditing
}: DevoteeRegistrationFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Tabs defaultValue="personal" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal">
              <TranslatedText textKey="personal" defaultText="Personal" />
            </TabsTrigger>
            <TabsTrigger value="contact">
              <TranslatedText textKey="contact" defaultText="Contact" />
            </TabsTrigger>
            <TabsTrigger value="spiritual">
              <TranslatedText textKey="spiritual" defaultText="Spiritual" />
            </TabsTrigger>
            <TabsTrigger value="family">
              <TranslatedText textKey="family" defaultText="Family" />
            </TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal" className="space-y-4">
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
                  <FormItem className="flex flex-col">
                    <FormLabel>
                      <TranslatedText textKey="dateOfBirth" defaultText="Date of Birth" />
                    </FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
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
                      <TranslatedText textKey="gender" defaultText="Gender" />
                    </FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="male">
                          <TranslatedText textKey="male" defaultText="Male" />
                        </SelectItem>
                        <SelectItem value="female">
                          <TranslatedText textKey="female" defaultText="Female" />
                        </SelectItem>
                        <SelectItem value="other">
                          <TranslatedText textKey="other" defaultText="Other" />
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </TabsContent>

          {/* Contact Information Tab */}
          <TabsContent value="contact" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>
                      <TranslatedText textKey="address" defaultText="Address" />
                    </FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter full address" {...field} />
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
            </div>
          </TabsContent>

          {/* Spiritual Information Tab */}
          <TabsContent value="spiritual" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        <SelectItem value="general">
                          <TranslatedText textKey="general" defaultText="General" />
                        </SelectItem>
                        <SelectItem value="youth">
                          <TranslatedText textKey="youth" defaultText="Youth" />
                        </SelectItem>
                        <SelectItem value="senior">
                          <TranslatedText textKey="senior" defaultText="Senior" />
                        </SelectItem>
                        <SelectItem value="special">
                          <TranslatedText textKey="special" defaultText="Special" />
                        </SelectItem>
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
                        <SelectItem value="mesha">
                          <TranslatedText textKey="mesha" defaultText="Mesha (Aries)" />
                        </SelectItem>
                        <SelectItem value="vrishabha">
                          <TranslatedText textKey="vrishabha" defaultText="Vrishabha (Taurus)" />
                        </SelectItem>
                        <SelectItem value="mithuna">
                          <TranslatedText textKey="mithuna" defaultText="Mithuna (Gemini)" />
                        </SelectItem>
                        <SelectItem value="karkataka">
                          <TranslatedText textKey="karkataka" defaultText="Karkataka (Cancer)" />
                        </SelectItem>
                        <SelectItem value="simha">
                          <TranslatedText textKey="simha" defaultText="Simha (Leo)" />
                        </SelectItem>
                        <SelectItem value="kanya">
                          <TranslatedText textKey="kanya" defaultText="Kanya (Virgo)" />
                        </SelectItem>
                        <SelectItem value="tula">
                          <TranslatedText textKey="tula" defaultText="Tula (Libra)" />
                        </SelectItem>
                        <SelectItem value="vrishchika">
                          <TranslatedText textKey="vrishchika" defaultText="Vrishchika (Scorpio)" />
                        </SelectItem>
                        <SelectItem value="dhanu">
                          <TranslatedText textKey="dhanu" defaultText="Dhanu (Sagittarius)" />
                        </SelectItem>
                        <SelectItem value="makara">
                          <TranslatedText textKey="makara" defaultText="Makara (Capricorn)" />
                        </SelectItem>
                        <SelectItem value="kumbha">
                          <TranslatedText textKey="kumbha" defaultText="Kumbha (Aquarius)" />
                        </SelectItem>
                        <SelectItem value="meena">
                          <TranslatedText textKey="meena" defaultText="Meena (Pisces)" />
                        </SelectItem>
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
                    <FormControl>
                      <Input placeholder="Enter nakshatra" {...field} />
                    </FormControl>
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
                        <SelectItem value="hi">हिन्दी</SelectItem>
                        <SelectItem value="kn">ಕನ್ನಡ</SelectItem>
                        <SelectItem value="te">తెలుగు</SelectItem>
                        <SelectItem value="ta">தமிழ்</SelectItem>
                        <SelectItem value="sa">संस्कृत</SelectItem>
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
            </div>
          </TabsContent>

          {/* Family Information Tab */}
          <TabsContent value="family" className="space-y-4">
            <div>
              <h3 className="text-lg font-medium mb-4">
                <TranslatedText textKey="familyMembers" defaultText="Family Members" />
              </h3>
              
              {/* Add Family Member Form */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                <Input
                  placeholder="Member name"
                  value={familyMemberName}
                  onChange={(e) => setFamilyMemberName(e.target.value)}
                />
                <Input
                  placeholder="Relation"
                  value={familyMemberRelation}
                  onChange={(e) => setFamilyMemberRelation(e.target.value)}
                />
                <Select value={familyMemberRashi} onValueChange={setFamilyMemberRashi}>
                  <SelectTrigger>
                    <SelectValue placeholder="Rashi (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mesha">Mesha (Aries)</SelectItem>
                    <SelectItem value="vrishabha">Vrishabha (Taurus)</SelectItem>
                    <SelectItem value="mithuna">Mithuna (Gemini)</SelectItem>
                    <SelectItem value="karkata">Karkata (Cancer)</SelectItem>
                    <SelectItem value="simha">Simha (Leo)</SelectItem>
                    <SelectItem value="kanya">Kanya (Virgo)</SelectItem>
                    <SelectItem value="tula">Tula (Libra)</SelectItem>
                    <SelectItem value="vrishchika">Vrishchika (Scorpio)</SelectItem>
                    <SelectItem value="dhanus">Dhanus (Sagittarius)</SelectItem>
                    <SelectItem value="makara">Makara (Capricorn)</SelectItem>
                    <SelectItem value="kumbha">Kumbha (Aquarius)</SelectItem>
                    <SelectItem value="meena">Meena (Pisces)</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={familyMemberNakshatra} onValueChange={setFamilyMemberNakshatra}>
                  <SelectTrigger>
                    <SelectValue placeholder="Nakshatra (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ashwini">Ashwini</SelectItem>
                    <SelectItem value="bharani">Bharani</SelectItem>
                    <SelectItem value="krittika">Krittika</SelectItem>
                    <SelectItem value="rohini">Rohini</SelectItem>
                    <SelectItem value="mrigashirsha">Mrigashirsha</SelectItem>
                    <SelectItem value="ardra">Ardra</SelectItem>
                    <SelectItem value="punarvasu">Punarvasu</SelectItem>
                    <SelectItem value="pushya">Pushya</SelectItem>
                    <SelectItem value="ashlesha">Ashlesha</SelectItem>
                    <SelectItem value="magha">Magha</SelectItem>
                    <SelectItem value="purva_phalguni">Purva Phalguni</SelectItem>
                    <SelectItem value="uttara_phalguni">Uttara Phalguni</SelectItem>
                    <SelectItem value="hasta">Hasta</SelectItem>
                    <SelectItem value="chitra">Chitra</SelectItem>
                    <SelectItem value="swati">Swati</SelectItem>
                    <SelectItem value="vishakha">Vishakha</SelectItem>
                    <SelectItem value="anuradha">Anuradha</SelectItem>
                    <SelectItem value="jyeshtha">Jyeshtha</SelectItem>
                    <SelectItem value="mula">Mula</SelectItem>
                    <SelectItem value="purva_ashadha">Purva Ashadha</SelectItem>
                    <SelectItem value="uttara_ashadha">Uttara Ashadha</SelectItem>
                    <SelectItem value="shravana">Shravana</SelectItem>
                    <SelectItem value="dhanishta">Dhanishta</SelectItem>
                    <SelectItem value="shatabhisha">Shatabhisha</SelectItem>
                    <SelectItem value="purva_bhadrapada">Purva Bhadrapada</SelectItem>
                    <SelectItem value="uttara_bhadrapada">Uttara Bhadrapada</SelectItem>
                    <SelectItem value="revati">Revati</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="button" onClick={addFamilyMember} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  <TranslatedText textKey="add" defaultText="Add" />
                </Button>
              </div>

              {/* Family Members List */}
              {familyMembers.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium">
                    <TranslatedText textKey="addedMembers" defaultText="Added Members" />
                  </h4>
                  {familyMembers.map((member, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                      <div>
                        <span className="font-medium">{member.name}</span>
                        <span className="text-muted-foreground ml-2">({member.relation})</span>
                        {member.rashi && <span className="text-muted-foreground ml-2">- Rashi: {member.rashi}</span>}
                        {member.nakshatra && <span className="text-muted-foreground ml-2">- Nakshatra: {member.nakshatra}</span>}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFamilyMember(index)}
                      >
                        ✕
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Submit Button */}
        <div className="flex justify-center pt-6">
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full md:w-auto min-w-[200px] bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <OmSpinner size="sm" />
                <TranslatedText textKey="processing" defaultText="Processing..." />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {isEditing ? (
                  <>
                    <Edit className="h-4 w-4" />
                    <TranslatedText textKey="updateProfile" defaultText="Update Profile" />
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    <TranslatedText textKey="registerDevotee" defaultText="Register Devotee" />
                  </>
                )}
              </div>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}