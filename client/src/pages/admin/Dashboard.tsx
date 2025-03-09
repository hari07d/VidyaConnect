import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Calendar, Bookmark, Users, Sparkles } from "lucide-react";
import type { Schedule, Program, Activity } from "@shared/schema";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import AnimatedWelcome from "@/components/admin/AnimatedWelcome";

export default function AdminDashboard() {
  const { toast } = useToast();
  const [generating, setGenerating] = useState(false);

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
        type: "activities"
      });
      const data = await res.json();

      if (!data.suggestions || !data.suggestions.length) {
        throw new Error("No suggestions received");
      }

      toast({
        title: "Suggestions Generated",
        description: "Check out these content ideas for your activities!",
      });

      // Display each suggestion in a separate toast
      data.suggestions.forEach((suggestion: any) => {
        toast({
          title: suggestion.title || suggestion.name,
          description: suggestion.description,
          duration: 5000,
        });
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
            <CardTitle>Recent Updates</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              View and manage your content updates here. Click "Manage Content" to make changes.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Content Assistant</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Get AI-powered suggestions for schedules, programs, and activities. The assistant can help you create engaging content aligned with your institution's values.
            </p>
            <Button
              className="w-full"
              onClick={generateContentSuggestions}
              disabled={generating}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              {generating ? "Generating..." : "Generate Suggestions"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
}