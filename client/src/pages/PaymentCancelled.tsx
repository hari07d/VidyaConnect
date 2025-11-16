import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { AlertCircle, Home, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PaymentCancelled() {
  const [, navigate] = useLocation();
  
  // Get query parameters
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get('order_id');

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg border-yellow-200">
          <CardHeader className="bg-gradient-to-r from-yellow-100 to-yellow-50 border-b text-center">
            <div className="flex justify-center mb-4">
              <AlertCircle className="h-20 w-20 text-yellow-600" />
            </div>
            <CardTitle className="text-3xl text-yellow-800">Payment Cancelled</CardTitle>
            <CardDescription className="text-lg">
              Your payment was cancelled
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8 space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 space-y-3">
              <h3 className="font-semibold text-yellow-900 text-lg">Transaction Cancelled</h3>
              
              {orderId && (
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-mono font-semibold text-yellow-700">{orderId}</span>
                </div>
              )}

              <p className="text-sm text-yellow-700 mt-3">
                You have cancelled the payment transaction. No amount has been charged from your account.
              </p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-orange-800">
                <strong>ℹ️ Note:</strong> Your booking has been saved but not confirmed. You can complete the payment anytime to confirm your booking.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-orange-900">What would you like to do?</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Complete the payment to confirm your booking</li>
                <li>Return home and book later</li>
                <li>Contact temple office for assistance</li>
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

              <Link href="/daily-pooja-booking">
                <Button 
                  className="w-full gap-2 bg-orange-600 hover:bg-orange-700"
                  data-testid="button-complete-payment"
                >
                  <RefreshCcw className="h-4 w-4" />
                  Complete Payment
                </Button>
              </Link>
            </div>

            <div className="text-center pt-4 text-sm text-muted-foreground">
              Need help? Contact temple office at <a href="tel:+91-XXX-XXXX-XXX" className="text-orange-600 hover:underline">+91-XXX-XXXX-XXX</a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
