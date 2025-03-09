import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { insertFitnessPreferenceSchema } from "@shared/schema";
import type { z } from "zod";

type FitnessPreferenceForm = z.infer<typeof insertFitnessPreferenceSchema>;

const GOALS = [
  { id: "weight-loss", label: "Weight Loss" },
  { id: "muscle-gain", label: "Muscle Gain" },
  { id: "flexibility", label: "Flexibility" },
  { id: "stress-reduction", label: "Stress Reduction" },
  { id: "better-sleep", label: "Better Sleep" },
];

const CATEGORIES = [
  { id: "yoga", label: "Yoga" },
  { id: "meditation", label: "Meditation" },
  { id: "cardio", label: "Cardio" },
  { id: "strength", label: "Strength Training" },
  { id: "pilates", label: "Pilates" },
];

export default function FitnessPreferences({ userId }: { userId: string }) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: preferences } = useQuery({
    queryKey: [`/api/fitness/preferences/${userId}`],
  });

  const form = useForm<FitnessPreferenceForm>({
    resolver: zodResolver(insertFitnessPreferenceSchema),
    defaultValues: {
      userId,
      fitnessLevel: preferences?.fitnessLevel || "beginner",
      goals: preferences?.goals || [],
      preferredCategories: preferences?.preferredCategories || [],
      timeAvailability: preferences?.timeAvailability || "30min",
      healthConditions: preferences?.healthConditions || [],
    },
  });

  const updatePreferences = useMutation({
    mutationFn: async (data: FitnessPreferenceForm) => {
      await apiRequest("POST", `/api/fitness/preferences/${userId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/fitness/preferences/${userId}`] });
      queryClient.invalidateQueries({ queryKey: [`/api/fitness/recommendations/${userId}`] });
      toast({
        title: "Preferences Updated",
        description: "Your fitness preferences have been saved.",
      });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Fitness Preferences</h2>
        <p className="text-muted-foreground">
          Tell us about your fitness goals and preferences
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit((data) => updatePreferences.mutate(data))} className="space-y-6">
          <FormField
            control={form.control}
            name="fitnessLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fitness Level</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your fitness level" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="goals"
            render={() => (
              <FormItem>
                <FormLabel>Fitness Goals</FormLabel>
                <div className="grid grid-cols-2 gap-4">
                  {GOALS.map((goal) => (
                    <FormField
                      key={goal.id}
                      control={form.control}
                      name="goals"
                      render={({ field }) => (
                        <FormItem className="flex items-center space-x-3">
                          <FormControl>
                            <Checkbox
                              checked={(field.value as string[])?.includes(goal.id)}
                              onCheckedChange={(checked) => {
                                const current = field.value as string[] || [];
                                const updated = checked
                                  ? [...current, goal.id]
                                  : current.filter((value) => value !== goal.id);
                                field.onChange(updated);
                              }}
                            />
                          </FormControl>
                          <FormLabel className="text-sm font-normal">
                            {goal.label}
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferredCategories"
            render={() => (
              <FormItem>
                <FormLabel>Preferred Activities</FormLabel>
                <div className="grid grid-cols-2 gap-4">
                  {CATEGORIES.map((category) => (
                    <FormField
                      key={category.id}
                      control={form.control}
                      name="preferredCategories"
                      render={({ field }) => (
                        <FormItem className="flex items-center space-x-3">
                          <FormControl>
                            <Checkbox
                              checked={(field.value as string[])?.includes(category.id)}
                              onCheckedChange={(checked) => {
                                const current = field.value as string[] || [];
                                const updated = checked
                                  ? [...current, category.id]
                                  : current.filter((value) => value !== category.id);
                                field.onChange(updated);
                              }}
                            />
                          </FormControl>
                          <FormLabel className="text-sm font-normal">
                            {category.label}
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="timeAvailability"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Time Available per Session</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select available time" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="15min">15 minutes</SelectItem>
                    <SelectItem value="30min">30 minutes</SelectItem>
                    <SelectItem value="45min">45 minutes</SelectItem>
                    <SelectItem value="60min">1 hour</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={updatePreferences.isPending}
          >
            {updatePreferences.isPending ? "Saving..." : "Save Preferences"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
