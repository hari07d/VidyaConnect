import { useToast } from '@/hooks/use-toast';

interface ShareData {
  title: string;
  text: string;
  url?: string;
}

export function useShare() {
  const { toast } = useToast();

  const canShare = () => {
    return typeof navigator !== 'undefined' && 'share' in navigator;
  };

  const share = async (data: ShareData) => {
    if (!canShare()) {
      // Fallback: copy to clipboard
      try {
        const shareText = `${data.title}\n${data.text}${data.url ? `\n${data.url}` : ''}`;
        await navigator.clipboard.writeText(shareText);
        toast({
          title: 'Copied to Clipboard',
          description: 'Share text has been copied. You can paste it anywhere.',
        });
        return true;
      } catch (error) {
        toast({
          title: 'Share Failed',
          description: 'Unable to share or copy to clipboard.',
          variant: 'destructive',
        });
        return false;
      }
    }

    try {
      await navigator.share(data);
      return true;
    } catch (error: any) {
      if (error.name !== 'AbortError') {
        console.error('Share failed:', error);
        toast({
          title: 'Share Failed',
          description: 'Unable to share at this time.',
          variant: 'destructive',
        });
      }
      return false;
    }
  };

  const shareSevaBooking = async (sevaName: string, date: string, bookingId?: number) => {
    return share({
      title: 'Seva Booking',
      text: `I've booked ${sevaName} for ${date} at Poornaprajna Vidyapeetha temple.${bookingId ? ` Booking ID: ${bookingId}` : ''}`,
      url: window.location.origin + '/seva-booking'
    });
  };

  const shareDonation = async (amount: number, purpose?: string) => {
    return share({
      title: 'Temple Donation',
      text: `I've made a donation of ₹${amount}${purpose ? ` for ${purpose}` : ''} to Poornaprajna Vidyapeetha temple.`,
      url: window.location.origin + '/donations'
    });
  };

  const shareEvent = async (eventName: string, eventDate: string) => {
    return share({
      title: eventName,
      text: `Join me for ${eventName} on ${eventDate} at Poornaprajna Vidyapeetha temple.`,
      url: window.location.origin
    });
  };

  return {
    canShare: canShare(),
    share,
    shareSevaBooking,
    shareDonation,
    shareEvent,
  };
}
