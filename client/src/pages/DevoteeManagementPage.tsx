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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, User, Edit, Plus, Settings, Gift, Play } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { InsertDevotee } from "@shared/schema";
import { useLanguage, useTranslation } from "@/hooks/use-language";
import TranslatedText from "@/components/TranslatedText";
import { cn } from "@/lib/utils";
import { OmSpinner } from "@/components/ui/spiritual-spinner";
import { apiRequest } from "@/lib/queryClient";
import { BadgeCollection } from "@/components/badge/BadgeCollection";
import { Link } from "wouter";

// Form validation schema with extended fields
const devoteeSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  gender: z.string().optional(),
  dateOfBirth: z.date().optional(),
  mobileNumber: z.string().min(10, "Mobile number is required"),
  whatsappNumber: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().default("India"),
  pincode: z.string().optional(),
  devoteeGroup: z.string().optional(),
  rashi: z.string().optional(),
  nakshatra: z.string().optional(),
  gotra: z.string().optional(),
  preferredLanguage: z.string().default("en"),
  familyMembers: z.array(z.object({
    name: z.string(),
    relation: z.string(),
    rashi: z.string().optional(),
    nakshatra: z.string().optional(),
  })).default([]),
  specialNotes: z.string().optional(),
});

type DevoteeFormValues = z.infer<typeof devoteeSchema>;

interface DevoteeRegistrationFormProps {
  form: any;
  onSubmit: (values: DevoteeFormValues) => void;
  isSubmitting: boolean;
  familyMembers: Array<{name: string, relation: string, rashi?: string, nakshatra?: string}>;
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
        {/* Personal Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <TranslatedText textKey="name" defaultText="Name" /> *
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
                  <Input placeholder="Enter email address" {...field} />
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
                        variant="outline"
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

          <FormField
            control={form.control}
            name="devoteeGroup"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <TranslatedText textKey="devoteeGroup" defaultText="Devotee Group" />
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter devotee group" {...field} />
                </FormControl>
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
                  <TranslatedText textKey="rashi" defaultText="Rashi" />
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select rashi" />
                    </SelectTrigger>
                  </FormControl>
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
                  <TranslatedText textKey="nakshatra" defaultText="Nakshatra" />
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select nakshatra" />
                    </SelectTrigger>
                  </FormControl>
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
                  <TranslatedText textKey="gotra" defaultText="Gotra" />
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

        {/* Family Information */}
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
                <Edit className="h-4 w-4" />
                <TranslatedText textKey="updateProfile" defaultText="Update Profile" />
              </div>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default function DevoteeManagementPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [familyMembers, setFamilyMembers] = useState<{name: string, relation: string, rashi?: string, nakshatra?: string}[]>([]);
  const [familyMemberName, setFamilyMemberName] = useState("");
  const [familyMemberRelation, setFamilyMemberRelation] = useState("");
  const [familyMemberRashi, setFamilyMemberRashi] = useState<string>("");
  const [familyMemberNakshatra, setFamilyMemberNakshatra] = useState<string>("");
  const [selectedDevoteeId, setSelectedDevoteeId] = useState<number | null>(null);
  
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
        title: "Profile Updated",
        description: "Devotee profile has been updated successfully.",
      });
      setSubmitSuccess(true);
      queryClient.invalidateQueries({ queryKey: ["/api/devotees"] });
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
                  <TranslatedText textKey="editDevoteeProfiles" defaultText="Edit devotee profiles and information" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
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
                            {selectedDevoteeId === devotee.id && (
                              <div className="text-primary">
                                <Settings className="h-5 w-5" />
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Devotee Details and Badge System - Only show when devotee is selected */}
                {selectedDevoteeId && (
                  <div className="space-y-6">
                    {/* Spiritual Achievements Badge System */}
                    <div>
                      <h3 className="text-lg font-medium mb-4">
                        <TranslatedText textKey="spiritualAchievements" defaultText="Spiritual Achievements" />
                      </h3>
                      {devoteeLoading ? (
                        <div className="flex justify-center py-8">
                          <OmSpinner size="lg" />
                        </div>
                      ) : (
                        <BadgeCollection 
                          devoteeId={selectedDevoteeId} 
                          showAdminControls={true}
                          className="mb-6"
                        />
                      )}
                    </div>

                    {/* Edit Form */}
                    <div>
                      <h3 className="text-lg font-medium mb-4">
                        <TranslatedText textKey="editDevoteeInformation" defaultText="Edit Devotee Information" />
                      </h3>
                      {devoteeLoading ? (
                        <div className="flex justify-center py-8">
                          <OmSpinner size="lg" />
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
                          isEditing={true}
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  <TranslatedText textKey="noDevoteesFound" defaultText="No Devotees Found" />
                </h3>
                <p className="text-muted-foreground">
                  <TranslatedText textKey="noDevoteesRegistered" defaultText="No devotees have been registered yet." />
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}