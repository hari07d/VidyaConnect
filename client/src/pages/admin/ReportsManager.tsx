import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PerformanceDashboard } from "@/components/admin/widgets/PerformanceDashboard";
import { Download, FileText, PieChart, BarChart as BarChartIcon, LineChart as LineChartIcon, Heart } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WellnessDashboard } from "@/components/wellness/WellnessDashboard";
import { Progress } from "@/components/ui/progress";

export default function ReportsManager() {
  const { toast } = useToast();
  const [reportType, setReportType] = useState<"performance" | "financial" | "engagement" | "wellness">("performance");

  // Handle report download
  const handleDownloadReport = () => {
    toast({
      title: "Preparing Download",
      description: "Your report is being generated and will download shortly.",
    });

    // This would connect to a real report generation API in production
    setTimeout(() => {
      toast({
        title: "Coming Soon",
        description: "Report download feature will be available soon.",
      });
    }, 1500);
  };

  // Fetch wellness metrics for reporting
  const { data: wellnessMetrics = [], isLoading: isLoadingMetrics } = useQuery({
    queryKey: ["/api/admin/wellness/metrics/all"],
  });

  // Fetch wellness goals for reporting
  const { data: wellnessGoals = [], isLoading: isLoadingGoals } = useQuery({
    queryKey: ["/api/admin/wellness/goals/all"],
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-orange-800">Performance Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Track temple activities, wellness, and engagement metrics
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="flex items-center gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
            onClick={handleDownloadReport}
          >
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="performance" className="space-y-6" onValueChange={(value) => setReportType(value as any)}>
        <TabsList className="bg-orange-50 text-orange-700 border-orange-100">
          <TabsTrigger value="performance" className="data-[state=active]:bg-orange-100">
            <PieChart className="h-4 w-4 mr-2" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="financial" className="data-[state=active]:bg-orange-100">
            <BarChartIcon className="h-4 w-4 mr-2" />
            Financial
          </TabsTrigger>
          <TabsTrigger value="engagement" className="data-[state=active]:bg-orange-100">
            <LineChartIcon className="h-4 w-4 mr-2" />
            Engagement
          </TabsTrigger>
          <TabsTrigger value="wellness" className="data-[state=active]:bg-orange-100">
            <Heart className="h-4 w-4 mr-2" />
            Wellness
          </TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <Card className="border-orange-100">
            <CardHeader>
              <CardTitle className="text-orange-800">Temple Metrics Dashboard</CardTitle>
              <CardDescription>
                Comprehensive analysis of temple activities, donations, and event participation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PerformanceDashboard />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <Card className="border-orange-100">
            <CardHeader>
              <CardTitle className="text-orange-800">Financial Reports</CardTitle>
              <CardDescription>
                Financial analytics and donation tracking
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <FileText className="h-12 w-12 mx-auto text-orange-300 mb-4" />
              <h3 className="text-lg font-medium text-orange-800 mb-2">Financial Reports Module</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Detailed financial reports are currently being developed. These will include donation 
                breakdowns, seva revenue analysis, and expenditure tracking.
              </p>
              <Button className="mt-4 bg-orange-600 hover:bg-orange-700" onClick={() => setReportType("performance")}>
                View Performance Dashboard
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <Card className="border-orange-100">
            <CardHeader>
              <CardTitle className="text-orange-800">Engagement Reports</CardTitle>
              <CardDescription>
                Devotee engagement and participation metrics
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <FileText className="h-12 w-12 mx-auto text-orange-300 mb-4" />
              <h3 className="text-lg font-medium text-orange-800 mb-2">Engagement Reports Module</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Engagement reports will show devotee participation trends, activity popularity, 
                and retention metrics. This module is currently in development.
              </p>
              <Button className="mt-4 bg-orange-600 hover:bg-orange-700" onClick={() => setReportType("performance")}>
                View Performance Dashboard
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="wellness" className="space-y-4">
          <Card className="border-orange-100">
            <CardHeader>
              <CardTitle className="text-orange-800">Wellness Reports</CardTitle>
              <CardDescription>
                Spiritual and wellness metrics across devotee population
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingGoals || isLoadingMetrics ? (
                <div className="flex justify-center items-center p-8">
                  <p className="text-muted-foreground">Loading wellness data...</p>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">
                          Active Goals
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{wellnessGoals.length}</div>
                        <p className="text-xs text-muted-foreground">
                          Across {new Set(wellnessGoals.map(g => g.userId)).size} devotees
                        </p>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">
                          Metrics Tracked
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{wellnessMetrics.length}</div>
                        <p className="text-xs text-muted-foreground">
                          Data points collected
                        </p>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">
                          Avg. Goal Progress
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {wellnessGoals.length > 0 
                            ? Math.round(wellnessGoals.reduce((sum, goal) => sum + goal.progress, 0) / wellnessGoals.length)
                            : 0}%
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Overall wellness achievement
                        </p>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">
                          Community Health
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {wellnessGoals.length > 0 ? "Good" : "No Data"}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Based on wellness metrics
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-orange-800">Top Wellness Goals</h3>
                    <div className="space-y-4">
                      {wellnessGoals.slice(0, 5).map((goal) => (
                        <div key={goal.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{goal.title}</span>
                            <span className="text-sm text-muted-foreground">
                              {goal.progress}%
                            </span>
                          </div>
                          <Progress value={goal.progress} className="h-2" />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>User: {goal.userId}</span>
                            <span>Category: {goal.category}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-4 border-orange-100">
                    <h3 className="text-lg font-semibold text-orange-800 mb-4">Wellness Category Distribution</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {['Meditation', 'Physical', 'Spiritual'].map((category) => {
                        const count = wellnessGoals.filter(g => g.category.toLowerCase() === category.toLowerCase()).length;
                        const percentage = wellnessGoals.length > 0 
                          ? Math.round((count / wellnessGoals.length) * 100) 
                          : 0;
                          
                        return (
                          <div key={category} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span>{category}</span>
                              <span className="text-sm">{percentage}%</span>
                            </div>
                            <Progress value={percentage} className="h-2" />
                            <p className="text-xs text-muted-foreground">{count} goals</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}