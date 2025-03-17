import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Calendar, Bookmark, Users, Sparkles, WandSparkles, Bell, Settings } from "lucide-react";
import type { Schedule, Program, Activity } from "@shared/schema";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import AnimatedWelcome from "@/components/admin/AnimatedWelcome";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

type ContentType = "schedules" | "programs" | "activities";

export default function AdminDashboard() {
  const { toast } = useToast();
  const [generating, setGenerating] = useState(false);
  const [contentType, setContentType] = useState<ContentType>("activities");

  const { data: schedules = [] } = useQuery<Schedule[]>({
    queryKey: ["/api/schedules"],
  });

  const { data: programs = [] } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const { data: activities = [] } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const generateContentSuggestions = async () => {
    setGenerating(true);
    try {
      const res = await apiRequest("POST", "/api/admin/suggestions", {
        type: contentType
      });
      const data = await res.json();

      if (!data.suggestions || !data.suggestions.length) {
        throw new Error("No suggestions received");
      }

      toast({
        title: "✨ Content Suggestions Ready",
        description: `Here are some ideas for your ${contentType}`,
        duration: 3000,
      });

      data.suggestions.forEach((suggestion: any, index: number) => {
        setTimeout(() => {
          toast({
            title: suggestion.title || suggestion.name,
            description: (
              <div className="space-y-2">
                <p>{suggestion.description}</p>
                {suggestion.time && (
                  <p className="text-sm text-muted-foreground">
                    Time: {suggestion.time}
                  </p>
                )}
                {suggestion.duration && (
                  <p className="text-sm text-muted-foreground">
                    Duration: {suggestion.duration}
                  </p>
                )}
                {suggestion.impact && (
                  <p className="text-sm text-muted-foreground">
                    Impact: {suggestion.impact}
                  </p>
                )}
              </div>
            ),
            duration: 5000,
          });
        }, index * 1000);
      });
    } catch (error) {
      console.error("Error generating suggestions:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate suggestions. Please try again.",
      });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <AnimatedWelcome />
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon">
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium">Temple Schedules</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">{schedules.length}</div>
            <p className="text-xs text-muted-foreground">Active schedules</p>
            <Button variant="link" asChild className="p-0 h-auto mt-2">
              <Link href="/admin/schedules">View all schedules →</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium">Educational Programs</CardTitle>
            <Bookmark className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">{programs.length}</div>
            <p className="text-xs text-muted-foreground">Active programs</p>
            <Button variant="link" asChild className="p-0 h-auto mt-2">
              <Link href="/admin/programs">View all programs →</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium">Social Activities</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">{activities.length}</div>
            <p className="text-xs text-muted-foreground">Active activities</p>
            <Button variant="link" asChild className="p-0 h-auto mt-2">
              <Link href="/admin/activities">View all activities →</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList>
          <TabsTrigger value="content">Content Management</TabsTrigger>
          <TabsTrigger value="ai">AI Tools</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Temple Schedules</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full" asChild>
                  <Link href="/admin/schedules">Manage Schedules</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Educational Programs</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" asChild>
                  <Link href="/admin/programs">Manage Programs</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Social Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" asChild>
                  <Link href="/admin/activities">Manage Activities</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Content Generation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-medium">Generate Content Suggestions</h3>
                <p className="text-sm text-muted-foreground">
                  Get AI-powered suggestions for your content.
                </p>
                <Select
                  value={contentType}
                  onValueChange={(value) => setContentType(value as ContentType)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select content type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="schedules">Temple Schedules</SelectItem>
                    <SelectItem value="programs">Educational Programs</SelectItem>
                    <SelectItem value="activities">Social Activities</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  className="w-full"
                  onClick={generateContentSuggestions}
                  disabled={generating}
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  {generating ? "Generating Ideas..." : "Generate Suggestions"}
                </Button>
              </div>

              <div className="space-y-2">
                <h3 className="font-medium">AI Onboarding Wizard</h3>
                <p className="text-sm text-muted-foreground">
                  Preview and manage the intelligent onboarding experience for new users.
                </p>
                <Button className="w-full" variant="secondary" asChild>
                  <Link href="/onboarding">
                    <WandSparkles className="mr-2 h-4 w-4" />
                    Preview Onboarding Wizard
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dashboard Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-medium">Notifications</h3>
                    <p className="text-sm text-muted-foreground">
                      Manage your notification preferences
                    </p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-medium">Display Settings</h3>
                    <p className="text-sm text-muted-foreground">
                      Customize your dashboard appearance
                    </p>
                  </div>
                  <Button variant="outline">Customize</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}