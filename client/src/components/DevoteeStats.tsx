import { useQuery } from "@tanstack/react-query";
import { Users, TrendingUp, Calendar, IndianRupee, UserPlus, Award, Star, Activity } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DevoteeStatsProps {
  className?: string;
  showDetailed?: boolean;
}

export function DevoteeStats({ className = "", showDetailed = true }: DevoteeStatsProps) {
  // Fetch devotees
  const { data: devotees = [], isLoading: isLoadingDevotees } = useQuery<any[]>({
    queryKey: ["/api/devotees"],
  });

  // Fetch seva bookings
  const { data: bookings = [], isLoading: isLoadingBookings } = useQuery<any[]>({
    queryKey: ["/api/seva-bookings"],
  });

  // Calculate statistics
  const totalDevotees = devotees.length;
  const newDevoteesThisMonth = devotees.filter(devotee => {
    const createdDate = new Date(devotee.createdAt || devotee.registrationDate);
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return createdDate >= thisMonth;
  }).length;

  // Group statistics
  const groupStats = devotees.reduce((acc, devotee) => {
    const group = devotee.devoteeGroup || "Unknown";
    acc[group] = (acc[group] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Rashi distribution
  const rashiStats = devotees.reduce((acc, devotee) => {
    const rashi = devotee.rashi || "Unknown";
    acc[rashi] = (acc[rashi] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Active devotees (those who have made bookings)
  const devoteesWithBookings = new Set(bookings.map(b => b.devoteeId));
  const activeDevotees = devoteesWithBookings.size;
  const activenessRate = totalDevotees > 0 ? (activeDevotees / totalDevotees) * 100 : 0;

  // Booking statistics by devotees
  const bookingsByDevotee = bookings.reduce((acc, booking) => {
    acc[booking.devoteeId] = (acc[booking.devoteeId] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  // Top devotees by bookings
  const topDevotees = Object.entries(bookingsByDevotee)
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 5)
    .map(([devoteeId, count]) => {
      const devotee = devotees.find(d => d.id === Number(devoteeId));
      return { devotee, bookingCount: count as number };
    })
    .filter(item => item.devotee);

  // Total contribution by devotees
  const totalContribution = bookings
    .filter(b => b.status === "completed")
    .reduce((sum, booking) => sum + Number(booking.amount || 0), 0);

  if (isLoadingDevotees || isLoadingBookings) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-blue-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total Devotees</p>
                <p className="text-2xl font-bold text-blue-800">{totalDevotees}</p>
                {newDevoteesThisMonth > 0 && (
                  <p className="text-xs text-green-600 mt-1">
                    +{newDevoteesThisMonth} this month
                  </p>
                )}
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Active Devotees</p>
                <p className="text-2xl font-bold text-green-800">{activeDevotees}</p>
                <p className="text-xs text-gray-600 mt-1">
                  {activenessRate.toFixed(1)}% of total
                </p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Total Bookings</p>
                <p className="text-2xl font-bold text-purple-800">{bookings.length}</p>
                <p className="text-xs text-gray-600 mt-1">
                  {totalDevotees > 0 ? (bookings.length / totalDevotees).toFixed(1) : 0} avg/devotee
                </p>
              </div>
              <Calendar className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Total Contribution</p>
                <p className="text-2xl font-bold text-orange-800">₹{totalContribution.toLocaleString()}</p>
                <p className="text-xs text-gray-600 mt-1">
                  ₹{activeDevotees > 0 ? (totalContribution / activeDevotees).toFixed(0) : 0} avg/active
                </p>
              </div>
              <IndianRupee className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {showDetailed && (
        <>
          {/* Devotee Groups Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Devotee Groups
              </CardTitle>
              <CardDescription>Distribution of devotees by group</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(groupStats)
                  .sort(([, a], [, b]) => (b as number) - (a as number))
                  .map(([group, count]) => {
                    const percentage = ((count as number) / totalDevotees) * 100;
                    return (
                      <div key={group} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{group}</Badge>
                            <span className="text-sm text-gray-600">{count} devotees</span>
                          </div>
                          <span className="text-sm font-medium">{percentage.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-orange-500 h-2 rounded-full transition-all"
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>

          {/* Top Active Devotees */}
          {topDevotees.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Most Active Devotees
                </CardTitle>
                <CardDescription>Devotees with highest seva bookings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topDevotees.map(({ devotee, bookingCount }, index) => (
                    <div
                      key={devotee.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-100"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          index === 0 ? "bg-yellow-400 text-yellow-900" :
                          index === 1 ? "bg-gray-400 text-gray-900" :
                          index === 2 ? "bg-orange-400 text-orange-900" :
                          "bg-blue-400 text-blue-900"
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{devotee.name}</h4>
                          <p className="text-sm text-gray-600">
                            {devotee.devoteeGroup} • {devotee.mobileNumber || "No mobile"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-orange-800">{bookingCount}</p>
                        <p className="text-xs text-gray-600">bookings</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Rashi Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
                <Award className="h-5 w-5" />
                Rashi Distribution
              </CardTitle>
              <CardDescription>Distribution of devotees by astrological sign</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {Object.entries(rashiStats)
                  .filter(([rashi]) => rashi !== "Unknown")
                  .sort(([, a], [, b]) => (b as number) - (a as number))
                  .map(([rashi, count]) => (
                    <div
                      key={rashi}
                      className="p-3 rounded-lg border border-gray-200 bg-gradient-to-br from-white to-gray-50"
                    >
                      <div className="text-center">
                        <h4 className="font-medium text-gray-900">{rashi}</h4>
                        <p className="text-2xl font-bold text-orange-600">{count as number}</p>
                        <p className="text-xs text-gray-500">
                          {(((count as number) / totalDevotees) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}