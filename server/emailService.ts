import { MailService } from '@sendgrid/mail';

// Initialize SendGrid with API key
const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY!);

// Define email template types
export enum EmailTemplateType {
  EVENT_NOTIFICATION = 'event_notification',
  SEVA_BOOKING_CONFIRMATION = 'seva_booking_confirmation',
  SEVA_BOOKING_REMINDER = 'seva_booking_reminder',
  GENERAL_ANNOUNCEMENT = 'general_announcement',
}

// Email params interface
export interface EmailParams {
  to: string;
  subject: string;
  templateType: EmailTemplateType;
  templateData: Record<string, any>;
  from?: string;
}

/**
 * Generate email content based on template type and data
 */
function generateEmailContent(templateType: EmailTemplateType, data: Record<string, any>): { text: string; html: string } {
  let text = '';
  let html = '';

  switch (templateType) {
    case EmailTemplateType.EVENT_NOTIFICATION:
      text = `Dear ${data.name || 'Devotee'},\n\nWe are pleased to inform you about an upcoming event at Sri Pejawara Adhokshaja Matha:\n\nEvent: ${data.title}\nDate: ${data.date}\nTime: ${data.time}\nVenue: ${data.venue || 'Temple premises'}\n\n${data.description || ''}\n\nWe look forward to your presence.\n\nWarm regards,\nSri Pejawara Adhokshaja Matha`;
      
      html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #FF7722;">Sri Pejawara Adhokshaja Matha</h1>
            <p style="font-style: italic; color: #666;">Poornaprajna Vidyapeetha</p>
          </div>
          <p>Dear ${data.name || 'Devotee'},</p>
          <p>We are pleased to inform you about an upcoming event at our temple:</p>
          <div style="background-color: #FFF3E0; padding: 15px; border-left: 4px solid #FF7722; margin: 15px 0;">
            <h2 style="color: #FF7722; margin-top: 0;">${data.title}</h2>
            <p><strong>Date:</strong> ${data.date}</p>
            <p><strong>Time:</strong> ${data.time}</p>
            <p><strong>Venue:</strong> ${data.venue || 'Temple premises'}</p>
            ${data.description ? `<p>${data.description}</p>` : ''}
          </div>
          <p>We look forward to your presence.</p>
          <p>Warm regards,<br>Sri Pejawara Adhokshaja Matha</p>
          <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #999;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;
      break;

    case EmailTemplateType.SEVA_BOOKING_CONFIRMATION:
      text = `Dear ${data.name || 'Devotee'},\n\nThank you for booking a seva at Sri Pejawara Adhokshaja Matha.\n\nSeva: ${data.sevaName}\nDate: ${data.sevaDate}\nTime: ${data.sevaTime}\nAmount: ₹${data.amount}\nTransaction ID: ${data.transactionId || 'N/A'}\n\n${data.instructions || ''}\n\nWarm regards,\nSri Pejawara Adhokshaja Matha`;
      
      html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #FF7722;">Sri Pejawara Adhokshaja Matha</h1>
            <p style="font-style: italic; color: #666;">Poornaprajna Vidyapeetha</p>
          </div>
          <p>Dear ${data.name || 'Devotee'},</p>
          <p>Thank you for booking a seva at our temple. Your booking has been confirmed.</p>
          <div style="background-color: #FFF3E0; padding: 15px; border-left: 4px solid #FF7722; margin: 15px 0;">
            <h2 style="color: #FF7722; margin-top: 0;">${data.sevaName}</h2>
            <p><strong>Date:</strong> ${data.sevaDate}</p>
            <p><strong>Time:</strong> ${data.sevaTime}</p>
            <p><strong>Amount:</strong> ₹${data.amount}</p>
            <p><strong>Transaction ID:</strong> ${data.transactionId || 'N/A'}</p>
            ${data.instructions ? `<p><strong>Special Instructions:</strong> ${data.instructions}</p>` : ''}
          </div>
          <p>Please save this email for your reference. You may be asked to present this confirmation at the temple.</p>
          <p>Warm regards,<br>Sri Pejawara Adhokshaja Matha</p>
          <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #999;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;
      break;

    case EmailTemplateType.SEVA_BOOKING_REMINDER:
      text = `Dear ${data.name || 'Devotee'},\n\nThis is a reminder for your upcoming seva at Sri Pejawara Adhokshaja Matha.\n\nSeva: ${data.sevaName}\nDate: ${data.sevaDate} (Tomorrow)\nTime: ${data.sevaTime}\n\n${data.specialInstructions || ''}\n\nWarm regards,\nSri Pejawara Adhokshaja Matha`;
      
      html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #FF7722;">Sri Pejawara Adhokshaja Matha</h1>
            <p style="font-style: italic; color: #666;">Poornaprajna Vidyapeetha</p>
          </div>
          <p>Dear ${data.name || 'Devotee'},</p>
          <p>This is a friendly reminder about your upcoming seva at our temple:</p>
          <div style="background-color: #FFF3E0; padding: 15px; border-left: 4px solid #FF7722; margin: 15px 0;">
            <h2 style="color: #FF7722; margin-top: 0;">${data.sevaName}</h2>
            <p><strong>Date:</strong> ${data.sevaDate} (Tomorrow)</p>
            <p><strong>Time:</strong> ${data.sevaTime}</p>
            ${data.specialInstructions ? `<p><strong>Special Instructions:</strong> ${data.specialInstructions}</p>` : ''}
          </div>
          <p>We look forward to seeing you at the temple.</p>
          <p>Warm regards,<br>Sri Pejawara Adhokshaja Matha</p>
          <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #999;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;
      break;

    case EmailTemplateType.GENERAL_ANNOUNCEMENT:
      text = `Dear ${data.name || 'Devotee'},\n\n${data.title}\n\n${data.message}\n\nWarm regards,\nSri Pejawara Adhokshaja Matha`;
      
      html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #FF7722;">Sri Pejawara Adhokshaja Matha</h1>
            <p style="font-style: italic; color: #666;">Poornaprajna Vidyapeetha</p>
          </div>
          <p>Dear ${data.name || 'Devotee'},</p>
          <div style="background-color: #FFF3E0; padding: 15px; border-left: 4px solid #FF7722; margin: 15px 0;">
            <h2 style="color: #FF7722; margin-top: 0;">${data.title}</h2>
            <p>${data.message}</p>
          </div>
          <p>Warm regards,<br>Sri Pejawara Adhokshaja Matha</p>
          <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #999;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;
      break;

    default:
      text = `Dear ${data.name || 'Devotee'},\n\n${data.message || 'Thank you for your continued support to Sri Pejawara Adhokshaja Matha.'}\n\nWarm regards,\nSri Pejawara Adhokshaja Matha`;
      
      html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #FF7722;">Sri Pejawara Adhokshaja Matha</h1>
            <p style="font-style: italic; color: #666;">Poornaprajna Vidyapeetha</p>
          </div>
          <p>Dear ${data.name || 'Devotee'},</p>
          <p>${data.message || 'Thank you for your continued support to Sri Pejawara Adhokshaja Matha.'}</p>
          <p>Warm regards,<br>Sri Pejawara Adhokshaja Matha</p>
          <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #999;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;
  }

  return { text, html };
}

/**
 * Send an email notification using SendGrid
 */
export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    const { to, subject, templateType, templateData, from = 'noreply@poornaprajnavidyapeetha.org' } = params;
    
    const { text, html } = generateEmailContent(templateType, templateData);
    
    await mailService.send({
      to,
      from,
      subject,
      text,
      html
    });
    
    console.log(`Email sent successfully to ${to}`);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

/**
 * Send bulk emails to multiple recipients
 */
export async function sendBulkEmails(recipients: string[], params: Omit<EmailParams, 'to'>): Promise<{ success: number; failed: number }> {
  let success = 0;
  let failed = 0;

  for (const recipient of recipients) {
    const result = await sendEmail({
      ...params,
      to: recipient
    });

    if (result) {
      success++;
    } else {
      failed++;
    }
  }

  return { success, failed };
}