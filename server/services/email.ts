import { MailService } from '@sendgrid/mail';

/**
 * Email Service
 * 
 * Handles all email-related functionality using SendGrid
 */
class EmailService {
  private mailService: MailService;
  private initialized: boolean = false;
  
  constructor() {
    this.mailService = new MailService();
    // Don't initialize in constructor to avoid errors on startup
    // This will be lazily initialized when needed
  }
  
  /**
   * Initialize the mail service with API key
   */
  initialize() {
    // Skip if already initialized
    if (this.initialized) {
      return true;
    }
    
    try {
      const apiKey = process.env.SENDGRID_API_KEY;
      
      if (!apiKey) {
        console.log("SENDGRID_API_KEY not found in environment variables. Email notifications will be logged but not sent.");
        return false;
      }
      
      if (!apiKey.startsWith('SG.')) {
        console.log("SENDGRID_API_KEY doesn't have the expected format (should start with 'SG.'). Email notifications will be logged but not sent.");
        return false;
      }
      
      this.mailService.setApiKey(apiKey);
      this.initialized = true;
      console.log("SendGrid mail service initialized successfully");
      return true;
    } catch (error) {
      console.error("Failed to initialize SendGrid mail service:", error);
      return false;
    }
  }
  
  /**
   * Send an email using SendGrid
   */
  async sendEmail(params: {
    to: string;
    from: string;
    subject: string;
    text?: string;
    html?: string;
  }): Promise<boolean> {
    try {
      // Try to initialize if not already initialized
      if (!this.initialized) {
        // If initialization fails, log the email content and return
        if (!this.initialize()) {
          console.log("Email would have been sent (but SendGrid is not configured):");
          console.log(`To: ${params.to}`);
          console.log(`From: ${params.from}`);
          console.log(`Subject: ${params.subject}`);
          console.log(`Content: ${params.text || params.html}`);
          return false;
        }
      }
      
      // Attempt to send the email
      await this.mailService.send({
        to: params.to,
        from: params.from,
        subject: params.subject,
        text: params.text || '',
        html: params.html || '',
      });
      
      console.log(`Email sent successfully to ${params.to}`);
      return true;
    } catch (error) {
      console.error("SendGrid email error:", error);
      return false;
    }
  }
  
  /**
   * Send a temple notification email
   */
  async sendTemplateEmail(to: string, subject: string, templateId: string, templateData: any): Promise<boolean> {
    try {
      // Try to initialize if not already initialized
      if (!this.initialized) {
        // If initialization fails, log the email content and return
        if (!this.initialize()) {
          console.log("Template email would have been sent (but SendGrid is not configured):");
          console.log(`To: ${to}`);
          console.log(`From: notifications@poornaprajnavidyapeetha.org`);
          console.log(`Subject: ${subject}`);
          console.log(`Template ID: ${templateId}`);
          console.log(`Template Data: ${JSON.stringify(templateData, null, 2)}`);
          return false;
        }
      }
      
      await this.mailService.send({
        to,
        from: "notifications@poornaprajnavidyapeetha.org",
        subject,
        templateId,
        dynamicTemplateData: templateData,
      });
      
      console.log(`Template email sent successfully to ${to}`);
      return true;
    } catch (error) {
      console.error("SendGrid template email error:", error);
      return false;
    }
  }
}

export const emailService = new EmailService();