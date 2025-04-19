import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { InsertDevotee } from "@shared/schema";
import { useLanguage, useTranslation } from "@/hooks/use-language";
import TranslatedText from "@/components/TranslatedText";
import { cn } from "@/lib/utils";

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
  mobileNumber: z.string().min(10, "Mobile number must be 10 digits"),
  whatsappNumber: z.string().optional(),
  rashi: z.string().min(1, "Rashi is required"),
  nakshatra: z.string().min(1, "Nakshatra is required"),
  gotra: z.string().min(1, "Gotra is required"),
  preferredLanguage: z.string().default("en"),
  familyMembers: z.array(z.object({
    name: z.string(),
    relation: z.string(),
    age: z.number().optional()
  })).default([]),
  specialNotes: z.string().optional()
});

type DevoteeFormValues = z.infer<typeof devoteeSchema>;

export default function DevoteeRegistrationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [familyMembers, setFamilyMembers] = useState<{name: string, relation: string, age?: number}[]>([]);
  const [familyMemberName, setFamilyMemberName] = useState("");
  const [familyMemberRelation, setFamilyMemberRelation] = useState("");
  const [familyMemberAge, setFamilyMemberAge] = useState<string>("");
  const { toast } = useToast();
  const { currentLanguage } = useLanguage();
  const { t } = useTranslation();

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

  const addFamilyMember = () => {
    if (familyMemberName && familyMemberRelation) {
      const ageValue = familyMemberAge ? parseInt(familyMemberAge) : undefined;
      const newMember = {
        name: familyMemberName,
        relation: familyMemberRelation,
        age: ageValue
      };
      
      setFamilyMembers([...familyMembers, newMember]);
      
      // Update the form value
      const currentFamilyMembers = form.getValues("familyMembers") || [];
      form.setValue("familyMembers", [...currentFamilyMembers, newMember]);
      
      // Reset the input fields
      setFamilyMemberName("");
      setFamilyMemberRelation("");
      setFamilyMemberAge("");
    }
  };

  async function onSubmit(values: DevoteeFormValues) {
    try {
      setIsSubmitting(true);
      
      // Update the family members from our state
      values.familyMembers = familyMembers;
      
      const response = await fetch("/api/devotees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to register devotee");
      }

      toast({
        title: t("success"),
        description: t("registration.success"),
      });

      form.reset();
      setFamilyMembers([]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: t("error"),
        description: t("registration.error"),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto bg-card p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4 text-orange-600">
          <TranslatedText textKey="devotee.registration.title" />
        </h1>
        <p className="text-muted-foreground mb-6">
          <TranslatedText textKey="devotee.registration.subtitle" />
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid grid-cols-3 mb-6">
                <TabsTrigger value="personal">
                  <TranslatedText textKey="devotee.personal.info" />
                </TabsTrigger>
                <TabsTrigger value="religious">
                  <TranslatedText textKey="devotee.religious.info" />
                </TabsTrigger>
                <TabsTrigger value="family">
                  <TranslatedText textKey="devotee.family.info" />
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.name" />*
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={t("devotee.name.placeholder")} {...field} />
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.email" />
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={translate("devotee.email.placeholder")} {...field} />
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.dob" />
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
                                  <span>{translate("devotee.dob.placeholder")}</span>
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.gender" />
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={translate("devotee.gender.placeholder")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="male">
                              <TranslatedText textKey="devotee.gender.male" />
                            </SelectItem>
                            <SelectItem value="female">
                              <TranslatedText textKey="devotee.gender.female" />
                            </SelectItem>
                            <SelectItem value="other">
                              <TranslatedText textKey="devotee.gender.other" />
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.mobile" />*
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder={translate("devotee.mobile.placeholder")}
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          <TranslatedText textKey="devotee.mobile.description" />
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="whatsappNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.whatsapp" />
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder={translate("devotee.whatsapp.placeholder")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.address" />
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder={translate("devotee.address.placeholder")}
                            className="resize-none"
                            {...field}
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.city" />
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={translate("devotee.city.placeholder")} {...field} />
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.state" />
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={translate("devotee.state.placeholder")} {...field} />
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.country" />
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={translate("devotee.country.placeholder")} {...field} />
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.pincode" />
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={translate("devotee.pincode.placeholder")} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </TabsContent>
              
              {/* Religious Information Tab */}
              <TabsContent value="religious" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="devoteeGroup"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.devoteeGroup" />*
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={translate("devotee.devoteeGroup.placeholder")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="bhakta">
                              <TranslatedText textKey="devotee.devoteeGroup.bhakta" />
                            </SelectItem>
                            <SelectItem value="donor">
                              <TranslatedText textKey="devotee.devoteeGroup.donor" />
                            </SelectItem>
                            <SelectItem value="volunteer">
                              <TranslatedText textKey="devotee.devoteeGroup.volunteer" />
                            </SelectItem>
                            <SelectItem value="trustee">
                              <TranslatedText textKey="devotee.devoteeGroup.trustee" />
                            </SelectItem>
                            <SelectItem value="scholar">
                              <TranslatedText textKey="devotee.devoteeGroup.scholar" />
                            </SelectItem>
                            <SelectItem value="general">
                              <TranslatedText textKey="devotee.devoteeGroup.general" />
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.rashi" />*
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={translate("devotee.rashi.placeholder")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Mesh (Aries)">Mesh (Aries)</SelectItem>
                            <SelectItem value="Vrishabh (Taurus)">Vrishabh (Taurus)</SelectItem>
                            <SelectItem value="Mithun (Gemini)">Mithun (Gemini)</SelectItem>
                            <SelectItem value="Kark (Cancer)">Kark (Cancer)</SelectItem>
                            <SelectItem value="Singh (Leo)">Singh (Leo)</SelectItem>
                            <SelectItem value="Kanya (Virgo)">Kanya (Virgo)</SelectItem>
                            <SelectItem value="Tula (Libra)">Tula (Libra)</SelectItem>
                            <SelectItem value="Vrishchik (Scorpio)">Vrishchik (Scorpio)</SelectItem>
                            <SelectItem value="Dhanu (Sagittarius)">Dhanu (Sagittarius)</SelectItem>
                            <SelectItem value="Makar (Capricorn)">Makar (Capricorn)</SelectItem>
                            <SelectItem value="Kumbh (Aquarius)">Kumbh (Aquarius)</SelectItem>
                            <SelectItem value="Meen (Pisces)">Meen (Pisces)</SelectItem>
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.nakshatra" />*
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={translate("devotee.nakshatra.placeholder")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Ashwini">Ashwini</SelectItem>
                            <SelectItem value="Bharani">Bharani</SelectItem>
                            <SelectItem value="Krittika">Krittika</SelectItem>
                            <SelectItem value="Rohini">Rohini</SelectItem>
                            <SelectItem value="Mrigashira">Mrigashira</SelectItem>
                            <SelectItem value="Ardra">Ardra</SelectItem>
                            <SelectItem value="Punarvasu">Punarvasu</SelectItem>
                            <SelectItem value="Pushya">Pushya</SelectItem>
                            <SelectItem value="Ashlesha">Ashlesha</SelectItem>
                            <SelectItem value="Magha">Magha</SelectItem>
                            <SelectItem value="Purva Phalguni">Purva Phalguni</SelectItem>
                            <SelectItem value="Uttara Phalguni">Uttara Phalguni</SelectItem>
                            <SelectItem value="Hasta">Hasta</SelectItem>
                            <SelectItem value="Chitra">Chitra</SelectItem>
                            <SelectItem value="Swati">Swati</SelectItem>
                            <SelectItem value="Vishaka">Vishaka</SelectItem>
                            <SelectItem value="Anuradha">Anuradha</SelectItem>
                            <SelectItem value="Jyeshtha">Jyeshtha</SelectItem>
                            <SelectItem value="Mula">Mula</SelectItem>
                            <SelectItem value="Purva Ashadha">Purva Ashadha</SelectItem>
                            <SelectItem value="Uttara Ashadha">Uttara Ashadha</SelectItem>
                            <SelectItem value="Shravana">Shravana</SelectItem>
                            <SelectItem value="Dhanishta">Dhanishta</SelectItem>
                            <SelectItem value="Shatabhisha">Shatabhisha</SelectItem>
                            <SelectItem value="Purva Bhadrapada">Purva Bhadrapada</SelectItem>
                            <SelectItem value="Uttara Bhadrapada">Uttara Bhadrapada</SelectItem>
                            <SelectItem value="Revati">Revati</SelectItem>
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.gotra" />*
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={translate("devotee.gotra.placeholder")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Vatsa">Vatsa</SelectItem>
                            <SelectItem value="Kashyapa">Kashyapa</SelectItem>
                            <SelectItem value="Vasishtha">Vasishtha</SelectItem>
                            <SelectItem value="Atri">Atri</SelectItem>
                            <SelectItem value="Bharadwaja">Bharadwaja</SelectItem>
                            <SelectItem value="Gautama">Gautama</SelectItem>
                            <SelectItem value="Jamadagni">Jamadagni</SelectItem>
                            <SelectItem value="Vishwamitra">Vishwamitra</SelectItem>
                            <SelectItem value="Angirasa">Angirasa</SelectItem>
                            <SelectItem value="Garga">Garga</SelectItem>
                            <SelectItem value="Kaushika">Kaushika</SelectItem>
                            <SelectItem value="Agastya">Agastya</SelectItem>
                            <SelectItem value="Maudgalya">Maudgalya</SelectItem>
                            <SelectItem value="Sandilya">Sandilya</SelectItem>
                            <SelectItem value="Dattatreya">Dattatreya</SelectItem>
                            <SelectItem value="Dhananjaya">Dhananjaya</SelectItem>
                            <SelectItem value="Parashar">Parashar</SelectItem>
                            <SelectItem value="Bhargava">Bhargava</SelectItem>
                            <SelectItem value="Shandilya">Shandilya</SelectItem>
                            <SelectItem value="Other">
                              <TranslatedText textKey="devotee.gotra.other" />
                            </SelectItem>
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
                        <FormLabel className="text-orange-700">
                          <TranslatedText textKey="devotee.preferredLanguage" />
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value || language}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={translate("devotee.preferredLanguage.placeholder")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                            <SelectItem value="kn">ಕನ್ನಡ (Kannada)</SelectItem>
                            <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
                            <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>
                            <SelectItem value="sa">संस्कृतम् (Sanskrit)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="specialNotes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-orange-700">
                        <TranslatedText textKey="devotee.specialNotes" />
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={translate("devotee.specialNotes.placeholder")}
                          className="resize-none h-24"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>
              
              {/* Family Members Tab */}
              <TabsContent value="family" className="space-y-4">
                <div className="border rounded-md p-4 mb-4">
                  <h3 className="font-medium mb-2 text-orange-700">
                    <TranslatedText textKey="devotee.addFamilyMember" />
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-1 text-orange-700">
                        <TranslatedText textKey="devotee.familyMember.name" />*
                      </label>
                      <Input 
                        value={familyMemberName}
                        onChange={(e) => setFamilyMemberName(e.target.value)}
                        placeholder={translate("devotee.familyMember.name.placeholder")}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1 text-orange-700">
                        <TranslatedText textKey="devotee.familyMember.relation" />*
                      </label>
                      <Input 
                        value={familyMemberRelation}
                        onChange={(e) => setFamilyMemberRelation(e.target.value)}
                        placeholder={translate("devotee.familyMember.relation.placeholder")}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1 text-orange-700">
                        <TranslatedText textKey="devotee.familyMember.age" />
                      </label>
                      <Input 
                        type="number"
                        value={familyMemberAge}
                        onChange={(e) => setFamilyMemberAge(e.target.value)}
                        placeholder={translate("devotee.familyMember.age.placeholder")}
                      />
                    </div>
                  </div>
                  
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={addFamilyMember}
                    disabled={!familyMemberName || !familyMemberRelation}
                  >
                    <TranslatedText textKey="devotee.familyMember.add" />
                  </Button>
                </div>
                
                {/* List of added family members */}
                {familyMembers.length > 0 ? (
                  <div className="border rounded-md p-4">
                    <h3 className="font-medium mb-4 text-orange-700">
                      <TranslatedText textKey="devotee.familyMembers.list" /> ({familyMembers.length})
                    </h3>
                    
                    <div className="space-y-2">
                      {familyMembers.map((member, index) => (
                        <div key={index} className="flex justify-between border-b pb-2">
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {member.relation}{member.age ? `, ${member.age} years` : ''}
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const updatedMembers = [...familyMembers];
                              updatedMembers.splice(index, 1);
                              setFamilyMembers(updatedMembers);
                              form.setValue("familyMembers", updatedMembers);
                            }}
                          >
                            <TranslatedText textKey="remove" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 text-muted-foreground border border-dashed rounded-md">
                    <TranslatedText textKey="devotee.familyMembers.empty" />
                  </div>
                )}
              </TabsContent>
            </Tabs>

            <div className="pt-6 border-t mt-6">
              <Button
                type="submit"
                className="w-full bg-orange-500 text-white hover:bg-orange-600 h-12 text-lg font-medium shadow-lg transition-colors duration-200"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <TranslatedText textKey="devotee.submitting" />
                ) : (
                  <TranslatedText textKey="devotee.submit" />
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}