import { db } from "../db";
import { eq, and, lt } from "drizzle-orm";
import { otpVerification } from "@shared/schema";
import type { InsertOtpVerification, OtpVerification } from "@shared/schema";
import sgMail from "@sendgrid/mail";

export class OtpService {
  private readonly OTP_EXPIRY_MINUTES = 10;
  private readonly MAX_ATTEMPTS = 3;

  constructor() {
    // Initialize SendGrid
    if (process.env.SENDGRID_API_KEY) {
      try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);
        console.log('✅ SendGrid initialized successfully');
      } catch (error) {
        console.log('⚠️ SendGrid initialization failed:', error);
      }
    } else {
      console.log('⚠️ SENDGRID_API_KEY not found');
    }
  }

  // Generate a 6-digit OTP
  generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  // Create and store OTP
  async createOtp(identifier: string, type: 'login' | 'register' | 'reset'): Promise<string> {
    // Clean up expired OTPs for this identifier
    await this.cleanupExpiredOtps(identifier);

    // Generate new OTP
    const otp = this.generateOtp();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + this.OTP_EXPIRY_MINUTES);

    // Store OTP in database
    await db.insert(otpVerification).values({
      identifier,
      otp,
      type,
      expiresAt,
      attempts: 0,
      isUsed: false,
    });

    console.log(`OTP generated for ${identifier}: ${otp} (expires at ${expiresAt})`);
    return otp;
  }

  // Verify OTP
  async verifyOtp(identifier: string, otp: string, type: 'login' | 'register' | 'reset'): Promise<boolean> {
    // Find valid OTP
    const [otpRecord] = await db
      .select()
      .from(otpVerification)
      .where(and(
        eq(otpVerification.identifier, identifier),
        eq(otpVerification.otp, otp),
        eq(otpVerification.type, type),
        eq(otpVerification.isUsed, false)
      ))
      .limit(1);

    if (!otpRecord) {
      console.log(`OTP verification failed: No valid OTP found for ${identifier}`);
      return false;
    }

    // Check if OTP is expired
    if (new Date() > otpRecord.expiresAt) {
      console.log(`OTP verification failed: OTP expired for ${identifier}`);
      return false;
    }

    // Check attempt limit
    if ((otpRecord.attempts || 0) >= this.MAX_ATTEMPTS) {
      console.log(`OTP verification failed: Max attempts exceeded for ${identifier}`);
      return false;
    }

    // Increment attempts
    await db
      .update(otpVerification)
      .set({ attempts: (otpRecord.attempts || 0) + 1 })
      .where(eq(otpVerification.id, otpRecord.id));

    // Mark OTP as used if verification successful
    await db
      .update(otpVerification)
      .set({ isUsed: true })
      .where(eq(otpVerification.id, otpRecord.id));

    console.log(`OTP verified successfully for ${identifier}`);
    return true;
  }

  // Send OTP via SMS (placeholder - you'll need to integrate with SMS service)
  async sendSms(phoneNumber: string, otp: string, type: string): Promise<boolean> {
    // This is a placeholder - in production, integrate with services like Twilio, AWS SNS, etc.
    console.log(`SMS OTP to ${phoneNumber}: Your ${type} OTP is ${otp}. Valid for ${this.OTP_EXPIRY_MINUTES} minutes.`);
    
    // For development, we'll just log the OTP
    // In production, implement actual SMS sending
    return true;
  }

  // Send OTP via Email - Development mode shows OTP in console
  async sendEmail(email: string, otp: string, type: string): Promise<boolean> {
    // For development/demo purposes, we'll display the OTP prominently in console
    console.log('='.repeat(60));
    console.log(`📧 EMAIL OTP FOR: ${email}`);
    console.log(`🔑 YOUR ${type.toUpperCase()} CODE: ${otp}`);
    console.log(`⏰ EXPIRES IN: ${this.OTP_EXPIRY_MINUTES} minutes`);
    console.log('='.repeat(60));
    
    // Try SendGrid if configured
    try {
      if (process.env.SENDGRID_API_KEY) {
        const msg = {
          to: email,
          from: 'noreply@temple.com', // You may need to verify this domain with SendGrid
          subject: `Your Temple ${type.charAt(0).toUpperCase() + type.slice(1)} OTP`,
          text: `Your ${type} OTP is ${otp}. This code will expire in ${this.OTP_EXPIRY_MINUTES} minutes.`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <h1 style="color: #ff8c00; text-align: center;">🕉️ Temple Authentication</h1>
                <div style="background-color: #fff3e0; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
                  <p>Your ${type} verification code is:</p>
                  <div style="font-size: 32px; font-weight: bold; color: #ff8c00; letter-spacing: 3px;">${otp}</div>
                  <p style="color: #666;">Expires in ${this.OTP_EXPIRY_MINUTES} minutes</p>
                </div>
              </div>
            </div>
          `
        };

        await sgMail.send(msg);
        console.log(`✅ OTP email sent successfully to ${email}`);
      } else {
        console.log('⚠️ SendGrid API key not configured');
      }
    } catch (error) {
      console.log('❌ SendGrid email send failed:', error);
      console.log('⚠️ Using console display as fallback');
    }
    
    return true;
  }

  // Send OTP based on identifier type
  async sendOtp(identifier: string, otp: string, type: 'login' | 'register' | 'reset'): Promise<boolean> {
    const isEmail = this.isEmail(identifier);
    
    if (isEmail) {
      return await this.sendEmail(identifier, otp, type);
    } else {
      return await this.sendSms(identifier, otp, type);
    }
  }

  // Helper to check if identifier is email
  private isEmail(identifier: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(identifier);
  }

  // Helper to check if identifier is phone number
  private isPhoneNumber(identifier: string): boolean {
    const phoneRegex = /^[+]?[0-9]{10,15}$/;
    return phoneRegex.test(identifier);
  }

  // Clean up expired OTPs
  private async cleanupExpiredOtps(identifier?: string): Promise<void> {
    const now = new Date();
    
    if (identifier) {
      await db
        .delete(otpVerification)
        .where(and(
          eq(otpVerification.identifier, identifier),
          lt(otpVerification.expiresAt, now)
        ));
    } else {
      await db
        .delete(otpVerification)
        .where(lt(otpVerification.expiresAt, now));
    }
  }

  // Validate identifier format
  validateIdentifier(identifier: string): { isValid: boolean; type: 'email' | 'phone' | null } {
    if (this.isEmail(identifier)) {
      return { isValid: true, type: 'email' };
    } else if (this.isPhoneNumber(identifier)) {
      return { isValid: true, type: 'phone' };
    }
    return { isValid: false, type: null };
  }

  // Get OTP status for debugging
  async getOtpStatus(identifier: string): Promise<OtpVerification[]> {
    return await db
      .select()
      .from(otpVerification)
      .where(eq(otpVerification.identifier, identifier));
  }
}

export const otpService = new OtpService();