import { Devotee, Event, Notification, SevaBooking } from '@shared/schema';
import { storage } from '../storage';
import { sendEventNotification, sendSevaBookingNotification, sendGeneralNotification } from './email';

/**
 * Notification Center handles sending notifications to devotees
 * Uses a pub-sub pattern where various events trigger notifications
 */
class NotificationCenter {
  /**
   * Send a notification to a specific devotee
   */
  async sendNotificationToDevotee(
    devoteeId: number,
    notificationId: number
  ): Promise<boolean> {
    try {
      const devotee = await storage.getDevoteeById(devoteeId);
      const notification = await storage.getNotificationById(notificationId);
      
      if (!devotee || !notification) {
        console.error('Devotee or notification not found');
        return false;
      }
      
      if (!devotee.email) {
        console.error('Devotee has no email address');
        return false;
      }
      
      return await sendGeneralNotification(devotee.email, notification);
    } catch (error) {
      console.error('Error sending notification:', error);
      return false;
    }
  }
  
  /**
   * Send a notification to all active devotees
   */
  async broadcastNotification(notificationId: number): Promise<{
    success: number;
    failed: number;
    total: number;
  }> {
    const results = {
      success: 0,
      failed: 0,
      total: 0
    };
    
    try {
      const notification = await storage.getNotificationById(notificationId);
      if (!notification) {
        console.error('Notification not found');
        return results;
      }
      
      const devotees = await storage.getAllDevotees();
      const activeDevotees = devotees.filter(d => d.isActive && d.email);
      
      results.total = activeDevotees.length;
      
      for (const devotee of activeDevotees) {
        try {
          if (!devotee.email) continue;
          
          const success = await sendGeneralNotification(devotee.email, notification);
          if (success) {
            results.success++;
          } else {
            results.failed++;
          }
        } catch (error) {
          console.error(`Error sending notification to devotee ${devotee.id}:`, error);
          results.failed++;
        }
      }
      
      return results;
    } catch (error) {
      console.error('Error broadcasting notification:', error);
      return results;
    }
  }
  
  /**
   * Handle event creation or update - notify relevant devotees
   */
  async notifyEventCreated(eventId: number): Promise<void> {
    try {
      const event = await storage.getEventById(eventId);
      if (!event) return;
      
      // Format date as a string if it's a Date object
      const eventDate = typeof event.date === 'string' 
        ? event.date 
        : new Date(event.date).toISOString().split('T')[0];
      
      // Create a notification for this event
      const notificationData = {
        title: `New Event: ${event.title}`,
        message: `A new event "${event.title}" has been scheduled for ${eventDate}. ${event.description}`,
        type: 'event',
        status: 'active',
        validFrom: new Date(),
        validUntil: new Date(eventDate),
      };
      
      const notificationId = (await storage.createNotification(notificationData, event.createdBy)).id;
      
      // Broadcast this notification to all active devotees
      await this.broadcastNotification(notificationId);
    } catch (error) {
      console.error('Error notifying event creation:', error);
    }
  }
  
  /**
   * Handle seva booking status change
   */
  async notifySevaBookingStatusChanged(bookingId: number): Promise<void> {
    try {
      const booking = await storage.getSevaBookingById(bookingId);
      if (!booking) return;
      
      const devotee = await storage.getDevoteeById(booking.devoteeId);
      const sevaItem = await storage.getSevaItemById(booking.sevaItemId);
      
      if (!devotee || !sevaItem || !devotee.email) return;
      
      // Format the seva date
      const sevaDate = typeof booking.sevaDate === 'string' 
        ? booking.sevaDate 
        : new Date(booking.sevaDate).toISOString().split('T')[0];
      
      // Send an email notification about the booking status
      await sendSevaBookingNotification(
        devotee.email,
        devotee.id,
        sevaItem.name,
        sevaDate,
        booking.sevaTime,
        booking.amount.toString(),
        booking.id,
        booking.status
      );
      
      // Create a notification record
      const notificationData = {
        title: `Seva Booking ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}`,
        message: `Your booking for ${sevaItem.name} scheduled on ${sevaDate} at ${booking.sevaTime} has been ${booking.status}.`,
        type: 'seva_booking',
        status: 'active',
        validFrom: new Date(),
        validUntil: new Date(sevaDate),
      };
      
      await storage.createNotification(notificationData, 1); // admin ID 1 as system
    } catch (error) {
      console.error('Error notifying seva booking status change:', error);
    }
  }
}

// Export singleton instance
export const notificationCenter = new NotificationCenter();