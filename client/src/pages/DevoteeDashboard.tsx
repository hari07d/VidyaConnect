import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Calendar as CalendarIcon, Edit, Eye, FileText, Gift, Heart, Home, Plus, Sparkles, Target, User } from "lucide-react";
import { Link } from "wouter";

// Types for dashboard components
interface SpiritualActivity {
  id: number;
  title: string;
  description: string;
  completionPercentage: number;
  lastUpdated: string;
  nextMilestone: string;
}

interface UpcomingEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  venue: string;
  attending: boolean;
}

interface SevaBooking {
  id: number;
  sevaName: string;
  sevaDate: string;
  sevaTime: string;
  status: string;
  paymentStatus: string;
}

interface Donation {
  id: number;
  amount: string;
  date: string;
  purpose: string;
  status: string;
}

interface JourneyMilestone {
  id: number;
  title: string;
  description: string;
  achievedDate: string;
  rewardPoints: number;
}

// Sample data for demonstration
const sampleActivities: SpiritualActivity[] = [
  {
    id: 1,
    title: "Daily Bhagavad Gita Reading",
    description: "Reading one shloka daily with commentary",
    completionPercentage: 78,
    lastUpdated: "2025-04-25",
    nextMilestone: "Complete Chapter 9"
  },
  {
    id: 2,
    title: "Mantra Meditation",
    description: "Daily japa meditation practice",
    completionPercentage: 65,
    lastUpdated: "2025-04-26",
    nextMilestone: "Reach 108 rounds"
  },
  {
    id: 3,
    title: "Temple Visits",
    description: "Regular visits to temple for darshan",
    completionPercentage: 42,
    lastUpdated: "2025-04-24",
    nextMilestone: "Complete 12 consecutive weeks"
  }
];

const sampleEvents: UpcomingEvent[] = [
  {
    id: 1,
    title: "Navaratri Celebrations",
    date: "2025-05-03",
    time: "6:00 PM - 9:00 PM",
    venue: "Main Temple Hall",
    attending: true
  },
  {
    id: 2,
    title: "Vedanta Class",
    date: "2025-04-30",
    time: "7:00 PM - 8:30 PM",
    venue: "Lecture Hall 2",
    attending: false
  },
  {
    id: 3,
    title: "Bhajan Evening",
    date: "2025-05-01",
    time: "6:30 PM - 8:00 PM",
    venue: "Music Pavilion",
    attending: true
  }
];

const sampleSevas: SevaBooking[] = [
  {
    id: 1,
    sevaName: "Abhishekam",
    sevaDate: "2025-05-10",
    sevaTime: "9:00 AM",
    status: "Confirmed",
    paymentStatus: "Paid"
  },
  {
    id: 2,
    sevaName: "Annadana",
    sevaDate: "2025-05-15",
    sevaTime: "12:00 PM",
    status: "Pending",
    paymentStatus: "Due"
  }
];

const sampleDonations: Donation[] = [
  {
    id: 1,
    amount: "₹1,001",
    date: "2025-04-15",
    purpose: "Temple Maintenance",
    status: "Completed"
  },
  {
    id: 2,
    amount: "₹5,000",
    date: "2025-03-22",
    purpose: "Education Fund",
    status: "Completed"
  }
];

const sampleMilestones: JourneyMilestone[] = [
  {
    id: 1,
    title: "First Temple Visit",
    description: "Completed your first visit to Poornaprajna Vidyapeetha",
    achievedDate: "2025-02-10",
    rewardPoints: 50
  },
  {
    id: 2,
    title: "Sanskrit Beginner",
    description: "Completed basic Sanskrit learning module",
    achievedDate: "2025-03-15",
    rewardPoints: 100
  },
  {
    id: 3,
    title: "Seva Volunteer",
    description: "Participated in temple cleaning seva",
    achievedDate: "2025-04-01",
    rewardPoints: 75
  }
];

// Helper component for spiritual progress cards
const SpiritualProgressCard = ({ activity }: { activity: SpiritualActivity }) => (
  <Card className="mb-4 overflow-hidden border-l-4 border-l-primary">
    <CardHeader className="pb-2">
      <div className="flex justify-between items-start">
        <CardTitle className="text-lg">{activity.title}</CardTitle>
        <Button variant="ghost" size="icon">
          <Edit className="h-4 w-4" />
        </Button>
      </div>
      <CardDescription>{activity.description}</CardDescription>
    </CardHeader>
    <CardContent className="pb-2">
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Progress</span>
          <span className="font-medium">{activity.completionPercentage}%</span>
        </div>
        <Progress value={activity.completionPercentage} className="h-2" />
      </div>
    </CardContent>
    <CardFooter className="pt-0 text-xs text-muted-foreground">
      <div className="w-full flex flex-col gap-1">
        <div className="flex justify-between w-full">
          <span>Last updated: {activity.lastUpdated}</span>
          <span>Next milestone: {activity.nextMilestone}</span>
        </div>
      </div>
    </CardFooter>
  </Card>
);

// Helper component for event cards
const EventCard = ({ event }: { event: UpcomingEvent }) => (
  <Card className="mb-3 overflow-hidden">
    <CardHeader className="pb-2 pt-4">
      <div className="flex justify-between">
        <CardTitle className="text-base">{event.title}</CardTitle>
        <Badge variant={event.attending ? "default" : "outline"}>
          {event.attending ? "Attending" : "Not Attending"}
        </Badge>
      </div>
    </CardHeader>
    <CardContent className="pb-3 pt-0">
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span>{event.time}</span>
        </div>
        <div className="flex items-center gap-2 col-span-2">
          <Home className="h-4 w-4 text-muted-foreground" />
          <span>{event.venue}</span>
        </div>
      </div>
    </CardContent>
    <CardFooter className="pt-0">
      <div className="flex gap-2 w-full">
        <Button variant="outline" size="sm" className="w-full">
          {event.attending ? "Cancel" : "Attend"}
        </Button>
        <Button variant="ghost" size="sm" className="w-1/3">
          <Eye className="h-4 w-4" />
        </Button>
      </div>
    </CardFooter>
  </Card>
);

// Missing icon component - adding it here
const Clock = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

// Main component
const DevoteeDashboard = () => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(new Date());

  // Fetch devotee data
  const { data: devoteeData, isLoading } = useQuery({
    queryKey: ["/api/devotee/profile"],
    retry: false,
  });

  // This would come from the backend in a real application
  const totalPoints = sampleMilestones.reduce((sum, milestone) => sum + milestone.rewardPoints, 0);

  return (
    <div className="container max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6">
        {/* Welcome Section */}
        <section className="flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-shrink-0">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
              <AvatarImage src="/devotee-profile.jpg" alt="Devotee" />
              <AvatarFallback className="text-4xl">
                D
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="flex-grow text-center md:text-left">
            <h1 className="text-3xl font-bold">
              Welcome, Devotee
            </h1>
            <p className="text-muted-foreground mt-1">
              Your spiritual journey dashboard
            </p>
            <div className="mt-2 flex flex-wrap gap-2 justify-center md:justify-start">
              <Badge variant="secondary" className="px-3 py-1">
                <Sparkles className="mr-1 h-3 w-3" />
                <span>{totalPoints} Points</span>
              </Badge>
              <Badge variant="outline" className="px-3 py-1">
                <Target className="mr-1 h-3 w-3" />
                <span>Level 3</span>
              </Badge>
              <Badge variant="outline" className="px-3 py-1">
                <Heart className="mr-1 h-3 w-3" />
                <span>Bhakti Path</span>
              </Badge>
            </div>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <Button variant="outline" className="flex gap-2">
              <User className="h-4 w-4" />
              Edit Profile
            </Button>
            <Button variant="default" className="flex gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </Button>
          </div>
        </section>

        <Separator />

        {/* Main Dashboard Content */}
        <section>
          <Tabs defaultValue="spiritual" className="w-full">
            <TabsList className="mb-4 flex flex-wrap h-auto p-1">
              <TabsTrigger value="spiritual" className="py-2 flex gap-2">
                <Sparkles className="h-4 w-4" />
                Spiritual Progress
              </TabsTrigger>
              <TabsTrigger value="events" className="py-2 flex gap-2">
                <CalendarIcon className="h-4 w-4" />
                Events & Programs
              </TabsTrigger>
              <TabsTrigger value="seva" className="py-2 flex gap-2">
                <Heart className="h-4 w-4" />
                Seva & Donations
              </TabsTrigger>
              <TabsTrigger value="journey" className="py-2 flex gap-2">
                <Target className="h-4 w-4" />
                My Journey
              </TabsTrigger>
            </TabsList>

            {/* Spiritual Progress Tab */}
            <TabsContent value="spiritual" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold">
                      My Spiritual Activities
                    </h2>
                    <Button size="sm" className="flex gap-2">
                      <Plus className="h-4 w-4" />
                      Add Activity
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {sampleActivities.map(activity => (
                      <SpiritualProgressCard key={activity.id} activity={activity} />
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">
                    Daily Inspiration
                  </h2>
                  
                  <Card className="overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/10 z-0"></div>
                    <CardHeader className="pb-2 relative z-10">
                      <CardTitle className="text-lg">
                        Bhagavad Gita - Verse of the Day
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <blockquote className="border-l-4 border-primary pl-4 italic">
                        "Whatever action is performed by a great man, common men follow in his footsteps. And whatever standards he sets by exemplary acts, all the world pursues."
                      </blockquote>
                      <p className="text-sm mt-2 font-semibold">— Bhagavad Gita 3.21</p>
                    </CardContent>
                    <CardFooter className="pt-0 relative z-10">
                      <Button variant="outline" className="w-full">
                        <FileText className="mr-2 h-4 w-4" />
                        Read Commentary
                      </Button>
                    </CardFooter>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        Total Spiritual Hours
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4">
                        <div className="bg-primary/10 rounded-full p-3">
                          <Sparkles className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-3xl font-bold">128</p>
                          <p className="text-sm text-muted-foreground">
                            Hours this month
                          </p>
                        </div>
                      </div>
                      <Progress value={75} className="mt-4 h-2" />
                      <p className="text-xs text-muted-foreground mt-1">
                        75% of your monthly goal
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Events Tab */}
            <TabsContent value="events" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">
                    Calendar
                  </h2>
                  <Card>
                    <CardContent className="pt-6">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border"
                      />
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Plus className="mr-2 h-4 w-4" />
                        Register for New Event
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        View Temple Calendar
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Bell className="mr-2 h-4 w-4" />
                        Set Event Reminders
                      </Button>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold">
                      Upcoming Events
                    </h2>
                    <Link href="/events">
                      <Button variant="link" className="gap-1">
                        View All
                      </Button>
                    </Link>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sampleEvents.map(event => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                  
                  <h2 className="text-xl font-semibold mt-6">
                    Recommended Programs
                  </h2>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle>
                        Vedanta Retreat
                      </CardTitle>
                      <CardDescription>
                        A 3-day immersive spiritual retreat
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Based on your spiritual interests, we recommend this upcoming retreat focused on Vedantic teachings and meditation practices.
                      </p>
                      <div className="mt-2 flex gap-2">
                        <Badge>May 20-22, 2025</Badge>
                        <Badge variant="outline">Limited Seats</Badge>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full">
                        Learn More & Register
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Seva & Donations Tab */}
            <TabsContent value="seva" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold">
                      My Seva Bookings
                    </h2>
                    <Link href="/seva-booking">
                      <Button variant="default" className="flex gap-2">
                        <Plus className="h-4 w-4" />
                        Book New Seva
                      </Button>
                    </Link>
                  </div>
                  
                  {sampleSevas.length > 0 ? (
                    <div className="rounded-lg border overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-muted">
                          <tr>
                            <th className="text-left p-3 text-sm font-medium">
                              Seva Name
                            </th>
                            <th className="text-left p-3 text-sm font-medium">
                              Date & Time
                            </th>
                            <th className="text-left p-3 text-sm font-medium">
                              Status
                            </th>
                            <th className="text-left p-3 text-sm font-medium">
                              Payment
                            </th>
                            <th className="text-right p-3 text-sm font-medium">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {sampleSevas.map((seva) => (
                            <tr key={seva.id}>
                              <td className="p-3">{seva.sevaName}</td>
                              <td className="p-3">
                                {seva.sevaDate} <br />
                                <span className="text-sm text-muted-foreground">{seva.sevaTime}</span>
                              </td>
                              <td className="p-3">
                                <Badge variant={seva.status === "Confirmed" ? "default" : "outline"}>
                                  {seva.status}
                                </Badge>
                              </td>
                              <td className="p-3">
                                <Badge variant={seva.paymentStatus === "Paid" ? "default" : "destructive"}>
                                  {seva.paymentStatus}
                                </Badge>
                              </td>
                              <td className="p-3 text-right">
                                <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <Card className="p-6 text-center">
                      <p>
                        You haven't booked any sevas yet.
                      </p>
                      <Button className="mt-4">
                        Book Your First Seva
                      </Button>
                    </Card>
                  )}
                  
                  <div className="mt-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-xl font-semibold">
                        My Donations
                      </h2>
                      <Link href="/donations">
                        <Button variant="default" className="flex gap-2">
                          <Gift className="h-4 w-4" />
                          Make a Donation
                        </Button>
                      </Link>
                    </div>
                    
                    {sampleDonations.length > 0 ? (
                      <div className="rounded-lg border overflow-hidden mt-4">
                        <table className="w-full">
                          <thead className="bg-muted">
                            <tr>
                              <th className="text-left p-3 text-sm font-medium">
                                Amount
                              </th>
                              <th className="text-left p-3 text-sm font-medium">
                                Date
                              </th>
                              <th className="text-left p-3 text-sm font-medium">
                                Purpose
                              </th>
                              <th className="text-left p-3 text-sm font-medium">
                                Status
                              </th>
                              <th className="text-right p-3 text-sm font-medium">
                                Receipt
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {sampleDonations.map((donation) => (
                              <tr key={donation.id}>
                                <td className="p-3 font-medium">{donation.amount}</td>
                                <td className="p-3">{donation.date}</td>
                                <td className="p-3">{donation.purpose}</td>
                                <td className="p-3">
                                  <Badge variant="default">{donation.status}</Badge>
                                </td>
                                <td className="p-3 text-right">
                                  <Button variant="ghost" size="sm">
                                    <FileText className="h-4 w-4" />
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <Card className="p-6 text-center mt-4">
                        <p>
                          You haven't made any donations yet.
                        </p>
                        <Button className="mt-4">
                          Make Your First Donation
                        </Button>
                      </Card>
                    )}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">
                    Seva Opportunities
                  </h2>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        Recommended Sevas
                      </CardTitle>
                      <CardDescription>
                        Based on your interests
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-lg bg-muted p-3 flex items-start gap-3">
                        <div className="bg-primary/10 rounded-full p-2 mt-1">
                          <Gift className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Sahasranama Archana</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Special archana with 1008 names of the deity
                          </p>
                          <Button size="sm" variant="link" className="px-0 h-7">
                            Book Now
                          </Button>
                        </div>
                      </div>
                      
                      <div className="rounded-lg bg-muted p-3 flex items-start gap-3">
                        <div className="bg-primary/10 rounded-full p-2 mt-1">
                          <Heart className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Annadana Seva</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Sponsor meals for devotees
                          </p>
                          <Button size="sm" variant="link" className="px-0 h-7">
                            Book Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        Donation Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">
                            Total Donations
                          </span>
                          <span className="font-medium">₹6,001</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">
                            Tax Benefits
                          </span>
                          <span className="font-medium">₹1,950</span>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex justify-between">
                          <span className="text-sm">
                            Karma Points Earned
                          </span>
                          <span className="font-medium">120</span>
                        </div>
                      </div>
                      
                      <Button variant="outline" className="w-full mt-4">
                        <FileText className="mr-2 h-4 w-4" />
                        Tax Receipt
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Journey Tab */}
            <TabsContent value="journey" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <h2 className="text-xl font-semibold">
                    My Spiritual Journey
                  </h2>
                  
                  <div className="relative pl-6 border-l-2 border-primary/30 space-y-6">
                    {sampleMilestones.map((milestone, index) => (
                      <div key={milestone.id} className="relative">
                        <div className="absolute -left-[25px] w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                          <div className="w-6 h-6 rounded-full bg-primary"></div>
                        </div>
                        
                        <Card className="ml-3">
                          <CardHeader className="pb-2">
                            <div className="flex justify-between">
                              <CardTitle className="text-lg">{milestone.title}</CardTitle>
                              <Badge variant="outline" className="ml-2">
                                +{milestone.rewardPoints} pts
                              </Badge>
                            </div>
                            <CardDescription>{milestone.achievedDate}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p>{milestone.description}</p>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                    
                    <div className="relative">
                      <div className="absolute -left-[25px] w-10 h-10 rounded-full bg-background border-2 border-dashed border-primary/50 flex items-center justify-center">
                        <Plus className="h-5 w-5 text-primary/50" />
                      </div>
                      
                      <Card className="ml-3 border-dashed border-muted-foreground/30">
                        <CardContent className="pt-6 pb-6 text-center text-muted-foreground">
                          <p>
                            Continue your spiritual journey to unlock more milestones
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">
                    Spiritual Progress
                  </h2>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        Your Spiritual Level
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col items-center">
                        <div className="relative w-32 h-32">
                          <div className="absolute inset-0 rounded-full border-8 border-primary/10"></div>
                          <div className="absolute inset-[8px] rounded-full border-8 border-primary/20"></div>
                          <div className="absolute inset-[16px] rounded-full border-8 border-primary/30"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                              <p className="text-4xl font-bold">3</p>
                              <p className="text-xs text-muted-foreground">
                                Current Level
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4 text-center">
                          <p className="font-medium">
                            Bhakti Practitioner
                          </p>
                          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground justify-center">
                            <Progress value={65} className="w-20 h-1.5" />
                            <span>225 / 350</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Points needed for next level
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        Achievements
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[200px] pr-4">
                        <div className="space-y-3">
                          <div className="flex gap-3 items-center">
                            <div className="bg-primary/10 rounded-full p-2">
                              <Sparkles className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">
                                Early Riser
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Attended 5 morning aarti ceremonies
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex gap-3 items-center">
                            <div className="bg-primary/10 rounded-full p-2">
                              <Heart className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">
                                Seva Champion
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Completed 10 seva bookings
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex gap-3 items-center">
                            <div className="bg-primary/10 rounded-full p-2">
                              <Gift className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">
                                Generous Donor
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Donated to 3 different causes
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex gap-3 items-center opacity-50">
                            <div className="bg-muted rounded-full p-2">
                              <FileText className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="font-medium">
                                Scholar
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Complete 5 scripture courses (0/5)
                              </p>
                            </div>
                          </div>
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        Next Steps
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Join a Study Circle
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <FileText className="mr-2 h-4 w-4" />
                        Start Sanskrit Course
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Heart className="mr-2 h-4 w-4" />
                        Volunteer for Temple Activities
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </div>
  );
};

export default DevoteeDashboard;