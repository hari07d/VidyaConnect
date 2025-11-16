import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { CheckCircle2, Download, Home, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PaymentSuccess() {
  const [, navigate] = useLocation();
  
  // Get query parameters
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get('order_id');
  const trackingId = searchParams.get('tracking_id');
  const amount = searchParams.get('amount');

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg border-green-200">
          <CardHeader className="bg-gradient-to-r from-green-100 to-green-50 border-b text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="h-20 w-20 text-green-600 animate-bounce" />
            </div>
            <CardTitle className="text-3xl text-green-800">Payment Successful!</CardTitle>
            <CardDescription className="text-lg">
              Your Daily Pooja booking has been confirmed
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8 space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 space-y-3">
              <h3 className="font-semibold text-green-900 text-lg">Payment Details</h3>
              
              {orderId && (
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-mono font-semibold text-green-700">{orderId}</span>
                </div>
              )}

              {trackingId && (
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Tracking ID:</span>
                  <span className="font-mono font-semibold text-green-700">{trackingId}</span>
                </div>
              )}

              {amount && (
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Amount Paid:</span>
                  <span className="font-semibold text-green-700 text-xl">₹ {amount}</span>
                </div>
              )}
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-orange-800">
                <strong>📧 Confirmation Email:</strong> A booking confirmation has been sent to your registered email address.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-orange-900">Next Steps:</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Your booking is confirmed and sevas will be performed on the scheduled date</li>
                <li>Keep your Order ID for future reference</li>
                <li>You can view your booking details in your profile</li>
                <li>Contact temple office for any queries</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <Button 
                onClick={() => navigate("/")}
                variant="outline"
                className="gap-2"
                data-testid="button-go-home"
              >
                <Home className="h-4 w-4" />
                Go to Home
              </Button>

              <Link href="/myProfile">
                <Button 
                  className="w-full gap-2 bg-orange-600 hover:bg-orange-700"
                  data-testid="button-view-bookings"
                >
                  <FileText className="h-4 w-4" />
                  View My Bookings
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
