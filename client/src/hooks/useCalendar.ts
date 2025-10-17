import { useToast } from '@/hooks/use-toast';

interface CalendarEvent {
  title: string;
  description?: string;
  location?: string;
  startDate: Date;
  endDate?: Date;
}

export function useCalendar() {
  const { toast } = useToast();

  const addToCalendar = async (event: CalendarEvent) => {
    // Create iCalendar format
    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const startTime = formatDate(event.startDate);
    const endTime = event.endDate ? formatDate(event.endDate) : formatDate(new Date(event.startDate.getTime() + 60 * 60 * 1000)); // Default 1 hour

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Poornaprajna Vidyapeetha//Temple App//EN',
      'BEGIN:VEVENT',
      `DTSTART:${startTime}`,
      `DTEND:${endTime}`,
      `SUMMARY:${event.title}`,
      event.description ? `DESCRIPTION:${event.description}` : '',
      event.location ? `LOCATION:${event.location}` : '',
      'END:VEVENT',
      'END:VCALENDAR'
    ].filter(Boolean).join('\r\n');

    try {
      // For mobile devices with file download support
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${event.title.replace(/\s+/g, '_')}.ics`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast({
        title: 'Calendar Event Created',
        description: 'Event file downloaded. Open it to add to your calendar.',
      });

      return true;
    } catch (error) {
      console.error('Calendar export failed:', error);
      
      // Fallback: Try Google Calendar
      const googleCalendarUrl = createGoogleCalendarUrl(event);
      window.open(googleCalendarUrl, '_blank');
      
      toast({
        title: 'Opening Calendar',
        description: 'Adding event to Google Calendar...',
      });
      
      return true;
    }
  };

  const createGoogleCalendarUrl = (event: CalendarEvent) => {
    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: event.title,
      dates: `${formatDate(event.startDate)}/${event.endDate ? formatDate(event.endDate) : formatDate(new Date(event.startDate.getTime() + 60 * 60 * 1000))}`,
      details: event.description || '',
      location: event.location || 'Poornaprajna Vidyapeetha Temple',
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const addSevaToCalendar = async (sevaName: string, date: string, time?: string) => {
    const eventDate = new Date(date);
    if (time) {
      const [hours, minutes] = time.split(':');
      eventDate.setHours(parseInt(hours), parseInt(minutes));
    }

    return addToCalendar({
      title: `Seva: ${sevaName}`,
      description: `Seva booking at Poornaprajna Vidyapeetha Temple`,
      location: 'Poornaprajna Vidyapeetha Temple, Bangalore',
      startDate: eventDate,
      endDate: new Date(eventDate.getTime() + 60 * 60 * 1000), // 1 hour duration
    });
  };

  const addEventToCalendar = async (eventName: string, eventDate: string, description?: string) => {
    return addToCalendar({
      title: eventName,
      description: description || `Temple event at Poornaprajna Vidyapeetha`,
      location: 'Poornaprajna Vidyapeetha Temple, Bangalore',
      startDate: new Date(eventDate),
    });
  };

  return {
    addToCalendar,
    addSevaToCalendar,
    addEventToCalendar,
  };
}
