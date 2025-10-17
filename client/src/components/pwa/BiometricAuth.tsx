import { Fingerprint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useBiometric } from '@/hooks/useBiometric';
import { useState } from 'react';

interface BiometricAuthProps {
  userId?: number;
  username?: string;
}

export function BiometricAuth({ userId = 1, username = 'devotee' }: BiometricAuthProps) {
  const { isSupported, isAvailable, registerBiometric, authenticateWithBiometric } = useBiometric();
  const [isRegistered, setIsRegistered] = useState(() => {
    return localStorage.getItem(`biometric_${userId}`) !== null;
  });

  if (!isSupported) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Fingerprint className="h-5 w-5" />
            Biometric Authentication
          </CardTitle>
          <CardDescription>
            Your device doesn't support biometric authentication.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (!isAvailable) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Fingerprint className="h-5 w-5" />
            Biometric Authentication
          </CardTitle>
          <CardDescription>
            No biometric sensors detected. Please set up fingerprint or face ID on your device first.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const handleToggle = async (checked: boolean) => {
    if (checked) {
      const success = await registerBiometric(userId, username);
      setIsRegistered(success);
    } else {
      localStorage.removeItem(`biometric_${userId}`);
      setIsRegistered(false);
    }
  };

  const handleTestAuth = async () => {
    await authenticateWithBiometric(userId);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Fingerprint className="h-5 w-5" />
          Biometric Authentication
        </CardTitle>
        <CardDescription>
          Use fingerprint or face ID to sign in quickly and securely
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="biometric-toggle" className="flex flex-col gap-1">
            <span className="font-medium">Enable Biometric Sign-In</span>
            <span className="text-sm text-muted-foreground">
              {isRegistered
                ? 'Use your fingerprint or face to sign in'
                : 'Set up biometric authentication for quick access'}
            </span>
          </Label>
          <Switch
            id="biometric-toggle"
            checked={isRegistered}
            onCheckedChange={handleToggle}
            data-testid="toggle-biometric-auth"
          />
        </div>

        {isRegistered && (
          <div className="pt-2 border-t">
            <Button
              onClick={handleTestAuth}
              variant="outline"
              size="sm"
              className="w-full"
              data-testid="button-test-biometric"
            >
              <Fingerprint className="h-4 w-4 mr-2" />
              Test Biometric Sign-In
            </Button>
          </div>
        )}

        <div className="text-xs text-muted-foreground pt-2 border-t">
          <p className="font-medium mb-1">Supported biometric methods:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Fingerprint scanner</li>
            <li>Face ID / Face recognition</li>
            <li>Other platform authenticators</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
