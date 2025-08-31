import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Calendar, Clock, IndianRupee, CheckCircle, XCircle, AlertCircle, User, Phone, Heart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

interface DevoteeBookingHistoryProps {
  devoteeId: number;
  className?: string;
  showSummary?: boolean;
}

export function DevoteeBookingHistory({ 
  devoteeId, 
  className = "",
  showSummary = true 
}: DevoteeBookingHistoryProps) {
  // Fetch devotee details
  const { data: devotee } = useQuery<any>({
    queryKey: ["/api/devotees", devoteeId],
  });

  // Fetch devotee's booking history
  const { data: bookings = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/seva-bookings/devotee", devoteeId],
    queryFn: async () => {
      const response = await fetch(`/api/seva-bookings/devotee/${devoteeId}`);
      if (!response.ok) throw new Error('Failed to fetch seva bookings');
      return response.json();
    }
  });

  // Fetch devotee's donation history
  const { data: donations = [], isLoading: donationsLoading } = useQuery<any[]>({
    queryKey: ["/api/donations/devotee", devoteeId],
    queryFn: async () => {
      const response = await fetch(`/api/donations/devotee/${devoteeId}`);
      if (!response.ok) throw new Error('Failed to fetch donations');
      return response.json();
    }
  });

  // Fetch seva items for reference
  const { data: sevaItems = [] } = useQuery<any[]>({
    queryKey: ["/api/seva-items"],
  });

  // Create seva items lookup
  const sevaItemsMap = new Map(sevaItems.map(item => [item.id, item]));

  // Calculate seva statistics
  const completedBookings = bookings.filter(b => b.status === "completed");
  const pendingBookings = bookings.filter(b => b.status === "pending");
  const cancelledBookings = bookings.filter(b => b.status === "cancelled");
  const totalSevaAmount = completedBookings.reduce((sum, booking) => sum + Number(booking.amount || 0), 0);

  // Calculate donation statistics
  const completedDonations = donations.filter(d => d.status === "completed");
  const pendingDonations = donations.filter(d => d.status === "pending");
  const totalDonationAmount = completedDonations.reduce((sum, donation) => sum + Number(donation.amount || 0), 0);

  // Combined totals
  const totalAmount = totalSevaAmount + totalDonationAmount;

  // Get status color and icon
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "completed":
        return { 
          color: "text-green-600", 
          bgColor: "bg-green-100", 
          icon: CheckCircle,
          label: "Completed"
        };
      case "pending":
        return { 
          color: "text-yellow-600", 
          bgColor: "bg-yellow-100", 
          icon: AlertCircle,
          label: "Pending"
        };
      case "cancelled":
        return { 
          color: "text-red-600", 
          bgColor: "bg-red-100", 
          icon: XCircle,
          label: "Cancelled"
        };
      default:
        return { 
          color: "text-gray-600", 
          bgColor: "bg-gray-100", 
          icon: AlertCircle,
          label: status
        };
    }
  };

  if (isLoading || donationsLoading) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-100 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!devotee) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <User className="h-12 w-12 mx-auto mb-2 text-gray-400" />
        <p className="text-gray-500">Devotee not found</p>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Devotee Summary */}
      {showSummary && (
        <Card className="border-orange-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-orange-800 flex items-center gap-2">
              <User className="h-5 w-5" />
              {devotee.name}
            </CardTitle>
            <CardDescription className="space-y-1">
              {devotee.mobileNumber && (
                <div className="flex items-center gap-1 text-sm">
                  <Phone className="h-3 w-3" />
                  {devotee.mobileNumber}
                </div>
              )}
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline">{devotee.devoteeGroup}</Badge>
                {devotee.rashi && <Badge variant="secondary">{devotee.rashi}</Badge>}
              </div>
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Seva & Donation Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-blue-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Seva Bookings</p>
                <p className="text-2xl font-bold text-blue-800">{bookings.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-rose-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-rose-600 font-medium">Donations</p>
                <p className="text-2xl font-bold text-rose-800">{donations.length}</p>
              </div>
              <Heart className="h-8 w-8 text-rose-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Seva Amount</p>
                <p className="text-2xl font-bold text-orange-800">₹{totalSevaAmount.toLocaleString()}</p>
              </div>
              <IndianRupee className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Donation Amount</p>
                <p className="text-2xl font-bold text-purple-800">₹{totalDonationAmount.toLocaleString()}</p>
              </div>
              <IndianRupee className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Seva & Donation History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-orange-800">Seva & Donation History</CardTitle>
          <CardDescription>
            Complete history of seva bookings and donations for this devotee
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="seva" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="seva">Seva Bookings ({bookings.length})</TabsTrigger>
              <TabsTrigger value="donations">Donations ({donations.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="seva">
              {bookings.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="font-medium">No seva bookings found</p>
                  <p className="text-sm">This devotee hasn't made any seva bookings yet</p>
                </div>
              ) : (
                <BookingTable bookings={bookings} sevaItemsMap={sevaItemsMap} getStatusInfo={getStatusInfo} />
              )}
            </TabsContent>

            <TabsContent value="donations">
              {donations.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Heart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="font-medium">No donations found</p>
                  <p className="text-sm">This devotee hasn't made any donations yet</p>
                </div>
              ) : (
                <DonationTable donations={donations} getStatusInfo={getStatusInfo} />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

// Separate component for booking table to reduce repetition
function BookingTable({ 
  bookings, 
  sevaItemsMap, 
  getStatusInfo 
}: {
  bookings: any[];
  sevaItemsMap: Map<number, any>;
  getStatusInfo: (status: string) => any;
}) {
  if (bookings.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No bookings in this category</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Seva</TableHead>
            <TableHead>Date & Time</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Booked On</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => {
            const sevaItem = sevaItemsMap.get(booking.sevaItemId);
            const statusInfo = getStatusInfo(booking.status);
            const StatusIcon = statusInfo.icon;

            return (
              <TableRow key={booking.id}>
                <TableCell className="font-medium">
                  <div>
                    <div className="font-medium">
                      {sevaItem?.name || `Seva ID: ${booking.sevaItemId}`}
                    </div>
                    {sevaItem?.sevaType && (
                      <div className="text-sm text-gray-500">{sevaItem.sevaType}</div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(booking.sevaDate), "MMM dd, yyyy")}
                    </div>
                    {booking.sevaTime && (
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="h-3 w-3" />
                        {booking.sevaTime}
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 font-medium">
                    <IndianRupee className="h-3 w-3" />
                    {Number(booking.amount || 0).toLocaleString()}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {booking.paymentType || "N/A"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={`${statusInfo.bgColor} ${statusInfo.color} border-0`}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusInfo.label}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-gray-500">
                  {format(new Date(booking.bookingDate), "MMM dd, yyyy")}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

// Separate component for donation table
function DonationTable({ 
  donations, 
  getStatusInfo 
}: {
  donations: any[];
  getStatusInfo: (status: string) => any;
}) {
  if (donations.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No donations found</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Purpose</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {donations.map((donation) => {
            const statusInfo = getStatusInfo(donation.status);
            const StatusIcon = statusInfo.icon;

            return (
              <TableRow key={donation.id}>
                <TableCell className="font-medium">
                  <div>
                    <div className="font-medium">
                      {donation.purpose || 'General Donation'}
                    </div>
                    <div className="text-sm text-gray-500">Donation</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(donation.createdAt), "MMM dd, yyyy")}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 font-medium text-purple-600">
                    <IndianRupee className="h-3 w-3" />
                    {Number(donation.amount || 0).toLocaleString()}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {donation.paymentType || "N/A"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={`${statusInfo.bgColor} ${statusInfo.color} border-0`}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusInfo.label}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-gray-500">
                  {donation.notes || 'No notes'}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}