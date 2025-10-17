import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle } from "lucide-react";

export function PWADocumentation() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>PWA Implementation Status</CardTitle>
          <CardDescription>
            Current state of Progressive Web App features
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Manifest & Installability</h4>
                <p className="text-sm text-muted-foreground">
                  App manifest configured with icons, theme colors, and shortcuts. Install prompt appears when criteria are met.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Service Worker & Offline Caching</h4>
                <p className="text-sm text-muted-foreground">
                  Service worker registered with network-first caching strategy. API responses cached for offline access.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Offline Indicator</h4>
                <p className="text-sm text-muted-foreground">
                  Visual indicator shows online/offline status with smooth transitions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Share API Integration</h4>
                <p className="text-sm text-muted-foreground">
                  Native share functionality for bookings and events. Falls back to clipboard on unsupported devices.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Calendar Integration</h4>
                <p className="text-sm text-muted-foreground">
                  Export events to calendar via iCal format or Google Calendar link.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Push Notifications (Prototype)</h4>
                <p className="text-sm text-muted-foreground">
                  Basic notification permission handling implemented. <strong>Production deployment requires:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 ml-4">
                  <li>VAPID keys configuration (VITE_VAPID_PUBLIC_KEY)</li>
                  <li>Backend web-push library integration</li>
                  <li>Subscription storage in database</li>
                  <li>Notification delivery service</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium">QR Code Scanner (Prototype)</h4>
                <p className="text-sm text-muted-foreground">
                  Camera access implemented. <strong>Production deployment requires:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 ml-4">
                  <li>QR decoding library (e.g., jsQR or @zxing/library)</li>
                  <li>Frame processing implementation</li>
                  <li>Result validation and handling</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Biometric Authentication (Prototype)</h4>
                <p className="text-sm text-muted-foreground">
                  WebAuthn API integration started. <strong>Production deployment requires:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 ml-4">
                  <li>Server-side credential storage</li>
                  <li>Challenge generation and verification</li>
                  <li>Session management integration</li>
                  <li>Fallback authentication method</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Background Sync (Prototype)</h4>
                <p className="text-sm text-muted-foreground">
                  IndexedDB storage and sync handlers ready. <strong>Production deployment requires:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 ml-4">
                  <li>Integration with booking and donation forms</li>
                  <li>Conflict resolution strategy</li>
                  <li>Error handling and retry logic</li>
                  <li>User notification on sync completion</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-amber-200 bg-amber-50/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            Important Notes for Production
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            <strong>Service Worker:</strong> The current implementation uses a network-first strategy for API requests. 
            For production, consider using Workbox or Vite PWA plugin for better asset precaching and cache management.
          </p>
          <p>
            <strong>Security:</strong> Biometric authentication currently stores credentials client-side only. 
            Implement server-side verification before using in production.
          </p>
          <p>
            <strong>Push Notifications:</strong> Generate VAPID keys using <code>web-push generate-vapid-keys</code> 
            and configure them in environment variables.
          </p>
          <p>
            <strong>Browser Support:</strong> Some features (background sync, biometric auth) have limited browser support. 
            Always check feature availability before use.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
