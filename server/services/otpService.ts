import { db } from "../db";
import { eq, and, lt } from "drizzle-orm";
import { otpVerification } from "@shared/schema";
import type { InsertOtpVerification, OtpVerification } from "@shared/schema";

export class OtpService {
  private readonly OTP_EXPIRY_MINUTES = 10;
  private readonly MAX_ATTEMPTS = 3;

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
    if (otpRecord.attempts >= this.MAX_ATTEMPTS) {
      console.log(`OTP verification failed: Max attempts exceeded for ${identifier}`);
      return false;
    }

    // Increment attempts
    await db
      .update(otpVerification)
      .set({ attempts: otpRecord.attempts + 1 })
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

  // Send OTP via Email (placeholder - you'll need to integrate with email service)
  async sendEmail(email: string, otp: string, type: string): Promise<boolean> {
    // This is a placeholder - in production, integrate with services like SendGrid, AWS SES, etc.
    console.log(`Email OTP to ${email}: Your ${type} OTP is ${otp}. Valid for ${this.OTP_EXPIRY_MINUTES} minutes.`);
    
    // For development, we'll just log the OTP
    // In production, implement actual email sending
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