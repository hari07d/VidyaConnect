import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NotificationSettings } from "@/components/pwa/NotificationSettings";
import { BiometricAuth } from "@/components/pwa/BiometricAuth";
import { PWADocumentation } from "@/components/pwa/PWADocumentation";
import { 
  Smartphone, 
  Bell, 
  Fingerprint, 
  Share2, 
  Calendar, 
  Wifi, 
  Download,
  Camera,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShare } from "@/hooks/useShare";
import { useCalendar } from "@/hooks/useCalendar";
import { useState } from "react";
import { QRScanner } from "@/components/pwa/QRScanner";

export default function PWAFeaturesPage() {
  const { canShare, shareEvent } = useShare();
  const { addEventToCalendar } = useCalendar();
  const [showScanner, setShowScanner] = useState(false);

  const handleShareDemo = () => {
    shareEvent('Temple Festival', new Date().toLocaleDateString());
  };

  const handleCalendarDemo = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    addEventToCalendar('Morning Pooja', tomorrow.toISOString(), 'Daily morning pooja at temple');
  };

  const handleScanResult = (data: string) => {
    console.log('QR Code scanned:', data);
    setShowScanner(false);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-orange-900 mb-2">
          Mobile App Features
        </h1>
        <p className="text-orange-700">
          Experience our temple app with native mobile features
        </p>
      </div>

      <Tabs defaultValue="status" className="space-y-6">
        <TabsList className="grid grid-cols-3 lg:grid-cols-7 w-full">
          <TabsTrigger value="status" className="gap-2">
            <Info className="h-4 w-4" />
            <span className="hidden sm:inline">Status</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="biometric" className="gap-2">
            <Fingerprint className="h-4 w-4" />
            <span className="hidden sm:inline">Biometric</span>
          </TabsTrigger>
          <TabsTrigger value="share" className="gap-2">
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">Share</span>
          </TabsTrigger>
          <TabsTrigger value="calendar" className="gap-2">
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Calendar</span>
          </TabsTrigger>
          <TabsTrigger value="offline" className="gap-2">
            <Wifi className="h-4 w-4" />
            <span className="hidden sm:inline">Offline</span>
          </TabsTrigger>
          <TabsTrigger value="camera" className="gap-2">
            <Camera className="h-4 w-4" />
            <span className="hidden sm:inline">Camera</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="status" className="space-y-4">
          <PWADocumentation />
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <NotificationSettings />
        </TabsContent>

        <TabsContent value="biometric" className="space-y-4">
          <BiometricAuth />
        </TabsContent>

        <TabsContent value="share" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                Share Features
              </CardTitle>
              <CardDescription>
                Share seva bookings and events with friends and family
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  {canShare
                    ? 'Your device supports native sharing'
                    : 'Sharing will copy to clipboard on this device'}
                </p>
                <Button
                  onClick={handleShareDemo}
                  className="w-full"
                  data-testid="button-share-demo"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Demo Event
                </Button>
              </div>

              <div className="text-xs text-muted-foreground pt-2 border-t">
                <p className="font-medium mb-1">You can share:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Seva bookings with booking details</li>
                  <li>Donation confirmations</li>
                  <li>Temple events and festivals</li>
                  <li>Live stream schedules</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Calendar Integration
              </CardTitle>
              <CardDescription>
                Save temple events to your phone calendar
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Download calendar events or add directly to Google Calendar
                </p>
                <Button
                  onClick={handleCalendarDemo}
                  className="w-full"
                  data-testid="button-calendar-demo"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Add Demo Event to Calendar
                </Button>
              </div>

              <div className="text-xs text-muted-foreground pt-2 border-t">
                <p className="font-medium mb-1">Calendar features:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Seva booking reminders</li>
                  <li>Festival dates and times</li>
                  <li>Special event schedules</li>
                  <li>Live darshan timings</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="offline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wifi className="h-4 w-4" />
                Offline Support
              </CardTitle>
              <CardDescription>
                Access temple content even without internet
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-start gap-3">
                  <Download className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Cached Content</h4>
                    <p className="text-sm text-muted-foreground">
                      Temple schedules, prayers, and previously viewed content are automatically saved for offline access.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Smartphone className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Background Sync</h4>
                    <p className="text-sm text-muted-foreground">
                      Bookings and donations made offline will automatically sync when you're back online.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-muted-foreground pt-2 border-t">
                <p className="font-medium mb-1">Available offline:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Temple schedules and timings</li>
                  <li>Prayer texts and mantras</li>
                  <li>Previously viewed galleries</li>
                  <li>Seva booking drafts</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="camera" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Camera & QR Scanner
              </CardTitle>
              <CardDescription>
                Scan QR codes for quick donations and payments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Use your camera to scan QR codes for instant payments
                </p>
                <Button
                  onClick={() => setShowScanner(true)}
                  className="w-full"
                  data-testid="button-open-scanner"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Open QR Scanner
                </Button>
              </div>

              <div className="text-xs text-muted-foreground pt-2 border-t">
                <p className="font-medium mb-1">Scanner features:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Scan donation QR codes</li>
                  <li>Quick UPI payments</li>
                  <li>Event check-in codes</li>
                  <li>Seva booking verification</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {showScanner && (
        <QRScanner
          onScan={handleScanResult}
          onClose={() => setShowScanner(false)}
        />
      )}
    </div>
  );
}
