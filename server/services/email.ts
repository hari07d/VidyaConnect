import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';

/**
 * Email Service
 * 
 * Handles all email-related functionality using Nodemailer
 */
class EmailService {
  private transporter: Transporter | null = null;
  private initialized: boolean = false;

  constructor() {
    // Don't initialize in constructor to avoid errors on startup
    // This will be lazily initialized when needed
  }

  /**
   * Initialize the mail service
   */
  initialize() {
    // Skip if already initialized
    if (this.initialized) {
      return true;
    }

    try {
      // For development, use a test account or log emails
      this.transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
        tls: {
          rejectUnauthorized: false
        }
      });

      this.initialized = true;
      console.log("Email service initialized successfully");
      return true;
    } catch (error) {
      console.error("Failed to initialize email service:", error);
      return false;
    }
  }

  /**
   * Send an email using Nodemailer
   */
  async sendEmail(params: {
    to: string;
    from: string;
    subject: string;
    text?: string;
    html?: string;
  }): Promise<boolean> {
    try {
      // Always log email content for development
      console.log("Email would have been sent:");
      console.log(`To: ${params.to}`);
      console.log(`From: ${params.from}`);
      console.log(`Subject: ${params.subject}`);
      console.log(`Content: ${params.text || params.html}`);
      
      // For development, we'll just log the email instead of sending
      // In production, you would configure proper SMTP settings
      return true;
    } catch (error) {
      console.error("Email service error:", error);
      return false;
    }
  }

  /**
   * Send a temple notification email
   */
  async sendTemplateEmail(to: string, subject: string, templateId: string, templateData: any): Promise<boolean> {
    try {
      console.log("Template email would have been sent:");
      console.log(`To: ${to}`);
      console.log(`From: notifications@poornaprajnavidyapeetha.org`);
      console.log(`Subject: ${subject}`);
      console.log(`Template ID: ${templateId}`);
      console.log(`Template Data: ${JSON.stringify(templateData, null, 2)}`);
      
      // For development, we'll just log the email instead of sending
      return true;
    } catch (error) {
      console.error("Email service error:", error);
      return false;
    }
  }
}

export const emailService = new EmailService();

/**
 * Send an email (wrapper function for compatibility)
 */
export async function sendEmail(params: {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}): Promise<boolean> {
  return emailService.sendEmail({
    ...params,
    from: 'notifications@poornaprajnavidyapeetha.org'
  });
}

/**
 * Generate password reset email content
 */
export function generatePasswordResetEmail(resetLink: string, email: string) {
  const html = `
    <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; background: linear-gradient(135deg, #ff6b35, #ff8e00); padding: 20px; border-radius: 10px;">
      <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #ff6b35; margin: 0; font-size: 24px;">🕉️ Temple Management</h1>
          <h2 style="color: #333; margin: 10px 0 0 0; font-size: 18px;">Password Reset Request</h2>
        </div>
        
        <p style="color: #666; font-size: 16px; line-height: 1.5;">
          Hello,
        </p>
        
        <p style="color: #666; font-size: 16px; line-height: 1.5;">
          We received a request to reset the password for your account associated with <strong>${email}</strong>.
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetLink}" 
             style="background: #ff6b35; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
            Reset Your Password
          </a>
        </div>
        
        <p style="color: #666; font-size: 14px; line-height: 1.5;">
          This link will expire in 1 hour for security reasons. If you didn't request this password reset, please ignore this email.
        </p>
        
        <p style="color: #666; font-size: 14px; line-height: 1.5;">
          If the button above doesn't work, you can copy and paste this link into your browser:
          <br><a href="${resetLink}" style="color: #ff6b35; word-break: break-all;">${resetLink}</a>
        </p>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        
        <p style="color: #999; font-size: 12px; text-align: center;">
          This email was sent from the Temple Management System.
        </p>
      </div>
    </div>
  `;
  
  const text = `
Temple Management - Password Reset Request

Hello,

We received a request to reset the password for your account associated with ${email}.

Click the following link to reset your password:
${resetLink}

This link will expire in 1 hour for security reasons. If you didn't request this password reset, please ignore this email.

This email was sent from the Temple Management System.
  `;
  
  return { html, text };
}