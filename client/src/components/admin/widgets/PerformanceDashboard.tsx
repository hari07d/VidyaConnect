import { useQuery } from "@tanstack/react-query";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  ZAxis,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Treemap,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { 
  Users, 
  CreditCard, 
  TrendingUp, 
  Calendar, 
  Clock, 
  UserPlus, 
  UserCheck, 
  History, 
  Map, 
  MessageSquare,
  Activity,
  Share2,
  Heart,
  BarChart as BarChartIcon
} from "lucide-react";

// Define types for our analytics data
interface BookingData {
  date: string;
  count: number;
  revenue: number;
}

interface DonationData {
  date: string;
  amount: number;
  donorCount: number;
  type: string;
}

interface EventData {
  name: string;
  participants: number;
  completionRate: number;
  satisfaction: number;
}

interface DevoteeData {
  month: string;
  newDevotees: number;
  activeDevotees: number;
  retentionRate: number;
}

// Colors for charts
const COLORS = ['#EA580C', '#FB923C', '#FED7AA', '#FFEDD5'];

export function PerformanceDashboard() {
  const [timeRange, setTimeRange] = useState("week");

  // Fetch seva bookings data
  const { data: sevaBookings = [], isLoading: isLoadingBookings } = useQuery<BookingData[]>({
    queryKey: ["/api/analytics/seva-bookings", timeRange],
  });

  // Fetch donations data
  const { data: donations = [], isLoading: isLoadingDonations } = useQuery<DonationData[]>({
    queryKey: ["/api/analytics/donations", timeRange],
  });

  // Fetch event participation data
  const { data: events = [], isLoading: isLoadingEvents } = useQuery<EventData[]>({
    queryKey: ["/api/analytics/events", timeRange],
  });
  
  // Fetch devotee engagement data
  const { data: devoteeData = [], isLoading: isLoadingDevotees } = useQuery<DevoteeData[]>({
    queryKey: ["/api/analytics/devotees", timeRange],
  });

  // Calculate summary metrics
  const totalBookings = sevaBookings.reduce((sum, item) => sum + item.count, 0);
  const totalRevenue = sevaBookings.reduce((sum, item) => sum + item.revenue, 0);
  const totalDonations = donations.reduce((sum, item) => sum + item.amount, 0);
  const totalParticipants = events.reduce((sum, item) => sum + item.participants, 0);
  
  // Calculate trends (comparing the first and last data points)
  const bookingTrend = sevaBookings.length > 1 
    ? ((sevaBookings[sevaBookings.length - 1].count - sevaBookings[0].count) / sevaBookings[0].count * 100).toFixed(1)
    : "0";
  
  const donationTrend = donations.length > 1 
    ? ((donations[donations.length - 1].amount - donations[0].amount) / donations[0].amount * 100).toFixed(1)
    : "0";

  // Prepare data for donut chart
  const categoryData = [
    { name: "Puja", value: 35 },
    { name: "Prasad", value: 25 },
    { name: "Cleaning", value: 20 },
    { name: "Other", value: 20 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-orange-800">Performance Metrics</h2>
        <Select value={timeRange} onValueChange={setTimeRange}>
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-orange-100">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-orange-800">Total Seva Bookings</CardTitle>
              <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-orange-800" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBookings}</div>
            <div className="flex items-center mt-1">
              <Badge variant={Number(bookingTrend) >= 0 ? "default" : "destructive"} className={Number(bookingTrend) >= 0 ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}>
                <TrendingUp className="mr-1 h-3 w-3" />
                {bookingTrend}%
              </Badge>
              <span className="text-xs text-muted-foreground ml-2">vs. previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-orange-100">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-orange-800">Total Revenue</CardTitle>
              <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-orange-800" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</div>
            <div className="flex items-center mt-1">
              <Badge variant="outline" className="bg-orange-50 text-orange-800 border-orange-200">
                From Seva Bookings
              </Badge>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-orange-100">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-orange-800">Total Donations</CardTitle>
              <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-orange-800" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalDonations.toLocaleString()}</div>
            <div className="flex items-center mt-1">
              <Badge variant={Number(donationTrend) >= 0 ? "default" : "destructive"} className={Number(donationTrend) >= 0 ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}>
                <TrendingUp className="mr-1 h-3 w-3" />
                {donationTrend}%
              </Badge>
              <span className="text-xs text-muted-foreground ml-2">vs. previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-orange-100">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-orange-800">Event Participants</CardTitle>
              <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                <Users className="h-5 w-5 text-orange-800" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalParticipants}</div>
            <div className="flex items-center mt-1">
              <Badge variant="outline" className="bg-orange-50 text-orange-800 border-orange-200">
                <Clock className="mr-1 h-3 w-3" />
                {events.length} Events
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-orange-50 text-orange-700">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="seva">Seva Bookings</TabsTrigger>
          <TabsTrigger value="donations">Donations</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Seva Booking Trends</CardTitle>
                <CardDescription>Number of bookings over time</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={sevaBookings}>
                    <defs>
                      <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EA580C" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#EA580C" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="count" 
                      stroke="#EA580C" 
                      fillOpacity={1} 
                      fill="url(#colorCount)" 
                      name="Bookings"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Donation Statistics</CardTitle>
                <CardDescription>Total donations received over time</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={donations}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip />
                    <Legend />
                    <Bar 
                      dataKey="amount" 
                      fill="#EA580C" 
                      name="Amount (₹)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Seva Categories Distribution</CardTitle>
                <CardDescription>Breakdown of seva bookings by category</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      fill="#EA580C"
                      paddingAngle={5}
                      dataKey="value"
                      label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Event Participation</CardTitle>
                <CardDescription>Number of participants per event</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={events} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" stroke="#94A3B8" />
                    <YAxis dataKey="name" type="category" width={120} stroke="#94A3B8" />
                    <Tooltip />
                    <Legend />
                    <Bar 
                      dataKey="participants" 
                      fill="#EA580C" 
                      name="Participants"
                      radius={[0, 4, 4, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="seva" className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Seva Booking & Revenue Analysis</CardTitle>
                <CardDescription>
                  Comparison of booking count and revenue generated
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={sevaBookings}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis yAxisId="left" stroke="#94A3B8" />
                    <YAxis yAxisId="right" orientation="right" stroke="#FB923C" />
                    <Tooltip />
                    <Legend />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="count" 
                      stroke="#EA580C" 
                      name="Bookings"
                      strokeWidth={2}
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#FB923C" 
                      name="Revenue (₹)"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-orange-800">Booking by Time of Day</CardTitle>
                  <CardDescription>Distribution of bookings throughout the day</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[
                      { time: "Morning", count: 35 },
                      { time: "Afternoon", count: 28 },
                      { time: "Evening", count: 42 },
                      { time: "Night", count: 15 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="time" stroke="#94A3B8" />
                      <YAxis stroke="#94A3B8" />
                      <Tooltip />
                      <Bar 
                        dataKey="count" 
                        fill="#EA580C" 
                        name="Bookings"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-orange-800">Popular Seva Types</CardTitle>
                  <CardDescription>Most frequently booked seva categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#EA580C"
                        dataKey="value"
                        label={({name, value}) => `${name}: ${value}`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="donations" className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Donation Trends</CardTitle>
                <CardDescription>Analysis of donation patterns over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={donations}>
                    <defs>
                      <linearGradient id="colorDonations" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EA580C" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#EA580C" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="#EA580C" 
                      fillOpacity={1} 
                      fill="url(#colorDonations)" 
                      name="Amount (₹)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-orange-800">Donation Size Distribution</CardTitle>
                  <CardDescription>Breakdown of donations by amount range</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: "₹100-500", value: 45 },
                          { name: "₹501-2000", value: 30 },
                          { name: "₹2001-5000", value: 15 },
                          { name: "₹5000+", value: 10 }
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#EA580C"
                        dataKey="value"
                        label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-orange-800">Donation Growth Rate</CardTitle>
                  <CardDescription>Month-over-month growth in donations</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[
                      { month: "Jan", growth: 5.2 },
                      { month: "Feb", growth: 7.8 },
                      { month: "Mar", growth: 4.3 },
                      { month: "Apr", growth: 9.5 },
                      { month: "May", growth: 6.2 },
                      { month: "Jun", growth: 8.7 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="month" stroke="#94A3B8" />
                      <YAxis stroke="#94A3B8" />
                      <Tooltip />
                      <Bar 
                        dataKey="growth" 
                        fill="#EA580C" 
                        name="Growth (%)"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Event Participation Analysis</CardTitle>
                <CardDescription>Detailed breakdown of event attendance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={events}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip />
                    <Legend />
                    <Bar 
                      dataKey="participants" 
                      fill="#EA580C" 
                      name="Participants"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-orange-800">Event Popularity by Day of Week</CardTitle>
                  <CardDescription>Attendance patterns by weekday</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[
                      { day: "Mon", participants: 45 },
                      { day: "Tue", participants: 38 },
                      { day: "Wed", participants: 52 },
                      { day: "Thu", participants: 40 },
                      { day: "Fri", participants: 75 },
                      { day: "Sat", participants: 120 },
                      { day: "Sun", participants: 150 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="day" stroke="#94A3B8" />
                      <YAxis stroke="#94A3B8" />
                      <Tooltip />
                      <Bar 
                        dataKey="participants" 
                        fill="#EA580C" 
                        name="Participants"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-orange-800">Event Audience Demographics</CardTitle>
                  <CardDescription>Age distribution of event participants</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Under 18", value: 15 },
                          { name: "18-30", value: 30 },
                          { name: "31-50", value: 35 },
                          { name: "Over 50", value: 20 }
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#EA580C"
                        dataKey="value"
                        label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="engagement" className="space-y-6">
          {/* Engagement Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-orange-100">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-orange-800">New Devotees</CardTitle>
                  <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <UserPlus className="h-5 w-5 text-orange-800" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {devoteeData.reduce((sum, item) => sum + item.newDevotees, 0)}
                </div>
                <div className="flex items-center mt-1">
                  <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    12.5%
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-2">vs. previous period</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-orange-100">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-orange-800">Active Devotees</CardTitle>
                  <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <UserCheck className="h-5 w-5 text-orange-800" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {devoteeData.length > 0 ? devoteeData[devoteeData.length - 1].activeDevotees : 0}
                </div>
                <div className="flex items-center mt-1">
                  <Badge variant="outline" className="bg-orange-50 text-orange-800 border-orange-200">
                    Monthly active users
                  </Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-orange-100">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-orange-800">Retention Rate</CardTitle>
                  <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <History className="h-5 w-5 text-orange-800" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {devoteeData.length > 0 
                    ? Math.round(devoteeData.reduce((sum, item) => sum + item.retentionRate, 0) / devoteeData.length)
                    : 0}%
                </div>
                <div className="flex items-center mt-1">
                  <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    2.8%
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-2">vs. previous period</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-orange-100">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-orange-800">Engagement Score</CardTitle>
                  <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <Activity className="h-5 w-5 text-orange-800" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.4/10</div>
                <div className="flex items-center mt-1">
                  <Badge variant="outline" className="bg-orange-50 text-orange-800 border-orange-200">
                    Community health
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Devotee Growth & Activity Charts */}
          <div className="grid grid-cols-1 gap-6">
            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Devotee Growth & Retention</CardTitle>
                <CardDescription>Analysis of devotee acquisition and retention rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={devoteeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" stroke="#94A3B8" />
                    <YAxis yAxisId="left" stroke="#94A3B8" />
                    <YAxis yAxisId="right" orientation="right" stroke="#FB923C" />
                    <Tooltip />
                    <Legend />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="newDevotees" 
                      stroke="#EA580C" 
                      name="New Devotees"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="activeDevotees" 
                      stroke="#FB923C" 
                      name="Active Devotees"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="retentionRate" 
                      stroke="#22C55E" 
                      name="Retention Rate (%)"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-orange-800">Engagement by Age Group</CardTitle>
                  <CardDescription>Participation patterns across different age segments</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[
                      { age: "18-24", count: 42, percentage: 15 },
                      { age: "25-34", count: 78, percentage: 28 },
                      { age: "35-44", count: 65, percentage: 23 },
                      { age: "45-54", count: 52, percentage: 19 },
                      { age: "55+", count: 42, percentage: 15 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="age" stroke="#94A3B8" />
                      <YAxis yAxisId="left" stroke="#94A3B8" />
                      <YAxis yAxisId="right" orientation="right" stroke="#FB923C" />
                      <Tooltip />
                      <Legend />
                      <Bar 
                        yAxisId="left"
                        dataKey="count" 
                        fill="#EA580C" 
                        name="Devotee Count"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar 
                        yAxisId="right"
                        dataKey="percentage" 
                        fill="#FB923C" 
                        name="Percentage (%)"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="text-orange-800">Engagement Channel Mix</CardTitle>
                  <CardDescription>How devotees interact with the temple</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: "In-Person", value: 55 },
                          { name: "Online", value: 25 },
                          { name: "Mobile App", value: 12 },
                          { name: "Social Media", value: 8 }
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#EA580C"
                        dataKey="value"
                        label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {[...Array(4)].map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
            
            <Card className="border-orange-100">
              <CardHeader>
                <CardTitle className="text-orange-800">Devotee Activity Heatmap</CardTitle>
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
                  
                  {['Morning', 'Noon', 'Evening', 'Night'].map((time) => (
                    <div key={time} className="grid grid-cols-8 gap-1 mt-2">
                      <div className="text-muted-foreground text-sm">{time}</div>
                      {[...Array(7)].map((_, i) => {
                        // Calculate a value between 0 and 3 that represents activity level
                        const intensity = Math.floor(Math.random() * 4);
                        const bgClasses = [
                          'bg-orange-50', 'bg-orange-100', 
                          'bg-orange-200', 'bg-orange-300'
                        ];
                        const tooltipText = ['Low', 'Moderate', 'High', 'Very High'];
                        
                        return (
                          <div 
                            key={i} 
                            className={`h-10 rounded-md ${bgClasses[intensity]} flex items-center justify-center`}
                            title={`${tooltipText[intensity]} Activity`}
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
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}