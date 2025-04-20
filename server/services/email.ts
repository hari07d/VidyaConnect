import { MailService } from '@sendgrid/mail';
import { Notification } from '@shared/schema';

// Check for SendGrid API key
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || '';
if (SENDGRID_API_KEY === '') {
  console.warn("Warning: SENDGRID_API_KEY environment variable is not set. Email notifications will not work correctly.");
}

const mailService = new MailService();
mailService.setApiKey(SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

// Default sender email - this should be updated with the temple's official email
const DEFAULT_SENDER = 'notifications@poornaprajnavidyapeetha.org';

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await mailService.send({
      to: params.to,
      from: DEFAULT_SENDER,
      subject: params.subject,
      text: params.text,
      html: params.html || params.text,
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendEventNotification(
  email: string, 
  eventTitle: string, 
  eventDate: string,
  eventTime: string,
  eventVenue: string,
  eventDescription: string
): Promise<boolean> {
  const subject = `Event Notification: ${eventTitle}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h1 style="color: #FF7722; margin: 0;">Sri Pejawara Adhokshaja Matha</h1>
        <h2 style="color: #333; margin: 5px 0;">Poornaprajna Vidyapeetha</h2>
      </div>
      <div style="background-color: #FFF6EC; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
        <h2 style="color: #FF7722; margin-top: 0;">${eventTitle}</h2>
        <p style="margin: 5px 0;"><strong>Date:</strong> ${eventDate}</p>
        <p style="margin: 5px 0;"><strong>Time:</strong> ${eventTime}</p>
        <p style="margin: 5px 0;"><strong>Venue:</strong> ${eventVenue}</p>
        <div style="margin-top: 15px;">
          <p>${eventDescription}</p>
        </div>
      </div>
      <div style="text-align: center; color: #666; font-size: 12px; margin-top: 20px;">
        <p>This is an automated notification from Poornaprajna Vidyapeetha.</p>
        <p>If you have any questions, please contact us at info@poornaprajnavidyapeetha.org</p>
      </div>
    </div>
  `;
  
  return sendEmail({
    to: email,
    subject,
    html
  });
}

export async function sendSevaBookingNotification(
  email: string,
  devoteeId: number,
  sevaName: string,
  sevaDate: string,
  sevaTime: string,
  amount: string,
  bookingId: number,
  status: string
): Promise<boolean> {
  const subject = `Seva Booking Confirmation: ${sevaName}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h1 style="color: #FF7722; margin: 0;">Sri Pejawara Adhokshaja Matha</h1>
        <h2 style="color: #333; margin: 5px 0;">Poornaprajna Vidyapeetha</h2>
      </div>
      <div style="background-color: #FFF6EC; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
        <h2 style="color: #FF7722; margin-top: 0;">Seva Booking ${status === 'confirmed' ? 'Confirmation' : 'Update'}</h2>
        <p style="margin: 5px 0;"><strong>Booking ID:</strong> ${bookingId}</p>
        <p style="margin: 5px 0;"><strong>Seva Name:</strong> ${sevaName}</p>
        <p style="margin: 5px 0;"><strong>Date:</strong> ${sevaDate}</p>
        <p style="margin: 5px 0;"><strong>Time:</strong> ${sevaTime}</p>
        <p style="margin: 5px 0;"><strong>Amount:</strong> ₹${amount}</p>
        <p style="margin: 5px 0;"><strong>Status:</strong> <span style="color: ${status === 'confirmed' ? '#2E7D32' : status === 'cancelled' ? '#D32F2F' : '#FFA000'}">${status.toUpperCase()}</span></p>
      </div>
      <div style="text-align: center; margin-top: 20px;">
        <p>Thank you for your devotion and support.</p>
        <p>ॐ नमो नारायणाय</p>
      </div>
      <div style="text-align: center; color: #666; font-size: 12px; margin-top: 20px;">
        <p>This is an automated notification from Poornaprajna Vidyapeetha.</p>
        <p>If you have any questions, please contact us at info@poornaprajnavidyapeetha.org</p>
      </div>
    </div>
  `;
  
  return sendEmail({
    to: email,
    subject,
    html
  });
}

export async function sendGeneralNotification(
  email: string,
  notification: Notification
): Promise<boolean> {
  return sendEmail({
    to: email,
    subject: notification.title,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="color: #FF7722; margin: 0;">Sri Pejawara Adhokshaja Matha</h1>
          <h2 style="color: #333; margin: 5px 0;">Poornaprajna Vidyapeetha</h2>
        </div>
        <div style="background-color: #FFF6EC; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
          <h2 style="color: #FF7722; margin-top: 0;">${notification.title}</h2>
          <div style="margin-top: 15px;">
            <p>${notification.message}</p>
          </div>
        </div>
        <div style="text-align: center; color: #666; font-size: 12px; margin-top: 20px;">
          <p>This is an automated notification from Poornaprajna Vidyapeetha.</p>
          <p>If you have any questions, please contact us at info@poornaprajnavidyapeetha.org</p>
        </div>
      </div>
    `
  });
}