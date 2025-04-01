import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import type { WellnessGoal, WellnessMetric } from "@shared/schema";
import { 
  Heart, 
  Brain, 
  Dumbbell, 
  Flower2, 
  Target,
  TrendingUp,
  Calendar,
  Activity,
  Clock,
  Users
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

// Define colors for charts
const COLORS = ['#EA580C', '#FB923C', '#FED7AA', '#FFEDD5', '#7DD3FC', '#06B6D4', '#0E7490'];

// Generate sample metrics data for visualization
const generateTimeSeriesData = (metric: string, days: number = 30) => {
  const data = [];
  const today = new Date();
  const startValue = Math.floor(Math.random() * 30) + 50; // Starting value between 50-80

  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - (days - i - 1));
    
    // Create a slight upward trend with some randomness
    const value = Math.min(100, Math.max(0, startValue + (i * 0.5) + (Math.random() * 10 - 5)));
    
    data.push({
      date: date.toISOString().split('T')[0],
      [metric]: Math.round(value * 10) / 10,
    });
  }
  
  return data;
};

export default function WellnessDashboard({ userId }: { userId: string }) {
  const [timeRange, setTimeRange] = useState<'week'|'month'|'year'>('month');
  
  // Generate sample metrics data for visualization
  const meditationData = generateTimeSeriesData('meditation', timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365);
  const mentalPeaceData = generateTimeSeriesData('mentalPeace', timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365);
  const physicalHealthData = generateTimeSeriesData('physicalHealth', timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365);
  const physicalActivityData = generateTimeSeriesData('physicalActivity', timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365);
  
  const radarData = [
    { category: 'Meditation', value: 89, fullMark: 100 },
    { category: 'Mental Peace', value: 92, fullMark: 100 },
    { category: 'Physical Health', value: 85, fullMark: 100 },
    { category: 'Physical Activity', value: 78, fullMark: 100 },
    { category: 'Nutrition', value: 82, fullMark: 100 },
    { category: 'Sleep', value: 75, fullMark: 100 },
  ];
  
  // Combined data for area chart
  const combinedData = meditationData.map((item, index) => ({
    date: item.date,
    meditation: item.meditation,
    mentalPeace: mentalPeaceData[index].mentalPeace,
    physicalHealth: physicalHealthData[index].physicalHealth,
    physicalActivity: physicalActivityData[index].physicalActivity,
  }));
  
  const { data: metrics, isLoading: isLoadingMetrics } = useQuery<WellnessMetric[]>({
    queryKey: [`/api/wellness/metrics/${userId}`, timeRange],
  });

  const { data: goals = [], isLoading: isLoadingGoals } = useQuery<WellnessGoal[]>({
    queryKey: [`/api/wellness/goals/${userId}`],
  });

  if (isLoadingMetrics || isLoadingGoals) {
    return <div className="flex justify-center p-12">
      <div className="text-center space-y-4">
        <Activity className="h-8 w-8 text-orange-600 animate-pulse mx-auto" />
        <p className="text-muted-foreground">Loading wellness data...</p>
      </div>
    </div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-orange-800">Wellness Journey</h2>
          <p className="text-muted-foreground">
            Track your spiritual and physical well-being
          </p>
        </div>
        <Select value={timeRange} onValueChange={(value: 'week' | 'month' | 'year') => setTimeRange(value)}>
          <SelectTrigger className="w-[180px] border-orange-200">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Last Week</SelectItem>
            <SelectItem value="month">Last Month</SelectItem>
            <SelectItem value="year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="bg-orange-50 text-orange-700">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-orange-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">
                  Meditation Score
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <Flower2 className="h-4 w-4 text-orange-800" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">89%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    2.5%
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-2">vs. last week</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">
                  Mental Peace
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <Brain className="h-4 w-4 text-orange-800" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">92%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    4.1%
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-2">vs. last week</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">
                  Physical Health
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <Heart className="h-4 w-4 text-orange-800" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    1.2%
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-2">vs. last week</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">
                  Physical Activity
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <Dumbbell className="h-4 w-4 text-orange-800" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">78%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    0.8%
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-2">vs. last week</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Wellness Balance</CardTitle>
                <CardDescription>
                  Your holistic wellness rating across different dimensions
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <PolarAngleAxis dataKey="category" stroke="#94A3B8" />
                    <PolarRadiusAxis stroke="#94A3B8" />
                    <Radar 
                      name="Wellness" 
                      dataKey="value" 
                      stroke="#EA580C" 
                      fill="#EA580C" 
                      fillOpacity={0.5} 
                    />
                    <Tooltip />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Recent Progress</CardTitle>
                <CardDescription>
                  Your wellness trends over the past {timeRange === 'week' ? '7 days' : timeRange === 'month' ? '30 days' : '12 months'}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={combinedData.slice(-7)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="meditation" 
                      stroke="#EA580C" 
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="mentalPeace" 
                      stroke="#FB923C" 
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="physicalHealth" 
                      stroke="#0EA5E9"
                      strokeWidth={2} 
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="physicalActivity" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          <Card className="border-orange-100">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-orange-800">Wellness Goals</CardTitle>
                <Button className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700">
                  <Target className="h-4 w-4" />
                  Add Goal
                </Button>
              </div>
              <CardDescription>
                Track your progress towards wellness goals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {goals.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    <Target className="h-12 w-12 mx-auto text-muted-foreground opacity-20 mb-2" />
                    <p>No wellness goals yet. Create your first goal to start tracking.</p>
                  </div>
                ) : (
                  goals.map((goal) => (
                    <div key={goal.id} className="space-y-3 border-b pb-4 last:border-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-medium text-lg">{goal.title}</span>
                          <Badge className="ml-2 bg-orange-100 text-orange-800 hover:bg-orange-100">
                            {goal.category}
                          </Badge>
                        </div>
                        <span className="text-md font-semibold text-orange-800">
                          {goal.progress}%
                        </span>
                      </div>
                      <Progress value={goal.progress} className="h-2 bg-orange-100" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Current: {goal.currentValue}</span>
                        <span>Target: {goal.targetValue}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {goal.description}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t border-orange-100 px-6 py-4">
              <div className="text-sm text-muted-foreground">
                <Calendar className="inline h-4 w-4 mr-1 -mt-0.5" /> 
                Last updated: {new Date().toLocaleDateString()}
              </div>
              <Button variant="outline" className="border-orange-200 text-orange-800">
                View History
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Meditation Progress</CardTitle>
                <CardDescription>
                  Your meditation practice trends over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={meditationData}>
                    <defs>
                      <linearGradient id="colorMeditation" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EA580C" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#EA580C" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="meditation" 
                      stroke="#EA580C" 
                      fillOpacity={1} 
                      fill="url(#colorMeditation)" 
                      name="Meditation Score"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Mental Peace</CardTitle>
                <CardDescription>
                  Changes in your mental peace levels
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mentalPeaceData}>
                    <defs>
                      <linearGradient id="colorMental" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FB923C" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#FB923C" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="mentalPeace" 
                      stroke="#FB923C" 
                      fillOpacity={1} 
                      fill="url(#colorMental)" 
                      name="Mental Peace Score"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Physical Health</CardTitle>
                <CardDescription>
                  Your physical health indicators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={physicalHealthData}>
                    <defs>
                      <linearGradient id="colorPhysical" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="physicalHealth" 
                      stroke="#0EA5E9" 
                      fillOpacity={1} 
                      fill="url(#colorPhysical)" 
                      name="Physical Health Score"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Physical Activity</CardTitle>
                <CardDescription>
                  Your activity and exercise levels
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={physicalActivityData}>
                    <defs>
                      <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="physicalActivity" 
                      stroke="#10B981" 
                      fillOpacity={1} 
                      fill="url(#colorActivity)" 
                      name="Physical Activity Score"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="progress" className="space-y-4">
          <Card className="border-orange-100">
            <CardHeader>
              <CardTitle className="text-orange-800">Wellness Journey Overview</CardTitle>
              <CardDescription>
                Your holistic wellness progress over {timeRange === 'week' ? 'the last week' : timeRange === 'month' ? 'the last month' : 'the last year'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={combinedData}>
                  <defs>
                    <linearGradient id="colorMed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EA580C" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#EA580C" stopOpacity={0.05}/>
                    </linearGradient>
                    <linearGradient id="colorMP" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FB923C" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#FB923C" stopOpacity={0.05}/>
                    </linearGradient>
                    <linearGradient id="colorPH" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0.05}/>
                    </linearGradient>
                    <linearGradient id="colorPA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="date" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="meditation" 
                    stroke="#EA580C" 
                    fillOpacity={1} 
                    fill="url(#colorMed)" 
                    name="Meditation"
                    strokeWidth={2}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="mentalPeace" 
                    stroke="#FB923C" 
                    fillOpacity={1} 
                    fill="url(#colorMP)" 
                    name="Mental Peace"
                    strokeWidth={2}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="physicalHealth" 
                    stroke="#0EA5E9" 
                    fillOpacity={1} 
                    fill="url(#colorPH)" 
                    name="Physical Health"
                    strokeWidth={2}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="physicalActivity" 
                    stroke="#10B981" 
                    fillOpacity={1} 
                    fill="url(#colorPA)" 
                    name="Physical Activity"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-orange-100">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">
                  Goal Completion Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">67%</div>
                <p className="text-xs text-muted-foreground">
                  Based on your completed vs. active goals
                </p>
                <div className="mt-4">
                  <Progress value={67} className="h-2 bg-orange-100" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">
                  Wellness Streak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">14 days</div>
                <p className="text-xs text-muted-foreground">
                  You've been consistent for two weeks!
                </p>
                <div className="mt-2 flex justify-start gap-1">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="h-2 w-4 rounded-sm bg-orange-600"
                    />
                  ))}
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div 
                      key={i + 7} 
                      className="h-2 w-4 rounded-sm bg-orange-300"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">
                  Overall Wellness Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">86/100</div>
                <p className="text-xs text-muted-foreground">
                  In the top 15% of all devotees
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <Users className="h-4 w-4 text-orange-800" />
                  <div className="h-2 w-full bg-orange-100 rounded-full">
                    <div className="h-2 bg-orange-600 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}