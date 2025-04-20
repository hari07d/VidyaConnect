import { storage } from "../storage";
import { emailService } from "./email.js";

/**
 * Notification Center Service
 * 
 * This service handles all notification-related logic:
 * - Broadcasting notifications to devotees
 * - Sending notifications to specific devotees
 * - Creating notifications for events and seva bookings
 */
class NotificationCenter {
  /**
   * Broadcast a notification to all active devotees
   */
  async broadcastNotification(notificationId: number) {
    try {
      // Get notification details
      const notification = await storage.getNotificationById(notificationId);
      if (!notification) {
        throw new Error("Notification not found");
      }
      
      // Get all active devotees
      const devotees = await storage.getAllDevotees();
      
      // Send emails to all devotees who have an email address
      let successCount = 0;
      let failedCount = 0;
      
      const emailPromises = devotees
        .filter(devotee => devotee.email && devotee.isActive)
        .map(async (devotee) => {
          try {
            await this.sendEmailNotification(devotee.email as string, notification);
            successCount++;
            return true;
          } catch (error) {
            console.error(`Failed to send notification email to ${devotee.email}:`, error);
            failedCount++;
            return false;
          }
        });
      
      await Promise.all(emailPromises);
      
      return {
        success: successCount,
        failed: failedCount,
        total: devotees.filter(d => d.email && d.isActive).length
      };
    } catch (error) {
      console.error("Error broadcasting notification:", error);
      throw error;
    }
  }
  
  /**
   * Send a notification to a specific devotee
   */
  async sendNotificationToDevotee(devoteeId: number, notificationId: number) {
    try {
      // Get devotee details
      const devotee = await storage.getDevoteeById(devoteeId);
      if (!devotee) {
        throw new Error("Devotee not found");
      }
      
      // Get notification details
      const notification = await storage.getNotificationById(notificationId);
      if (!notification) {
        throw new Error("Notification not found");
      }
      
      // Check if devotee has email
      if (!devotee.email) {
        console.warn(`Cannot send notification to devotee ${devoteeId}: No email address`);
        return false;
      }
      
      // Send email notification
      await this.sendEmailNotification(devotee.email, notification);
      
      return true;
    } catch (error) {
      console.error("Error sending notification to devotee:", error);
      return false;
    }
  }
  
  /**
   * Send email notification
   */
  private async sendEmailNotification(email: string, notification: any) {
    const { title, message, type } = notification;
    
    let subjectPrefix = "";
    if (type === "event") {
      subjectPrefix = "Event: ";
    } else if (type === "seva_booking") {
      subjectPrefix = "Seva Booking: ";
    } else if (type === "announcement") {
      subjectPrefix = "Temple Announcement: ";
    }
    
    await emailService.sendEmail({
      to: email,
      from: "notifications@poornaprajnavidyapeetha.org",
      subject: `${subjectPrefix}${title}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
          <div style="background-color: #FF7F00; padding: 15px; border-radius: 5px 5px 0 0; margin: -20px -20px 20px -20px;">
            <h2 style="color: white; margin: 0;">${title}</h2>
          </div>
          <p style="font-size: 16px; line-height: 1.5; color: #333;">${message}</p>
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; color: #777; font-size: 12px;">
            <p>This is an automated message from Poornaprajna Vidyapeetha. Please do not reply to this email.</p>
            <p>If you no longer wish to receive these notifications, please update your preferences in your account settings.</p>
          </div>
        </div>
      `
    });
  }
  
  /**
   * Create and send notification when a new event is created
   */
  async notifyEventCreated(eventId: number) {
    try {
      // Get event details
      const event = await storage.getEventById(eventId);
      if (!event) {
        throw new Error("Event not found");
      }
      
      // Create notification
      const notification = await storage.createNotification({
        title: `New Event: ${event.title}`,
        message: `A new event "${event.title}" has been scheduled for ${event.date} at ${event.time}. ${event.description}`,
        type: "event",
        status: "active",
        validFrom: new Date(),
        validUntil: new Date(event.date),
      }, event.createdBy);
      
      // Broadcast notification
      await this.broadcastNotification(notification.id);
      
      return notification;
    } catch (error) {
      console.error("Error creating event notification:", error);
      throw error;
    }
  }
  
  /**
   * Create and send notification when a seva booking status changes
   */
  async notifySevaBookingStatusChanged(bookingId: number) {
    try {
      // Get booking details
      const booking = await storage.getSevaBookingById(bookingId);
      if (!booking) {
        throw new Error("Booking not found");
      }
      
      // Get seva item details
      const sevaItem = await storage.getSevaItemById(booking.sevaItemId);
      if (!sevaItem) {
        throw new Error("Seva item not found");
      }
      
      // Get devotee details
      const devotee = await storage.getDevoteeById(booking.devoteeId);
      if (!devotee) {
        throw new Error("Devotee not found");
      }
      
      // Create status-specific message
      let statusMessage = "";
      let notificationTitle = "";
      
      switch (booking.status) {
        case "confirmed":
          notificationTitle = `Seva Booking Confirmed: ${sevaItem.name}`;
          statusMessage = `Your booking for ${sevaItem.name} on ${booking.sevaDate} at ${booking.sevaTime} has been confirmed. Thank you for your seva contribution.`;
          break;
        case "completed":
          notificationTitle = `Seva Completed: ${sevaItem.name}`;
          statusMessage = `Your seva ${sevaItem.name} scheduled for ${booking.sevaDate} at ${booking.sevaTime} has been completed. We thank you for your devotion and contribution.`;
          break;
        case "cancelled":
          notificationTitle = `Seva Booking Cancelled: ${sevaItem.name}`;
          statusMessage = `Your booking for ${sevaItem.name} on ${booking.sevaDate} at ${booking.sevaTime} has been cancelled. If you believe this is an error, please contact the temple administration.`;
          break;
        default:
          notificationTitle = `Seva Booking Update: ${sevaItem.name}`;
          statusMessage = `There has been an update to your booking for ${sevaItem.name} on ${booking.sevaDate} at ${booking.sevaTime}. The current status is: ${booking.status}.`;
      }
      
      // Create notification
      const notification = await storage.createNotification({
        title: notificationTitle,
        message: statusMessage,
        type: "seva_booking",
        status: "active",
        validFrom: new Date(),
        validUntil: new Date(new Date().setDate(new Date().getDate() + 30)), // Valid for 30 days
      }, 1); // Admin ID 1 as default creator
      
      // Send notification to specific devotee
      if (devotee.email) {
        await this.sendNotificationToDevotee(devotee.id, notification.id);
      }
      
      return notification;
    } catch (error) {
      console.error("Error creating seva booking notification:", error);
      throw error;
    }
  }
}

export const notificationCenter = new NotificationCenter();