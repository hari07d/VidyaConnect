import { useState, useEffect } from "react";
import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Plus, Trash2, Users, Edit, Save, UserPlus, Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import TranslatedText from "@/components/TranslatedText";
import { GOTRAS, RASHIS, NAKSHATRAS, RASHI_NAKSHATRA_MAP, NAKSHATRA_RASHI_MAP } from "@shared/schema";

// Family member schema
const familyMemberSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  relation: z.string().min(1, "Please specify relation"),
  rashi: z.string().optional(),
  nakshatra: z.string().optional(),
  gotra: z.string().optional(),
});

// Family members form schema
const familyMembersFormSchema = z.object({
  familyMembers: z.array(familyMemberSchema).default([]),
});

type FamilyMembersForm = z.infer<typeof familyMembersFormSchema>;

const relationOptions = [
  "Father", "Mother", "Spouse", "Son", "Daughter", "Brother", "Sister",
  "Grandfather", "Grandmother", "Uncle", "Aunt", "Nephew", "Niece",
  "Son-in-law", "Daughter-in-law", "Other"
];

// Helper function to get filtered Nakshatras for a given Rashi
const getFilteredNakshatras = (rashi: string | undefined, nakshatra: string | undefined) => {
  if (rashi && !nakshatra) {
    return RASHI_NAKSHATRA_MAP[rashi] || NAKSHATRAS;
  }
  return NAKSHATRAS;
};

// Helper function to get filtered Rashis for a given Nakshatra
const getFilteredRashis = (nakshatra: string | undefined, rashi: string | undefined) => {
  if (nakshatra && !rashi) {
    return NAKSHATRA_RASHI_MAP[nakshatra] || RASHIS;
  }
  return RASHIS;
};

export default function FamilyMembersSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);

  // Query to get current family members
  const { data: profile, isLoading } = useQuery({
    queryKey: ['/api/my-profile'],
    retry: false,
  });

  const form = useForm<FamilyMembersForm>({
    resolver: zodResolver(familyMembersFormSchema),
    defaultValues: {
      familyMembers: profile?.familyMembers || [],
    },
  });

  // Update form when profile data changes
  React.useEffect(() => {
    if (profile?.familyMembers) {
      form.reset({
        familyMembers: profile.familyMembers,
      });
    }
  }, [profile, form]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "familyMembers",
  });

  // Watch all family members for bidirectional Rashi-Nakshatra filtering
  const watchedMembers = form.watch("familyMembers");

  // Clear incompatible Rashi-Nakshatra combinations for each family member
  useEffect(() => {
    if (!watchedMembers) return;
    
    watchedMembers.forEach((member, index) => {
      const { rashi, nakshatra } = member;
      
      // Clear Nakshatra if it's not valid for the selected Rashi
      if (rashi && nakshatra) {
        const validNakshatras = getFilteredNakshatras(rashi, undefined);
        const isValidNakshatra = validNakshatras.includes(nakshatra as any);
        if (!isValidNakshatra) {
          form.setValue(`familyMembers.${index}.nakshatra`, "");
        }
      }
      
      // Clear Rashi if it's not valid for the selected Nakshatra
      if (nakshatra && rashi) {
        const validRashis = getFilteredRashis(nakshatra, undefined);
        const isValidRashi = validRashis.includes(rashi as any);
        if (!isValidRashi) {
          form.setValue(`familyMembers.${index}.rashi`, "");
        }
      }
    });
  }, [watchedMembers, form]);

  const mutation = useMutation({
    mutationFn: async (data: FamilyMembersForm) => {
      const response = await apiRequest('PUT', '/api/my-profile/family-members', data);
      return response;
    },
    onSuccess: () => {
      toast({
        title: "Family Members Updated",
        description: "Your family members have been updated successfully!",
      });
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ['/api/my-profile'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update family members. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: FamilyMembersForm) => {
    await mutation.mutateAsync(data);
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
            <Users className="h-5 w-5" />
            <CardTitle>
              <TranslatedText textKey="familyMembers" defaultText="Family Members" />
            </CardTitle>
          </div>
          {!isEditing && (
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
          <TranslatedText textKey="manageFamilyMembers" defaultText="Manage your family members and their details" />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {fields.length === 0 && !isEditing ? (
              <div className="text-center py-8">
                <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">
                  <TranslatedText textKey="noFamilyMembers" defaultText="No family members added yet" />
                </p>
                <Button 
                  type="button" 
                  onClick={() => setIsEditing(true)}
                  className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  <TranslatedText textKey="addFamilyMember" defaultText="Add Family Member" />
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {fields.map((field, index) => (
                  <Card key={field.id} className={isEditing ? "bg-gray-50" : "bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200"}>
                    <CardContent className="pt-6">
                      {/* View Mode - Single Line Display */}
                      {!isEditing && (
                        <div className="text-center text-base font-medium text-gray-800 py-2">
                          <span className="font-semibold text-orange-600">{watchedMembers[index]?.name}</span>
                          {watchedMembers[index]?.relation && (
                            <>
                              <span className="mx-2 text-gray-400">•</span>
                              <span className="text-gray-700">{watchedMembers[index]?.relation}</span>
                            </>
                          )}
                          {watchedMembers[index]?.gotra && (
                            <>
                              <span className="mx-2 text-gray-400">•</span>
                              <span className="text-gray-700">{watchedMembers[index]?.gotra}</span>
                            </>
                          )}
                          {watchedMembers[index]?.rashi && (
                            <>
                              <span className="mx-2 text-gray-400">•</span>
                              <span className="text-gray-700">{watchedMembers[index]?.rashi}</span>
                            </>
                          )}
                          {watchedMembers[index]?.nakshatra && (
                            <>
                              <span className="mx-2 text-gray-400">•</span>
                              <span className="text-gray-700">{watchedMembers[index]?.nakshatra}</span>
                            </>
                          )}
                        </div>
                      )}

                      {/* Edit Mode - Full Form */}
                      {isEditing && (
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
                                <Input 
                                  placeholder="Enter name" 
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
                          name={`familyMembers.${index}.relation`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>
                                <TranslatedText textKey="relation" defaultText="Relation" /> *
                              </FormLabel>
                              <Select 
                                onValueChange={field.onChange} 
                                defaultValue={field.value}
                                disabled={!isEditing}
                              >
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

                        {isEditing && (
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
                        )}

                        <FormField
                          control={form.control}
                          name={`familyMembers.${index}.gotra`}
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel>
                                <TranslatedText textKey="gotra" defaultText="Gotra" />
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
                                      data-testid={`select-gotra-${index}`}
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
                          name={`familyMembers.${index}.rashi`}
                          render={({ field }) => {
                            const currentMember = watchedMembers?.[index];
                            const filteredRashis = getFilteredRashis(currentMember?.nakshatra, currentMember?.rashi);
                            
                            return (
                              <FormItem>
                                <FormLabel>
                                  <TranslatedText textKey="rashi" defaultText="Rashi" />
                                </FormLabel>
                                <Select 
                                  onValueChange={field.onChange} 
                                  value={field.value}
                                  disabled={!isEditing}
                                >
                                  <FormControl>
                                    <SelectTrigger data-testid={`select-rashi-${index}`}>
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
                            );
                          }}
                        />

                        <FormField
                          control={form.control}
                          name={`familyMembers.${index}.nakshatra`}
                          render={({ field }) => {
                            const currentMember = watchedMembers?.[index];
                            const filteredNakshatras = getFilteredNakshatras(currentMember?.rashi, currentMember?.nakshatra);
                            
                            return (
                              <FormItem>
                                <FormLabel>
                                  <TranslatedText textKey="nakshatra" defaultText="Nakshatra" />
                                </FormLabel>
                                <Select 
                                  onValueChange={field.onChange} 
                                  value={field.value}
                                  disabled={!isEditing}
                                >
                                  <FormControl>
                                    <SelectTrigger data-testid={`select-nakshatra-${index}`}>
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
                            );
                          }}
                        />
                      </div>
                      )}
                    </CardContent>
                  </Card>
                ))}

                {isEditing && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addFamilyMember}
                    className="w-full"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    <TranslatedText textKey="addFamilyMember" defaultText="Add Family Member" />
                  </Button>
                )}
              </div>
            )}

            {/* Action Buttons */}
            {isEditing && fields.length > 0 && (
              <div className="flex justify-end gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsEditing(false)}
                >
                  <TranslatedText textKey="cancel" defaultText="Cancel" />
                </Button>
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
                      <TranslatedText textKey="saveFamilyMembers" defaultText="Save Family Members" />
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