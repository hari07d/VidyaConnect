import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export function useBiometric() {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    checkBiometricAvailability();
  }, []);

  const checkBiometricAvailability = async () => {
    // Check if Web Authentication API is supported
    if (!window.PublicKeyCredential) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);

    try {
      // Check if biometric authentication is available
      const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      setIsAvailable(available);
    } catch (error) {
      console.error('Biometric check error:', error);
      setIsAvailable(false);
    }
  };

  const registerBiometric = async (userId: number, username: string) => {
    if (!isAvailable) {
      toast({
        title: 'Not Available',
        description: 'Biometric authentication is not available on this device.',
        variant: 'destructive',
      });
      return false;
    }

    try {
      // Generate challenge from server (in real implementation)
      const challenge = new Uint8Array(32);
      crypto.getRandomValues(challenge);

      const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
        challenge,
        rp: {
          name: 'Poornaprajna Vidyapeetha',
          id: window.location.hostname,
        },
        user: {
          id: new Uint8Array(16),
          name: username,
          displayName: username,
        },
        pubKeyCredParams: [
          { alg: -7, type: 'public-key' },  // ES256
          { alg: -257, type: 'public-key' }, // RS256
        ],
        authenticatorSelection: {
          authenticatorAttachment: 'platform',
          userVerification: 'required',
        },
        timeout: 60000,
      };

      const credential = await navigator.credentials.create({
        publicKey: publicKeyCredentialCreationOptions,
      });

      if (credential) {
        // Store credential ID for this user (send to server)
        localStorage.setItem(`biometric_${userId}`, credential.id);

        toast({
          title: 'Biometric Registered',
          description: 'You can now use fingerprint or face ID to sign in.',
        });

        return true;
      }

      return false;
    } catch (error: any) {
      console.error('Biometric registration error:', error);
      
      if (error.name === 'NotAllowedError') {
        toast({
          title: 'Registration Cancelled',
          description: 'Biometric registration was cancelled.',
        });
      } else {
        toast({
          title: 'Registration Failed',
          description: 'Failed to register biometric authentication.',
          variant: 'destructive',
        });
      }

      return false;
    }
  };

  const authenticateWithBiometric = async (userId: number) => {
    if (!isAvailable) {
      toast({
        title: 'Not Available',
        description: 'Biometric authentication is not available on this device.',
        variant: 'destructive',
      });
      return false;
    }

    const credentialId = localStorage.getItem(`biometric_${userId}`);
    if (!credentialId) {
      toast({
        title: 'Not Registered',
        description: 'Please register biometric authentication first.',
        variant: 'destructive',
      });
      return false;
    }

    try {
      // Generate challenge from server (in real implementation)
      const challenge = new Uint8Array(32);
      crypto.getRandomValues(challenge);

      const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
        challenge,
        allowCredentials: [{
          id: Uint8Array.from(atob(credentialId), c => c.charCodeAt(0)),
          type: 'public-key',
        }],
        userVerification: 'required',
        timeout: 60000,
      };

      const assertion = await navigator.credentials.get({
        publicKey: publicKeyCredentialRequestOptions,
      });

      if (assertion) {
        // Verify assertion with server
        toast({
          title: 'Authentication Successful',
          description: 'You are now signed in.',
        });

        return true;
      }

      return false;
    } catch (error: any) {
      console.error('Biometric authentication error:', error);

      if (error.name === 'NotAllowedError') {
        toast({
          title: 'Authentication Cancelled',
          description: 'Biometric authentication was cancelled.',
        });
      } else {
        toast({
          title: 'Authentication Failed',
          description: 'Failed to authenticate with biometrics.',
          variant: 'destructive',
        });
      }

      return false;
    }
  };

  return {
    isSupported,
    isAvailable,
    registerBiometric,
    authenticateWithBiometric,
  };
}
