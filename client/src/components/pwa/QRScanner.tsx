import { useEffect, useState } from 'react';
import { Camera, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCamera } from '@/hooks/useCamera';

interface QRScannerProps {
  onScan: (data: string) => void;
  onClose: () => void;
}

export function QRScanner({ onScan, onClose }: QRScannerProps) {
  const { isActive, videoRef, startCamera, stopCamera } = useCamera();
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  useEffect(() => {
    if (!isActive || scanning) return;

    setScanning(true);
    const interval = setInterval(() => {
      // In a real implementation, you would use a QR code detection library here
      // For now, this is a placeholder
      // Example: using jsQR or @zxing/library
    }, 100);

    return () => {
      clearInterval(interval);
      setScanning(false);
    };
  }, [isActive, scanning]);

  const handleClose = () => {
    stopCamera();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <div className="relative w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-64 border-4 border-white rounded-lg relative">
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-orange-500" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-orange-500" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-orange-500" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-orange-500" />
          </div>
        </div>

        <div className="absolute top-4 left-4 right-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-orange-600" />
                <span className="font-medium">Scan QR Code</span>
              </div>
              <Button
                onClick={handleClose}
                variant="ghost"
                size="sm"
                data-testid="button-close-scanner"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </Card>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <Card className="p-4 text-center">
            <p className="text-sm text-muted-foreground">
              Position the QR code within the frame
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
