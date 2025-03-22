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
import { Download } from "lucide-react";

export default function ReportsManager() {
  const { toast } = useToast();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-orange-800">Performance Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Track temple activities and engagement metrics
          </p>
        </div>
        <Button 
          variant="outline" 
          className="flex items-center gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
          onClick={() => {
            toast({
              title: "Coming Soon",
              description: "Report download feature will be available soon.",
            });
          }}
        >
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      <div className="grid gap-6">
        <Card className="border-orange-100">
          <CardHeader>
            <CardTitle className="text-orange-800">Performance Overview</CardTitle>
            <CardDescription>
              View and analyze temple metrics and engagement data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PerformanceDashboard />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}