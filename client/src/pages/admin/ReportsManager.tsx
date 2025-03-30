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
import { Download, FileText, PieChart, BarChart as BarChartIcon, LineChart as LineChartIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ReportsManager() {
  const { toast } = useToast();
  const [reportType, setReportType] = useState<"performance" | "financial" | "engagement">("performance");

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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-orange-800">Performance Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Track temple activities and engagement metrics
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
      </Tabs>
    </div>
  );
}