import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { XCircle, Home, RefreshCcw, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PaymentFailed() {
  const [, navigate] = useLocation();
  
  // Get query parameters
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get('order_id');
  const reason = searchParams.get('reason');
  const error = searchParams.get('error');

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const failureReason = reason || error || 'Payment processing failed';

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg border-red-200">
          <CardHeader className="bg-gradient-to-r from-red-100 to-red-50 border-b text-center">
            <div className="flex justify-center mb-4">
              <XCircle className="h-20 w-20 text-red-600 animate-pulse" />
            </div>
            <CardTitle className="text-3xl text-red-800">Payment Failed</CardTitle>
            <CardDescription className="text-lg">
              We couldn't process your payment
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8 space-y-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 space-y-3">
              <h3 className="font-semibold text-red-900 text-lg">What happened?</h3>
              
              {orderId && (
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-mono font-semibold text-red-700">{orderId}</span>
                </div>
              )}

              <div className="flex items-start gap-2 mt-3">
                <HelpCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700">
                  <strong>Reason:</strong> {failureReason}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-orange-900">Common Reasons for Payment Failure:</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Insufficient funds in bank account</li>
                <li>Incorrect card details or expired card</li>
                <li>Transaction declined by bank</li>
                <li>Network connectivity issues</li>
                <li>Payment gateway timeout</li>
              </ul>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-orange-800">
                <strong>💡 Tip:</strong> Please check your card details and try again. If the problem persists, contact your bank or try a different payment method.
              </p>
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
                  data-testid="button-try-again"
                >
                  <RefreshCcw className="h-4 w-4" />
                  Try Again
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
