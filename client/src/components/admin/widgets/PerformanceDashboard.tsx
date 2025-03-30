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
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Users, CreditCard, TrendingUp, Calendar, Clock } from "lucide-react";

// Define types for our analytics data
interface AnalyticsData {
  date: string;
  count: number;
  value: number;
}

interface CategoryData {
  name: string;
  count: number;
  revenue: number;
}

interface DevoteeAnalytics {
  totalDevotees: number;
  ageGroups: Array<{name: string, value: number}>;
  genderDistribution: Array<{name: string, value: number}>;
  regionDistribution: Array<{name: string, value: number}>;
}

// Colors for charts
const COLORS = ['#EA580C', '#FB923C', '#FED7AA', '#FFEDD5'];

export function PerformanceDashboard() {
  const [timeRange, setTimeRange] = useState("week");

  // Fetch seva bookings data
  const { data: sevaBookings = [], isLoading: isLoadingBookings } = useQuery<AnalyticsData[]>({
    queryKey: ["/api/analytics/seva-bookings", timeRange],
  });

  // Fetch donations data
  const { data: donations = [], isLoading: isLoadingDonations } = useQuery<AnalyticsData[]>({
    queryKey: ["/api/analytics/donations", timeRange],
  });

  // Fetch event participation data
  const { data: events = [], isLoading: isLoadingEvents } = useQuery<AnalyticsData[]>({
    queryKey: ["/api/analytics/events", timeRange],
  });
  
  // Fetch seva category distribution
  const { data: categoryDistribution = [] } = useQuery<CategoryData[]>({
    queryKey: ["/api/analytics/category-distribution"],
  });
  
  // Fetch devotee analytics
  const { data: devoteeAnalytics } = useQuery<DevoteeAnalytics>({
    queryKey: ["/api/analytics/devotees"],
  });

  // Calculate summary metrics
  const totalBookings = sevaBookings.reduce((sum, item) => sum + item.count, 0);
  const totalRevenue = sevaBookings.reduce((sum, item) => sum + item.value, 0);
  const totalDonations = donations.reduce((sum, item) => sum + item.value, 0);
  const totalEvents = events.reduce((sum, item) => sum + item.count, 0);
  const totalParticipants = totalEvents;
  
  // Calculate trends (comparing the first and last data points)
  const bookingTrend = sevaBookings.length > 1 
    ? ((sevaBookings[sevaBookings.length - 1].count - sevaBookings[0].count) / Math.max(1, sevaBookings[0].count) * 100).toFixed(1)
    : "0";
  
  const donationTrend = donations.length > 1 
    ? ((donations[donations.length - 1].value - donations[0].value) / Math.max(1, donations[0].value) * 100).toFixed(1)
    : "0";

  // Prepare data for donut chart
  const categoryData = categoryDistribution.length > 0 
    ? categoryDistribution.map(cat => ({ name: cat.name, value: cat.count }))
    : [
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
                      dataKey="value" 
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
                      dataKey="count" 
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
                      dataKey="value" 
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
                      dataKey="count" 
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
                      { name: "Mon", value: 45 },
                      { name: "Tue", value: 38 },
                      { name: "Wed", value: 52 },
                      { name: "Thu", value: 40 },
                      { name: "Fri", value: 75 },
                      { name: "Sat", value: 120 },
                      { name: "Sun", value: 150 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="name" stroke="#94A3B8" />
                      <YAxis stroke="#94A3B8" />
                      <Tooltip />
                      <Bar 
                        dataKey="value" 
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
      </Tabs>
    </div>
  );
}