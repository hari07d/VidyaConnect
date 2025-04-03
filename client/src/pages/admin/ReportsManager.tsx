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
import { 
  Download, 
  FileText, 
  PieChart, 
  BarChart as BarChartIcon, 
  LineChart as LineChartIcon, 
  Heart,
  Activity,
  Target,
  TrendingUp,
  Flower2,
  Dumbbell
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import WellnessDashboard from "@/components/wellness/WellnessDashboard";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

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

  interface WellnessGoal {
    id: number;
    userId: string;
    title: string;
    category: string;
    progress: number;
  }

  interface WellnessMetric {
    id: number;
    userId: string;
    type: string;
    value: number;
    date: string;
  }

  // Fetch wellness metrics for reporting
  const { data: wellnessMetrics = [], isLoading: isLoadingMetrics } = useQuery<WellnessMetric[]>({
    queryKey: ["/api/admin/wellness/metrics/all"],
  });

  // Fetch wellness goals for reporting
  const { data: wellnessGoals = [], isLoading: isLoadingGoals } = useQuery<WellnessGoal[]>({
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
            <CardContent>
              <div className="space-y-8">
                {/* Financial Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-orange-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Annual Revenue
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">₹15,642,500</div>
                      <p className="text-xs text-muted-foreground mt-1">
                        <span className="text-green-600">+12.5%</span> from previous year
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-orange-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Monthly Expenses
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">₹965,240</div>
                      <p className="text-xs text-muted-foreground mt-1">
                        <span className="text-red-600">+4.2%</span> from last month
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-orange-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Net Profit
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">₹3,950,700</div>
                      <p className="text-xs text-muted-foreground mt-1">
                        <span className="text-green-600">+8.3%</span> annual growth
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Revenue Breakdown Chart */}
                <Card className="border-orange-100">
                  <CardHeader>
                    <CardTitle className="text-lg text-orange-800">Revenue Breakdown</CardTitle>
                    <CardDescription>Sources of temple income over the past year</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[350px] flex items-center justify-center">
                      <PieChart className="h-80 w-80 text-orange-300" />
                      <div className="space-y-4 pl-8">
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-orange-600"></div>
                          <div>
                            <p className="font-medium">Donations</p>
                            <p className="text-sm text-muted-foreground">42% (₹6.57M)</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-orange-400"></div>
                          <div>
                            <p className="font-medium">Seva Bookings</p>
                            <p className="text-sm text-muted-foreground">28% (₹4.38M)</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-orange-300"></div>
                          <div>
                            <p className="font-medium">Event Fees</p>
                            <p className="text-sm text-muted-foreground">18% (₹2.82M)</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-orange-200"></div>
                          <div>
                            <p className="font-medium">Other Income</p>
                            <p className="text-sm text-muted-foreground">12% (₹1.88M)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Monthly Cash Flow */}
                <Card className="border-orange-100">
                  <CardHeader>
                    <CardTitle className="text-lg text-orange-800">Monthly Cash Flow</CardTitle>
                    <CardDescription>Income vs. Expenses (Last 12 Months)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[350px]">
                      <BarChartIcon className="h-full w-full text-orange-300 opacity-50" />
                      <div className="flex items-center justify-center py-4 space-x-4">
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-orange-600 mr-2"></div>
                          <span className="text-sm">Income</span>
                        </div>
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-slate-400 mr-2"></div>
                          <span className="text-sm">Expenses</span>
                        </div>
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                          <span className="text-sm">Net</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Financial Insights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-orange-100">
                    <CardHeader>
                      <CardTitle className="text-lg text-orange-800">Top Expense Categories</CardTitle>
                      <CardDescription>Where funds are being allocated</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { category: "Staff Salaries", amount: "₹325,000", percentage: 33.7 },
                          { category: "Maintenance", amount: "₹214,800", percentage: 22.3 },
                          { category: "Utilities", amount: "₹145,600", percentage: 15.1 },
                          { category: "Supplies", amount: "₹126,400", percentage: 13.1 },
                          { category: "Administrative", amount: "₹98,700", percentage: 10.2 },
                          { category: "Other", amount: "₹54,740", percentage: 5.7 }
                        ].map((item, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="font-medium">{item.category}</div>
                              <div className="text-sm text-muted-foreground">{item.amount}</div>
                            </div>
                            <div className="w-full h-2 bg-orange-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-orange-600 rounded-full" 
                                style={{ width: `${item.percentage}%` }}
                              ></div>
                            </div>
                            <div className="text-xs text-muted-foreground text-right">
                              {item.percentage}%
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-orange-100">
                    <CardHeader>
                      <CardTitle className="text-lg text-orange-800">Financial Metrics</CardTitle>
                      <CardDescription>Key performance indicators</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { 
                            metric: "Cost per Devotee", 
                            value: "₹285", 
                            trend: "+2.4%",
                            description: "Average maintenance cost per registered devotee"
                          },
                          { 
                            metric: "Operating Margin", 
                            value: "25.3%", 
                            trend: "+1.1%",
                            description: "Percentage of revenue remaining after operating costs"
                          },
                          { 
                            metric: "Donation Efficiency", 
                            value: "92.8%", 
                            trend: "-0.5%",
                            description: "Percentage of donations that directly fund initiatives"
                          },
                          { 
                            metric: "Revenue per Seva", 
                            value: "₹1,450", 
                            trend: "+3.7%",
                            description: "Average revenue generated per seva booking"
                          },
                          { 
                            metric: "Sustainability Index", 
                            value: "4.2/5", 
                            trend: "+0.3",
                            description: "Measure of financial sustainability (0-5 scale)"
                          }
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between items-start border-b border-orange-100 pb-2">
                            <div>
                              <div className="font-medium">{item.metric}</div>
                              <div className="text-xs text-muted-foreground mt-1">{item.description}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold">{item.value}</div>
                              <div className={`text-xs ${item.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'} mt-1`}>
                                {item.trend}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end">
                  <Button 
                    variant="outline" 
                    className="flex items-center gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
                    onClick={handleDownloadReport}
                  >
                    <Download className="h-4 w-4" />
                    Export Financial Report
                  </Button>
                </div>
              </div>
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
            <CardContent>
              <div className="space-y-8">
                {/* Engagement Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="border-orange-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Active Devotees
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">3,845</div>
                      <p className="text-xs text-muted-foreground mt-1">
                        <span className="text-green-600">+8.2%</span> from last month
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-orange-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Retention Rate
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">92.3%</div>
                      <p className="text-xs text-muted-foreground mt-1">
                        <span className="text-green-600">+1.5%</span> from last quarter
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-orange-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Avg. Participation
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">2.4</div>
                      <p className="text-xs text-muted-foreground mt-1">
                        <span className="text-muted-foreground">events per devotee monthly</span>
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-orange-100">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        New Registrations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">245</div>
                      <p className="text-xs text-muted-foreground mt-1">
                        <span className="text-orange-600">This month</span>
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Devotee Growth Trends */}
                <Card className="border-orange-100">
                  <CardHeader>
                    <CardTitle className="text-lg text-orange-800">Devotee Growth & Retention</CardTitle>
                    <CardDescription>Acquisition and retention trends over the past 12 months</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[350px]">
                      <LineChartIcon className="h-full w-full text-orange-300 opacity-50" />
                      <div className="flex items-center justify-center py-4 space-x-4">
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-orange-600 mr-2"></div>
                          <span className="text-sm">New Devotees</span>
                        </div>
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-orange-400 mr-2"></div>
                          <span className="text-sm">Active Devotees</span>
                        </div>
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                          <span className="text-sm">Retention %</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Age Distribution and Engagement Distribution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-orange-100">
                    <CardHeader>
                      <CardTitle className="text-lg text-orange-800">Age Distribution</CardTitle>
                      <CardDescription>Demographics of registered devotees</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] flex items-center justify-center">
                        <PieChart className="h-60 w-60 text-orange-300" />
                        <div className="space-y-3 pl-4">
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-600"></div>
                            <div>
                              <p className="text-sm">18-24 years (15%)</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-500"></div>
                            <div>
                              <p className="text-sm">25-34 years (28%)</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-400"></div>
                            <div>
                              <p className="text-sm">35-44 years (23%)</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-300"></div>
                            <div>
                              <p className="text-sm">45-54 years (19%)</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-200"></div>
                            <div>
                              <p className="text-sm">55+ years (15%)</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-orange-100">
                    <CardHeader>
                      <CardTitle className="text-lg text-orange-800">Engagement Distribution</CardTitle>
                      <CardDescription>How devotees interact with the temple</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] flex items-center justify-center">
                        <PieChart className="h-60 w-60 text-orange-300" />
                        <div className="space-y-3 pl-4">
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-600"></div>
                            <div>
                              <p className="text-sm">In-Person Visits (55%)</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-500"></div>
                            <div>
                              <p className="text-sm">Online Services (25%)</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-400"></div>
                            <div>
                              <p className="text-sm">Mobile App (12%)</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-orange-300"></div>
                            <div>
                              <p className="text-sm">Social Media (8%)</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Activity Heatmap */}
                <Card className="border-orange-100">
                  <CardHeader>
                    <CardTitle className="text-lg text-orange-800">Activity Heatmap</CardTitle>
                    <CardDescription>Time-of-day analysis for temple activities</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border border-orange-100 rounded-md">
                      <div className="grid grid-cols-8 gap-1 font-medium text-center">
                        <div className="text-muted-foreground"></div>
                        <div className="text-muted-foreground">Mon</div>
                        <div className="text-muted-foreground">Tue</div>
                        <div className="text-muted-foreground">Wed</div>
                        <div className="text-muted-foreground">Thu</div>
                        <div className="text-muted-foreground">Fri</div>
                        <div className="text-muted-foreground">Sat</div>
                        <div className="text-muted-foreground">Sun</div>
                      </div>
                      
                      {['Morning', 'Noon', 'Evening', 'Night'].map((time, timeIndex) => (
                        <div key={time} className="grid grid-cols-8 gap-1 mt-2">
                          <div className="text-muted-foreground text-sm">{time}</div>
                          {[...Array(7)].map((_, i) => {
                            // Define activity levels for a typical temple (high on weekends, mornings and evenings)
                            let intensity;
                            if ((i === 5 || i === 6) && (timeIndex === 0 || timeIndex === 2)) {
                              // Weekend mornings and evenings (very high)
                              intensity = 3;
                            } else if (timeIndex === 0 || timeIndex === 2) {
                              // Weekday mornings and evenings (moderate to high)
                              intensity = Math.min(2, i);
                            } else if (timeIndex === 3) {
                              // Night (low to moderate)
                              intensity = 0;
                            } else {
                              // Noon (moderate)
                              intensity = 1;
                            }
                            
                            const bgClasses = [
                              'bg-orange-50', 'bg-orange-100', 
                              'bg-orange-200', 'bg-orange-300'
                            ];
                            
                            return (
                              <div 
                                key={i} 
                                className={`h-10 rounded-md ${bgClasses[intensity]} flex items-center justify-center`}
                              >
                                <span className="text-xs font-medium text-orange-900">
                                  {intensity + 1}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      Activity intensity: 1 (Low) to 4 (Very High)
                    </p>
                  </CardContent>
                </Card>

                {/* Participation Metrics */}
                <Card className="border-orange-100">
                  <CardHeader>
                    <CardTitle className="text-lg text-orange-800">Participation Metrics</CardTitle>
                    <CardDescription>Key indicators of devotee engagement</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <h4 className="font-medium text-orange-800">Most Popular Activities</h4>
                        <div className="space-y-3">
                          {[
                            { name: "Morning Aarti", participation: 78 },
                            { name: "Bhagavad Gita Classes", participation: 65 },
                            { name: "Sunday Prasad", participation: 92 },
                            { name: "Festival Celebrations", participation: 88 },
                            { name: "Meditation Sessions", participation: 45 }
                          ].map((item, i) => (
                            <div key={i} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <div className="font-medium">{item.name}</div>
                                <div className="text-sm text-muted-foreground">{item.participation}%</div>
                              </div>
                              <div className="w-full h-2 bg-orange-100 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-orange-600 rounded-full" 
                                  style={{ width: `${item.participation}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="font-medium text-orange-800">Engagement Metrics</h4>
                        <div className="space-y-4">
                          {[
                            { 
                              metric: "Visit Frequency", 
                              value: "3.2 times/week", 
                              trend: "+0.5",
                              description: "Average temple visits per devotee per week"
                            },
                            { 
                              metric: "Session Duration", 
                              value: "68 minutes", 
                              trend: "+12 min",
                              description: "Average time spent during temple visits"
                            },
                            { 
                              metric: "Returning Rate", 
                              value: "87%", 
                              trend: "+2.3%",
                              description: "Percentage of devotees returning within 2 weeks"
                            },
                            { 
                              metric: "Event Completion", 
                              value: "91%", 
                              trend: "+1.7%",
                              description: "Percentage of devotees completing full events"
                            },
                            { 
                              metric: "Social Sharing", 
                              value: "22%", 
                              trend: "+5.1%",
                              description: "Devotees sharing temple activities on social media"
                            }
                          ].map((item, i) => (
                            <div key={i} className="flex justify-between items-start pb-2">
                              <div>
                                <div className="font-medium">{item.metric}</div>
                                <div className="text-xs text-muted-foreground mt-1">{item.description}</div>
                              </div>
                              <div className="text-right">
                                <div className="font-bold">{item.value}</div>
                                <div className="text-xs text-green-600 mt-1">
                                  {item.trend}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end">
                  <Button 
                    variant="outline" 
                    className="flex items-center gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
                    onClick={handleDownloadReport}
                  >
                    <Download className="h-4 w-4" />
                    Export Engagement Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="wellness" className="space-y-4">
          <Card className="border-orange-100">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-orange-800">Wellness Reports</CardTitle>
                  <CardDescription>
                    Spiritual and wellness metrics across devotee population
                  </CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
                  onClick={handleDownloadReport}
                >
                  <Download className="h-4 w-4" />
                  Export Metrics
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {isLoadingGoals || isLoadingMetrics ? (
                <div className="flex justify-center items-center p-8">
                  <Activity className="h-8 w-8 text-orange-600 animate-pulse mx-auto mb-2" />
                  <p className="text-muted-foreground">Loading wellness data...</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Summary Cards */}
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-orange-100">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-sm font-medium text-orange-800">
                            Active Goals
                          </CardTitle>
                          <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                            <Target className="h-4 w-4 text-orange-600" />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{wellnessGoals.length}</div>
                        <div className="flex items-center mt-1">
                          <Badge variant="outline" className="bg-orange-50 text-orange-800 border-orange-200">
                            {new Set(wellnessGoals.map(g => g.userId)).size} Devotees
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-orange-100">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-sm font-medium text-orange-800">
                            Metrics Tracked
                          </CardTitle>
                          <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                            <Activity className="h-4 w-4 text-orange-600" />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{wellnessMetrics.length}</div>
                        <div className="flex items-center mt-1">
                          <Badge variant="outline" className="bg-orange-50 text-orange-800 border-orange-200">
                            Data points collected
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-orange-100">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-sm font-medium text-orange-800">
                            Avg. Goal Progress
                          </CardTitle>
                          <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                            <TrendingUp className="h-4 w-4 text-orange-600" />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {wellnessGoals.length > 0 
                            ? Math.round(wellnessGoals.reduce((sum, goal) => sum + goal.progress, 0) / wellnessGoals.length)
                            : 0}%
                        </div>
                        <div className="flex items-center mt-1">
                          <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                            <TrendingUp className="mr-1 h-3 w-3" />
                            3.2%
                          </Badge>
                          <span className="text-xs text-muted-foreground ml-2">vs. last month</span>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-orange-100">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-sm font-medium text-orange-800">
                            Wellness Index
                          </CardTitle>
                          <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                            <Heart className="h-4 w-4 text-orange-600" />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {wellnessGoals.length > 0 ? "84/100" : "No Data"}
                        </div>
                        <div className="flex items-center mt-1">
                          <Badge variant="outline" className="bg-orange-50 text-orange-800 border-orange-200">
                            Community health score
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Wellness Distribution Charts */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border-orange-100">
                      <CardHeader>
                        <CardTitle className="text-orange-800">Goal Category Distribution</CardTitle>
                        <CardDescription>
                          Breakdown of wellness goals by category
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-2">
                        <div className="h-[300px] flex items-center justify-center">
                          <PieChart className="h-56 w-56 text-orange-300" />
                          <div className="space-y-4 pl-8">
                            {['Meditation', 'Physical', 'Spiritual', 'Mental', 'Nutritional'].map((category, index) => {
                              const count = wellnessGoals.filter(g => 
                                g.category.toLowerCase() === category.toLowerCase()
                              ).length;
                              const percentage = wellnessGoals.length > 0 
                                ? Math.round((count / wellnessGoals.length) * 100) 
                                : 0;
                                
                              const colors = ['bg-orange-600', 'bg-orange-500', 'bg-orange-400', 'bg-orange-300', 'bg-orange-200'];
                              
                              return (
                                <div key={category} className="flex items-center gap-2">
                                  <div className={`h-4 w-4 rounded-full ${colors[index % colors.length]}`}></div>
                                  <div>
                                    <p className="font-medium">{category}</p>
                                    <p className="text-sm text-muted-foreground">{percentage}% ({count})</p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-orange-100">
                      <CardHeader>
                        <CardTitle className="text-orange-800">Goal Completion Rates</CardTitle>
                        <CardDescription>
                          Progress distribution across different goal types
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6 pt-4">
                        {['Meditation', 'Physical', 'Spiritual'].map((category) => {
                          const categoryGoals = wellnessGoals.filter(g => 
                            g.category.toLowerCase() === category.toLowerCase()
                          );
                          
                          const avgProgress = categoryGoals.length > 0 
                            ? Math.round(categoryGoals.reduce((sum, goal) => sum + goal.progress, 0) / categoryGoals.length) 
                            : 0;
                            
                          return (
                            <div key={category} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="font-medium text-sm">{category}</span>
                                <span className="text-sm font-semibold text-orange-800">{avgProgress}%</span>
                              </div>
                              <Progress value={avgProgress} className="h-2 bg-orange-100" />
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{categoryGoals.length} goals</span>
                                <span>
                                  {categoryGoals.filter(g => g.progress >= 80).length} near completion
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Top Wellness Goals */}
                  <Card className="border-orange-100">
                    <CardHeader>
                      <CardTitle className="text-orange-800">Top Wellness Goals</CardTitle>
                      <CardDescription>
                        Most popular and highest-performing wellness initiatives
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {wellnessGoals.slice(0, 5).map((goal) => (
                          <div key={goal.id} className="space-y-2 border-b border-orange-100 pb-4 last:border-0">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                                  {goal.category.toLowerCase() === 'meditation' ? (
                                    <Flower2 className="h-4 w-4 text-orange-600" />
                                  ) : goal.category.toLowerCase() === 'physical' ? (
                                    <Dumbbell className="h-4 w-4 text-orange-600" />
                                  ) : (
                                    <Heart className="h-4 w-4 text-orange-600" />
                                  )}
                                </div>
                                <div>
                                  <span className="font-medium block">{goal.title}</span>
                                  <span className="text-xs text-muted-foreground">User: {goal.userId}</span>
                                </div>
                              </div>
                              <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                                {goal.category}
                              </Badge>
                            </div>
                            <div className="pl-10">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-muted-foreground">Progress</span>
                                <span className="text-xs font-medium">{goal.progress}%</span>
                              </div>
                              <Progress value={goal.progress} className="h-2 bg-orange-100" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Wellness Demographics */}
                  <Card className="border-orange-100">
                    <CardHeader>
                      <CardTitle className="text-orange-800">Devotee Wellness Participation</CardTitle>
                      <CardDescription>
                        Analysis of wellness program adoption across demographics
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="font-medium text-sm">Participation by Age Group</h4>
                          <div className="space-y-3">
                            {[
                              { group: "18-30", percentage: 68 },
                              { group: "31-45", percentage: 82 },
                              { group: "46-60", percentage: 75 },
                              { group: "60+", percentage: 62 }
                            ].map((item) => (
                              <div key={item.group} className="space-y-1">
                                <div className="flex justify-between items-center text-sm">
                                  <span>{item.group}</span>
                                  <span>{item.percentage}%</span>
                                </div>
                                <div className="w-full h-2 bg-orange-100 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-orange-600 rounded-full" 
                                    style={{ width: `${item.percentage}%` }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <h4 className="font-medium text-sm">Top Wellness Activities</h4>
                          <div className="space-y-3">
                            {[
                              { activity: "Daily Meditation", count: 215 },
                              { activity: "Yoga Practice", count: 187 },
                              { activity: "Spiritual Reading", count: 156 },
                              { activity: "Mindful Eating", count: 134 },
                              { activity: "Temple Visits", count: 128 }
                            ].map((item, i) => (
                              <div key={i} className="flex justify-between items-center text-sm pb-2 border-b border-orange-100 last:border-0">
                                <span>{item.activity}</span>
                                <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                                  {item.count} participants
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}