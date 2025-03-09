import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Calendar, Bookmark, Users, Sparkles, WandSparkles } from "lucide-react";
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
      <AnimatedWelcome />
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Quick Overview</h1>
        <Button asChild>
          <Link href="/admin/schedules">Manage Content</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Temple Schedules</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{schedules.length}</div>
            <p className="text-xs text-muted-foreground">Active schedules</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Educational Programs</CardTitle>
            <Bookmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{programs.length}</div>
            <p className="text-xs text-muted-foreground">Active programs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Social Activities</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activities.length}</div>
            <p className="text-xs text-muted-foreground">Active activities</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>AI Tools</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-medium">Content Generation</h3>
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
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full" asChild>
              <Link href="/admin/schedules">Manage Temple Schedules</Link>
            </Button>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/admin/programs">Manage Educational Programs</Link>
            </Button>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/admin/activities">Manage Social Activities</Link>
            </Button>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/admin/surveys">
                <span className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="h-4 w-4 mr-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                  Manage Feedback Surveys
                </span>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}