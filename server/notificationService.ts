import { EmailTemplateType, sendEmail } from './emailService';
import { Event, Notification, SevaBooking, Devotee } from '@shared/schema';
import { storage } from './storage';

/**
 * Creates an event notification and sends email if requested
 */
export async function createEventNotification(event: Event, adminId: number): Promise<Notification> {
  // Create notification for the event
  const notification = await storage.createNotification({
    title: `New Event: ${event.title}`,
    message: `Join us for ${event.title} on ${formatDate(event.date)} at ${event.time}. ${event.description}`,
    type: 'event',
    status: 'active',
    validFrom: new Date(),
    validUntil: new Date(event.date),
    sendEmail: true,
    targetAudience: 'all',
    targetFilters: {},
    relatedEntityType: 'event',
    relatedEntityId: event.id,
  }, adminId);

  // Schedule email sending for this notification
  await scheduleNotificationEmails(notification.id);

  return notification;
}

/**
 * Creates a seva booking confirmation notification and sends email
 */
export async function createSevaBookingNotification(
  booking: SevaBooking, 
  sevaName: string, 
  devotee: Devotee, 
  adminId: number
): Promise<Notification> {
  // Create notification for the seva booking
  const notification = await storage.createNotification({
    title: `Seva Booking Confirmation: ${sevaName}`,
    message: `Your booking for ${sevaName} on ${formatDate(booking.sevaDate)} at ${booking.sevaTime} has been confirmed.`,
    type: 'seva_booking',
    status: 'active',
    validFrom: new Date(),
    validUntil: new Date(booking.sevaDate),
    sendEmail: true,
    targetAudience: 'specific',
    targetFilters: { devoteeId: booking.devoteeId },
    relatedEntityType: 'seva_booking',
    relatedEntityId: booking.id,
  }, adminId);

  // Send confirmation email immediately
  if (devotee.email) {
    await sendEmail({
      to: devotee.email,
      subject: `Seva Booking Confirmation: ${sevaName}`,
      templateType: EmailTemplateType.SEVA_BOOKING_CONFIRMATION,
      templateData: {
        name: devotee.name,
        sevaName,
        sevaDate: formatDate(booking.sevaDate),
        sevaTime: booking.sevaTime,
        amount: booking.amount,
        transactionId: booking.transactionId || 'N/A'
      }
    });

    // Update notification to mark email as sent
    await storage.updateNotification(notification.id, {
      ...notification,
      emailSent: true
    });
  }

  return notification;
}

/**
 * Creates a general announcement notification and sends email if requested
 */
export async function createAnnouncementNotification(
  title: string, 
  message: string, 
  validUntil: Date, 
  sendEmail: boolean, 
  adminId: number
): Promise<Notification> {
  // Create notification for the announcement
  const notification = await storage.createNotification({
    title,
    message,
    type: 'general',
    status: 'active',
    validFrom: new Date(),
    validUntil,
    sendEmail,
    targetAudience: 'all',
    targetFilters: {},
    relatedEntityType: null,
    relatedEntityId: null,
  }, adminId);

  // Schedule email sending if requested
  if (sendEmail) {
    await scheduleNotificationEmails(notification.id);
  }

  return notification;
}

/**
 * Schedule sending emails for a notification
 */
export async function scheduleNotificationEmails(notificationId: number): Promise<boolean> {
  try {
    const notification = await storage.getNotificationById(notificationId);
    if (!notification || !notification.sendEmail || notification.emailSent) {
      return false;
    }

    // Get target audience based on notification settings
    const recipients = await getNotificationRecipients(notification);
    if (recipients.length === 0) {
      console.log(`No recipients found for notification ${notificationId}`);
      return false;
    }

    // Determine email template type based on notification type
    let templateType = EmailTemplateType.GENERAL_ANNOUNCEMENT;
    let templateData: Record<string, any> = {
      title: notification.title,
      message: notification.message
    };

    // Customize email template based on notification type
    if (notification.type === 'event' && notification.relatedEntityId) {
      const event = await storage.getEventById(notification.relatedEntityId);
      if (event) {
        templateType = EmailTemplateType.EVENT_NOTIFICATION;
        templateData = {
          title: event.title,
          date: formatDate(event.date),
          time: event.time,
          venue: event.venue || 'Temple premises',
          description: event.description
        };
      }
    } else if (notification.type === 'seva_booking' && notification.relatedEntityId) {
      // For seva bookings, we handle this separately in createSevaBookingNotification
      return false;
    }

    // Send emails to all recipients
    for (const recipient of recipients) {
      await sendEmail({
        to: recipient.email,
        subject: notification.title,
        templateType,
        templateData: {
          ...templateData,
          name: recipient.name
        }
      });
    }

    // Update notification to mark emails as sent
    await storage.updateNotification(notificationId, {
      ...notification,
      emailSent: true
    });

    return true;
  } catch (error) {
    console.error('Error scheduling notification emails:', error);
    return false;
  }
}

/**
 * Get notification recipients based on target audience
 */
async function getNotificationRecipients(notification: Notification): Promise<Array<{ email: string; name: string }>> {
  const recipients: Array<{ email: string; name: string }> = [];

  if (notification.targetAudience === 'all') {
    // Get all devotees with email addresses
    const devotees = await storage.getAllDevotees();
    devotees.forEach(devotee => {
      if (devotee.email) {
        recipients.push({
          email: devotee.email,
          name: devotee.name
        });
      }
    });
  } else if (notification.targetAudience === 'specific' && notification.targetFilters) {
    // Handle specific targeting
    const filters = notification.targetFilters as any;
    
    if (filters.devoteeId) {
      const devotee = await storage.getDevoteeById(filters.devoteeId);
      if (devotee && devotee.email) {
        recipients.push({
          email: devotee.email,
          name: devotee.name
        });
      }
    }
    
    // Add more filtering options as needed
  }

  return recipients;
}

/**
 * Format date to user-friendly string
 */
function formatDate(date: Date | string): string {
  if (typeof date === 'string') {
    date = new Date(date);
  }
  
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}