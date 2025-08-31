import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, Calendar, Clock, MapPin, Phone, Heart, Plus, ExternalLink, IndianRupee, User } from "lucide-react";
import { Link } from "wouter";
import TranslatedText from "@/components/TranslatedText";

interface SevaBooking {
  id: number;
  devoteeId: number;
  sevaItemId: number;
  bookingDate: string;
  sevaDate: string;
  sevaTime: string;
  amount: string;
  paymentType: string;
  transactionId: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface SevaItem {
  id: number;
  name: string;
  sevaType: string;
  amount: string;
  sevaTime: string;
  instructions: string | null;
}

interface Donation {
  id: number;
  amount: number;
  purpose: string;
  donationType: string;
  dateCreated: string;
  status: string;
  donorName: string;
  donorEmail?: string;
  isAnonymous: boolean;
}

export default function MySevaSection() {
  const [activeTab, setActiveTab] = useState("bookings");
  const [showAllBookings, setShowAllBookings] = useState(false);

  // Query to get seva bookings
  const { data: sevaBookings = [], isLoading: loadingBookings } = useQuery({
    queryKey: ['/api/my-seva-bookings'],
    retry: false,
  });

  // Query to get seva items to show names
  const { data: sevaItems = [] } = useQuery({
    queryKey: ['/api/seva-items'],
    retry: false,
  });

  // Query to get donations
  const { data: donations = [], isLoading: loadingDonations } = useQuery({
    queryKey: ['/api/my-donations'],
    retry: false,
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDetailedDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount: number | string) => {
    const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(numAmount);
  };

  const getSevaItemName = (sevaItemId: number) => {
    const item = sevaItems?.find((item: SevaItem) => item.id === sevaItemId);
    return item?.name || `Seva Item ${sevaItemId}`;
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-full">
                <Briefcase className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {loadingBookings ? "..." : sevaBookings.length}
                </p>
                <p className="text-sm text-gray-600">
                  <TranslatedText textKey="totalSevaBookings" defaultText="Total Seva Bookings" />
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-full">
                <Heart className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {loadingDonations ? "..." : donations.length}
                </p>
                <p className="text-sm text-gray-600">
                  <TranslatedText textKey="totalDonations" defaultText="Total Donations" />
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-full">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {loadingDonations 
                    ? "..." 
                    : formatCurrency(donations.reduce((sum, d) => sum + d.amount, 0))
                  }
                </p>
                <p className="text-sm text-gray-600">
                  <TranslatedText textKey="totalDonated" defaultText="Total Donated" />
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            <TranslatedText textKey="quickActions" defaultText="Quick Actions" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Link href="/seva-booking">
              <Button className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700">
                <Briefcase className="mr-2 h-4 w-4" />
                <TranslatedText textKey="bookSeva" defaultText="Book Seva" />
              </Button>
            </Link>
            <Link href="/donations">
              <Button variant="outline">
                <Heart className="mr-2 h-4 w-4" />
                <TranslatedText textKey="makeDonation" defaultText="Make Donation" />
              </Button>
            </Link>
            <Button 
              variant="outline" 
              onClick={() => setShowAllBookings(!showAllBookings)}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              <TranslatedText 
                textKey={showAllBookings ? "showRecent" : "viewAllHistory"} 
                defaultText={showAllBookings ? "Show Recent" : "View All History"} 
              />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Seva & Donations Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm">
          <TabsTrigger value="bookings" className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            <TranslatedText textKey="recentSevaBookings" defaultText="Recent Seva Bookings" />
          </TabsTrigger>
          <TabsTrigger value="donations" className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            <TranslatedText textKey="recentDonations" defaultText="Recent Donations" />
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>
                <TranslatedText textKey="mySevaBookings" defaultText="My Seva Bookings" />
              </CardTitle>
              <CardDescription>
                <TranslatedText textKey="recentSevaBookingsDesc" defaultText="Your recent seva bookings and their status" />
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loadingBookings ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                </div>
              ) : sevaBookings.length === 0 ? (
                <div className="text-center py-8">
                  <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">
                    <TranslatedText textKey="noSevaBookings" defaultText="No seva bookings found" />
                  </p>
                  <Link href="/seva-booking">
                    <Button className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700">
                      <Plus className="mr-2 h-4 w-4" />
                      <TranslatedText textKey="bookFirstSeva" defaultText="Book Your First Seva" />
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {(showAllBookings ? sevaBookings : sevaBookings.slice(0, 5)).map((booking: SevaBooking) => (
                    <Card key={booking.id} className="overflow-hidden">
                      <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg text-orange-700">
                              {getSevaItemName(booking.sevaItemId)}
                            </CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">
                              <TranslatedText textKey="bookingId" defaultText="Booking ID" />: #{booking.id}
                            </p>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-orange-600" />
                              <span className="font-medium">
                                <TranslatedText textKey="sevaDate" defaultText="Seva Date" />:
                              </span>
                              <span>{formatDetailedDate(booking.sevaDate)}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="h-4 w-4 text-orange-600" />
                              <span className="font-medium">
                                <TranslatedText textKey="sevaTime" defaultText="Seva Time" />:
                              </span>
                              <span>{booking.sevaTime}</span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm">
                              <IndianRupee className="h-4 w-4 text-orange-600" />
                              <span className="font-medium">
                                <TranslatedText textKey="amount" defaultText="Amount" />:
                              </span>
                              <span className="font-semibold">{formatCurrency(booking.amount)}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-orange-600" />
                              <span className="font-medium">
                                <TranslatedText textKey="paymentType" defaultText="Payment Type" />:
                              </span>
                              <span>{booking.paymentType}</span>
                            </div>
                            {booking.transactionId && (
                              <div className="flex items-center gap-2 text-sm">
                                <Phone className="h-4 w-4 text-orange-600" />
                                <span className="font-medium">
                                  <TranslatedText textKey="transactionId" defaultText="Transaction ID" />:
                                </span>
                                <span className="font-mono text-xs">{booking.transactionId}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <div className="flex justify-between items-center text-xs text-muted-foreground">
                            <span>
                              <TranslatedText textKey="bookedOn" defaultText="Booked on" />: {formatDetailedDate(booking.bookingDate)}
                            </span>
                            <span>
                              <TranslatedText textKey="lastUpdated" defaultText="Last updated" />: {formatDetailedDate(booking.updatedAt)}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {sevaBookings.length > 5 && !showAllBookings && (
                    <div className="text-center pt-4">
                      <Button 
                        variant="outline" 
                        onClick={() => setShowAllBookings(true)}
                      >
                        <TranslatedText textKey="viewAllBookings" defaultText="View All Bookings" />
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="donations" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>
                <TranslatedText textKey="myDonations" defaultText="My Donations" />
              </CardTitle>
              <CardDescription>
                <TranslatedText textKey="recentDonationsDesc" defaultText="Your recent donations and contributions" />
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loadingDonations ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                </div>
              ) : donations.length === 0 ? (
                <div className="text-center py-8">
                  <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">
                    <TranslatedText textKey="noDonations" defaultText="No donations found" />
                  </p>
                  <Link href="/donations">
                    <Button className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700">
                      <Plus className="mr-2 h-4 w-4" />
                      <TranslatedText textKey="makeFirstDonation" defaultText="Make Your First Donation" />
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {donations.slice(0, 5).map((donation: Donation) => (
                    <Card key={donation.id} className="border-l-4 border-l-green-500">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-lg">{donation.purpose}</h3>
                              <Badge className={getStatusColor(donation.status)}>
                                {donation.status}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {formatDate(donation.dateCreated)}
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="font-medium text-green-600">
                                  {formatCurrency(donation.amount)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                  {donation.donationType}
                                </span>
                              </div>
                              {donation.isAnonymous && (
                                <div className="flex items-center gap-1">
                                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                                    Anonymous
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {donations.length > 5 && (
                    <div className="text-center pt-4">
                      <Link href="/donations">
                        <Button variant="outline">
                          <TranslatedText textKey="viewAllDonations" defaultText="View All Donations" />
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}