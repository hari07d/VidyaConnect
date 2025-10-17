import { Bell, BellOff, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { usePushNotifications } from "@/hooks/usePushNotifications";

export function NotificationSettings() {
  const {
    isSupported,
    permission,
    subscription,
    requestPermission,
    unsubscribe,
    sendTestNotification,
  } = usePushNotifications();

  if (!isSupported) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BellOff className="h-5 w-5" />
            Notifications Not Supported
          </CardTitle>
          <CardDescription>
            Your browser doesn't support push notifications.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const isEnabled = permission === 'granted' && subscription !== null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Push Notifications
        </CardTitle>
        <CardDescription>
          Get instant updates about your bookings and temple events
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="notifications-toggle" className="flex flex-col gap-1">
            <span className="font-medium">Enable Notifications</span>
            <span className="text-sm text-muted-foreground">
              {permission === 'denied'
                ? 'You blocked notifications. Enable them in browser settings.'
                : isEnabled
                ? 'You will receive booking confirmations and seva reminders'
                : 'Enable to receive important updates'}
            </span>
          </Label>
          <Switch
            id="notifications-toggle"
            checked={isEnabled}
            disabled={permission === 'denied'}
            onCheckedChange={(checked) => {
              if (checked) {
                requestPermission();
              } else {
                unsubscribe();
              }
            }}
            data-testid="toggle-push-notifications"
          />
        </div>

        {isEnabled && (
          <div className="pt-2 border-t">
            <Button
              onClick={sendTestNotification}
              variant="outline"
              size="sm"
              className="w-full"
              data-testid="button-test-notification"
            >
              <Send className="h-4 w-4 mr-2" />
              Send Test Notification
            </Button>
          </div>
        )}

        <div className="text-xs text-muted-foreground pt-2 border-t">
          <p className="font-medium mb-1">You'll receive notifications for:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Seva booking confirmations</li>
            <li>Seva reminders (1 day before)</li>
            <li>Live darshan alerts</li>
            <li>Festival and special event announcements</li>
            <li>Donation receipts</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
