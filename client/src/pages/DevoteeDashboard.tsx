import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  User,
  Heart,
  Calendar,
  Gift,
  Award,
  BookOpen,
  Clock,
  Phone,
  Mail,
  MapPin,
  Star,
  Trophy,
  Activity,
  Users,
  Target
} from "lucide-react";
import { Link, useLocation } from "wouter";
import type { Devotee, SpiritualActivity, DevoteeAchievement, SevaBooking, Donation } from "@shared/schema";
import { OmSpinner } from "@/components/ui/spiritual-spinner";

// This would normally come from a context or prop, but for demo purposes we'll use a mock ID
const MOCK_DEVOTEE_ID = 1;

export default function DevoteeDashboard() {
  const [, setLocation] = useLocation();

  // Fetch devotee data
  const { data: devotee, isLoading: devoteeLoading } = useQuery<Devotee>({
    queryKey: ["/api/devotees", MOCK_DEVOTEE_ID],
  });

  // Fetch spiritual activities for this devotee
  const { data: activities = [], isLoading: activitiesLoading } = useQuery<SpiritualActivity[]>({
    queryKey: ["/api/spiritual/activities/devotee", MOCK_DEVOTEE_ID],
  });

  // Fetch achievements for this devotee
  const { data: achievements = [], isLoading: achievementsLoading } = useQuery<DevoteeAchievement[]>({
    queryKey: ["/api/spiritual/achievements/devotee", MOCK_DEVOTEE_ID],
  });

  // Fetch seva bookings for this devotee
  const { data: sevaBookings = [], isLoading: sevaLoading } = useQuery<SevaBooking[]>({
    queryKey: ["/api/seva-bookings/devotee", MOCK_DEVOTEE_ID],
  });

  // Fetch donations for this devotee
  const { data: donations = [], isLoading: donationsLoading } = useQuery<Donation[]>({
    queryKey: ["/api/donations/devotee", MOCK_DEVOTEE_ID],
  });

  const isLoading = devoteeLoading || activitiesLoading || achievementsLoading || sevaLoading || donationsLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <OmSpinner size="lg" />
          <p className="mt-4 text-gray-600">Loading your spiritual dashboard...</p>
        </div>
      </div>
    );
  }

  if (!devotee) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-4">
        <div className="max-w-6xl mx-auto">
          <Card className="text-center p-8">
            <CardContent>
              <User className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Your Spiritual Dashboard</h2>
              <p className="text-gray-600 mb-6">
                To access your personalized spiritual journey, please register as a devotee first.
              </p>
              <Button
                onClick={() => setLocation("/devotee-registration")}
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
              >
                Register as Devotee
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Calculate some statistics
  const totalDonations = donations.reduce((sum, donation) => sum + parseFloat(donation.amount), 0);
  const completedActivities = activities.filter(activity => activity.status === 'completed').length;
  const activeActivities = activities.filter(activity => activity.status === 'active').length;
  const totalAchievements = achievements.length;

  // Calculate spiritual level based on achievements and activities
  const spiritualLevel = Math.min(Math.floor((totalAchievements * 2 + completedActivities) / 5) + 1, 10);
  const levelProgress = ((totalAchievements * 2 + completedActivities) % 5) * 20;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-orange-500 to-amber-500 text-white">
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="bg-white/20 p-4 rounded-full">
                    <User className="h-12 w-12" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold">{devotee.name}</h1>
                    <p className="text-orange-100 text-lg">{devotee.devoteeGroup}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                        Level {spiritualLevel}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <span className="text-sm">{devotee.mobileNumber}</span>
                      </div>
                      {devotee.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span className="text-sm">{devotee.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-orange-100 mb-1">Spiritual Progress</div>
                  <div className="w-32 bg-white/20 rounded-full h-3 mb-2">
                    <div 
                      className="bg-white h-3 rounded-full transition-all duration-300"
                      style={{ width: `${levelProgress}%` }}
                    />
                  </div>
                  <div className="text-xs text-orange-100">Next Level: {levelProgress}%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Active Activities</p>
                  <p className="text-3xl font-bold">{activeActivities}</p>
                </div>
                <Activity className="h-10 w-10 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Achievements</p>
                  <p className="text-3xl font-bold">{totalAchievements}</p>
                </div>
                <Trophy className="h-10 w-10 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Seva Bookings</p>
                  <p className="text-3xl font-bold">{sevaBookings.length}</p>
                </div>
                <Calendar className="h-10 w-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-500 to-pink-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-pink-100 text-sm">Total Donations</p>
                  <p className="text-3xl font-bold">₹{totalDonations.toLocaleString()}</p>
                </div>
                <Gift className="h-10 w-10 text-pink-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid grid-cols-5 w-full max-w-2xl">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="seva">Seva</TabsTrigger>
            <TabsTrigger value="donations">Donations</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Rashi</p>
                      <p className="font-medium">{devotee.rashi}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Nakshatra</p>
                      <p className="font-medium">{devotee.nakshatra}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Gotra</p>
                      <p className="font-medium">{devotee.gotra}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Language</p>
                      <p className="font-medium">{devotee.preferredLanguage}</p>
                    </div>
                  </div>
                  {devotee.address && (
                    <div>
                      <p className="text-gray-500 text-sm">Address</p>
                      <p className="font-medium">{devotee.address}</p>
                      <p className="text-gray-600">{devotee.city}, {devotee.state} - {devotee.pincode}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Spiritual Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Current Level</span>
                        <span>Level {spiritualLevel}</span>
                      </div>
                      <Progress value={levelProgress} className="h-2" />
                    </div>
                    <div className="text-sm text-gray-600">
                      Complete more activities and earn achievements to progress to the next spiritual level.
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      View Spiritual Path
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Spiritual Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                {activities.length > 0 ? (
                  <div className="space-y-4">
                    {activities.slice(0, 5).map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">{activity.title}</h3>
                          <p className="text-sm text-gray-600">{activity.description}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                            <span>{activity.startDate}</span>
                            <Badge variant={activity.status === 'completed' ? 'default' : 'secondary'}>
                              {activity.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {activity.currentValue}/{activity.targetValue}
                          </div>
                          <Progress 
                            value={(activity.currentValue / activity.targetValue) * 100} 
                            className="h-2 w-20"
                          />
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full">
                      View All Activities
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No spiritual activities yet.</p>
                    <Button className="mt-4">Start Your Spiritual Journey</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Seva Tab */}
          <TabsContent value="seva">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Seva Bookings
                </CardTitle>
              </CardHeader>
              <CardContent>
                {sevaBookings.length > 0 ? (
                  <div className="space-y-4">
                    {sevaBookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Seva Booking #{booking.id}</h3>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                            <span>{booking.sevaDate}</span>
                            <span>{booking.sevaTime}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">₹{booking.amount}</div>
                          <Badge variant={booking.status === 'completed' ? 'default' : 'secondary'}>
                            {booking.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full">
                      <Link href="/seva">Book New Seva</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No seva bookings yet.</p>
                    <Button className="mt-4">
                      <Link href="/seva">Book Your First Seva</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Donations Tab */}
          <TabsContent value="donations">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5" />
                  Donation History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {donations.length > 0 ? (
                  <div className="space-y-4">
                    {donations.slice(0, 5).map((donation) => (
                      <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">
                            {donation.purpose || 'General Donation'}
                          </h3>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                            <span>{donation.date}</span>
                            <span>{donation.paymentType}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">₹{donation.amount}</div>
                          <Badge variant="default">{donation.status}</Badge>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full">
                      <Link href="/donate">Make a Donation</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No donations yet.</p>
                    <Button className="mt-4">
                      <Link href="/donate">Make Your First Donation</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Achievements & Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                {achievements.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement) => (
                      <div key={achievement.id} className="p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="bg-yellow-100 p-2 rounded-full">
                            <Trophy className="h-5 w-5 text-yellow-600" />
                          </div>
                          <div>
                            <h3 className="font-medium">{achievement.title}</h3>
                            <p className="text-sm text-gray-600">{achievement.description}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              Earned on {achievement.achievedAt}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No achievements yet.</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Start participating in spiritual activities to earn your first achievement!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}