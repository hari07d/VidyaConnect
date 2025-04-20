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
    this.initialize();
  }
  
  /**
   * Initialize the mail service with API key
   */
  initialize() {
    try {
      const apiKey = process.env.SENDGRID_API_KEY;
      
      if (!apiKey) {
        console.warn("SENDGRID_API_KEY not found in environment variables");
        return;
      }
      
      if (!apiKey || !apiKey.startsWith('SG.')) {
        console.warn("API key does not start with \"SG.\".");
        return;
      }
      
      this.mailService.setApiKey(apiKey);
      this.initialized = true;
      console.log("SendGrid mail service initialized successfully");
    } catch (error) {
      console.error("Failed to initialize SendGrid mail service:", error);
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
      // Check if service is initialized
      if (!this.initialized) {
        console.error("Cannot send email: SendGrid mail service not initialized");
        return false;
      }
      
      // Attempt to send the email
      await this.mailService.send({
        to: params.to,
        from: params.from,
        subject: params.subject,
        text: params.text || '',
        html: params.html || '',
      });
      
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
      // Check if service is initialized
      if (!this.initialized) {
        console.error("Cannot send email: SendGrid mail service not initialized");
        return false;
      }
      
      await this.mailService.send({
        to,
        from: "notifications@poornaprajnavidyapeetha.org",
        subject,
        templateId,
        dynamicTemplateData: templateData,
      });
      
      return true;
    } catch (error) {
      console.error("SendGrid template email error:", error);
      return false;
    }
  }
}

export const emailService = new EmailService();