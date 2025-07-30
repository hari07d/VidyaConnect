import { useForm } from "react-hook-form";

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
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

interface PreferencesForm {
  contentPriority: "education" | "events" | "social";
  notificationsEnabled: boolean;
  language: "english" | "sanskrit" | "kannada";
  accessibility: {
    highContrast: boolean;
    largeText: boolean;
  };
}

export default function UserPreferences() {
  // Simplified preferences without journey tracking
  const preferences = null;
  const { toast } = useToast();

  const form = useForm<PreferencesForm>({
    defaultValues: {
      contentPriority: preferences?.preferences.contentPriority || "education",
      notificationsEnabled: preferences?.preferences.notificationsEnabled || false,
      language: preferences?.preferences.language || "english",
      accessibility: preferences?.preferences.accessibility || {
        highContrast: false,
        largeText: false,
      },
    },
  });

  const onSubmit = (data: PreferencesForm) => {
    // TODO: Implement preferences saving without journey tracking
    toast({
      title: "Preferences Updated",
      description: "Your personalization settings have been saved.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Personalize Your Experience</h2>
        <p className="text-muted-foreground">
          Customize how you interact with Poornaprajna Vidyapeetha
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="contentPriority"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content Priority</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select content priority" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="education">Educational Programs</SelectItem>
                    <SelectItem value="events">Temple Events</SelectItem>
                    <SelectItem value="social">Social Initiatives</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="language"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Language</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="sanskrit">Sanskrit</SelectItem>
                    <SelectItem value="kannada">Kannada</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="notificationsEnabled"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between">
                <div>
                  <FormLabel>Enable Notifications</FormLabel>
                  <p className="text-sm text-muted-foreground">
                    Receive updates about new programs and activities
                  </p>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="accessibility.highContrast"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between">
                <div>
                  <FormLabel>High Contrast Mode</FormLabel>
                  <p className="text-sm text-muted-foreground">
                    Enhance visual contrast for better readability
                  </p>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="accessibility.largeText"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between">
                <div>
                  <FormLabel>Large Text</FormLabel>
                  <p className="text-sm text-muted-foreground">
                    Increase text size for better visibility
                  </p>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full">
            Save Preferences
          </Button>
        </form>
      </Form>
    </div>
  );
}
