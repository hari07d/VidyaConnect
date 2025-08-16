import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Clock, IndianRupee, User, MapPin, Phone } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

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

interface Devotee {
  id: number;
  name: string;
  mobileNumber: string;
  email: string | null;
}

export default function SevaHistoryPage() {
  const { toast } = useToast();
  const [selectedDevotee, setSelectedDevotee] = useState<number | null>(null);

  // Get all devotees for selection
  const { data: devotees, isLoading: loadingDevotees } = useQuery({
    queryKey: ['/api/devotees'],
    queryFn: async () => {
      const response = await fetch('/api/devotees');
      if (!response.ok) throw new Error('Failed to fetch devotees');
      return response.json() as Devotee[];
    }
  });

  // Get seva bookings for selected devotee or all bookings
  const { data: sevaBookings, isLoading: loadingBookings, refetch } = useQuery({
    queryKey: ['/api/seva-bookings', selectedDevotee],
    queryFn: async () => {
      const url = selectedDevotee 
        ? `/api/devotees/${selectedDevotee}/bookings`
        : '/api/seva-bookings';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch seva bookings');
      return response.json() as SevaBooking[];
    },
    enabled: true
  });

  // Get seva items to show names
  const { data: sevaItems } = useQuery({
    queryKey: ['/api/seva-items'],
    queryFn: async () => {
      const response = await fetch('/api/seva-items');
      if (!response.ok) throw new Error('Failed to fetch seva items');
      return response.json() as SevaItem[];
    }
  });

  const getSevaItemName = (sevaItemId: number) => {
    const item = sevaItems?.find(item => item.id === sevaItemId);
    return item?.name || `Seva Item ${sevaItemId}`;
  };

  const getDevoteeName = (devoteeId: number) => {
    const devotee = devotees?.find(d => d.id === devoteeId);
    return devotee?.name || `Devotee ${devoteeId}`;
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (loadingDevotees || loadingBookings) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-6"></div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-orange-600 mb-4">
            <TranslatedText textKey="sevaHistory" defaultText="Seva History" />
          </h1>
          <p className="text-muted-foreground">
            <TranslatedText textKey="sevaHistory.subtitle" defaultText="View your seva bookings and their status" />
          </p>
        </div>

        {/* Devotee Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <TranslatedText textKey="selectDevotee" defaultText="Select Devotee" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedDevotee === null ? "default" : "outline"}
                onClick={() => setSelectedDevotee(null)}
                size="sm"
              >
                <TranslatedText textKey="allBookings" defaultText="All Bookings" />
              </Button>
              {devotees?.map(devotee => (
                <Button
                  key={devotee.id}
                  variant={selectedDevotee === devotee.id ? "default" : "outline"}
                  onClick={() => setSelectedDevotee(devotee.id)}
                  size="sm"
                >
                  {devotee.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Seva Bookings List */}
        {sevaBookings && sevaBookings.length > 0 ? (
          <div className="space-y-6">
            {sevaBookings.map((booking) => (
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
                        <User className="h-4 w-4 text-orange-600" />
                        <span className="font-medium">
                          <TranslatedText textKey="devotee" defaultText="Devotee" />:
                        </span>
                        <span>{getDevoteeName(booking.devoteeId)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-orange-600" />
                        <span className="font-medium">
                          <TranslatedText textKey="sevaDate" defaultText="Seva Date" />:
                        </span>
                        <span>{formatDate(booking.sevaDate)}</span>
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
                        <span className="font-semibold">₹{booking.amount}</span>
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
                        <TranslatedText textKey="bookedOn" defaultText="Booked on" />: {formatDate(booking.bookingDate)}
                      </span>
                      <span>
                        <TranslatedText textKey="lastUpdated" defaultText="Last updated" />: {formatDate(booking.updatedAt)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <div className="mb-4">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                <TranslatedText textKey="noSevaBookings" defaultText="No Seva Bookings Found" />
              </h3>
              <p className="text-gray-500 mb-4">
                <TranslatedText 
                  textKey="noSevaBookings.description" 
                  defaultText="You haven't made any seva bookings yet. Start by booking a seva to see your history here." 
                />
              </p>
              <Button onClick={() => window.location.href = '/seva-booking'}>
                <TranslatedText textKey="bookSeva" defaultText="Book a Seva" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}