// Direct OAuth integration for Google, Facebook, and X (Twitter)
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as FacebookStrategy } from "passport-facebook";
import { Strategy as TwitterStrategy } from "passport-twitter";
import type { Express, Request, Response, NextFunction } from "express";
import { storage } from "./storage";
import { randomUUID } from "crypto";

// Helper function to get callback URL based on environment
function getCallbackURL(provider: string, req?: Request): string {
  // Always use the request hostname if available (for custom domains)
  if (req && req.hostname) {
    const protocol = req.protocol || 'https';
    return `${protocol}://${req.hostname}/api/auth/${provider}/callback`;
  }
  
  // Fallback to REPLIT_DOMAINS if no request
  if (process.env.REPLIT_DOMAINS) {
    const domain = process.env.REPLIT_DOMAINS.split(",")[0];
    return `https://${domain}/api/auth/${provider}/callback`;
  }
  
  return `http://localhost:5000/api/auth/${provider}/callback`;
}

// Upsert OAuth user and link to existing user if email matches
async function upsertOAuthUserAndLink(
  provider: string,
  providerId: string,
  profile: any
): Promise<void> {
  const email = profile.emails?.[0]?.value || profile.email;
  const name = profile.displayName || profile.name?.givenName || profile.username || "";
  const profileImageUrl = profile.photos?.[0]?.value || profile.profile_image_url || "";

  // Check if OAuth user already exists
  const existingOAuthUser = await storage.getOAuthUserByProviderId(provider, providerId);
  
  // Create or update OAuth user - only generate new ID if user doesn't exist
  const oauthUser = await storage.upsertOAuthUser({
    id: existingOAuthUser?.id || randomUUID(),
    provider,
    providerId,
    email,
    name,
    profileImageUrl,
  });

  // Try to link with existing user account if email matches
  if (email && !oauthUser.linkedUserId) {
    const existingUser = await storage.getUserByEmail(email);
    if (existingUser) {
      await storage.linkOAuthToUser(oauthUser.id, existingUser.id);
      console.log(`Linked OAuth user ${oauthUser.id} to existing user ${existingUser.id}`);
    }
  }
}

export async function setupDirectOAuth(app: Express) {
  console.log("Setting up direct OAuth (Google, Facebook, Twitter/X)...");

  // Note: Passport middleware (initialize/session) is already set up in server/index.ts via setupAuth()
  // This function only registers OAuth strategies and routes

  // Google OAuth Strategy
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    // Determine callback URL from environment or use dynamic fallback
    const googleCallbackURL = process.env.GOOGLE_OAUTH_CALLBACK_URL || 
      (process.env.REPLIT_DOMAINS 
        ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}/api/auth/google/callback`
        : 'http://localhost:5000/api/auth/google/callback');
    
    passport.use(
      new GoogleStrategy(
        {
          clientID: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          callbackURL: googleCallbackURL,
          passReqToCallback: true,
        },
        async (req, accessToken, refreshToken, profile, done) => {
          try {
            await upsertOAuthUserAndLink("google", profile.id, profile);
            const oauthUser = await storage.getOAuthUserByProviderId("google", profile.id);
            done(null, { provider: "google", profile, oauthUser } as any);
          } catch (error) {
            done(error);
          }
        }
      )
    );

    // Google auth routes
    app.get(
      "/api/auth/google",
      (req, res, next) => {
        console.log(`🔵 Google OAuth initiated from: ${req.protocol}://${req.hostname}`);
        console.log(`⚙️  Configured callback URL: ${googleCallbackURL}`);
        next();
      },
      passport.authenticate("google", { 
        scope: ["profile", "email"],
        session: true
      })
    );

    app.get(
      "/api/auth/google/callback",
      (req, res, next) => {
        console.log(`🔵 Google callback route HIT! URL: ${req.url}, Query:`, req.query);
        next();
      },
      passport.authenticate("google", { 
        failureRedirect: "/login",
        session: true 
      }),
      (req, res) => {
        console.log("✅ Google OAuth successful, redirecting to /");
        res.redirect("/");
      }
    );

    console.log(`✓ Google OAuth configured - callback URL: ${googleCallbackURL}`);
  } else {
    console.log("⚠ Google OAuth not configured (missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET)");
  }

  // Facebook OAuth Strategy
  if (process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET) {
    passport.use(
      new FacebookStrategy(
        {
          clientID: process.env.FACEBOOK_APP_ID,
          clientSecret: process.env.FACEBOOK_APP_SECRET,
          callbackURL: getCallbackURL("facebook"),
          profileFields: ["id", "displayName", "emails", "photos"],
          passReqToCallback: true,
        },
        async (req, accessToken, refreshToken, profile, done) => {
          try {
            await upsertOAuthUserAndLink("facebook", profile.id, profile);
            const oauthUser = await storage.getOAuthUserByProviderId("facebook", profile.id);
            done(null, { provider: "facebook", profile, oauthUser } as any);
          } catch (error) {
            done(error);
          }
        }
      )
    );

    // Facebook auth routes
    app.get(
      "/api/auth/facebook",
      passport.authenticate("facebook", { 
        scope: ["email", "public_profile"],
        session: true 
      })
    );

    app.get(
      "/api/auth/facebook/callback",
      passport.authenticate("facebook", { 
        failureRedirect: "/login",
        session: true 
      }),
      (req, res) => {
        res.redirect("/");
      }
    );

    console.log("✓ Facebook OAuth configured");
  } else {
    console.log("⚠ Facebook OAuth not configured (missing FACEBOOK_APP_ID or FACEBOOK_APP_SECRET)");
  }

  // Twitter OAuth Strategy
  if (process.env.TWITTER_API_KEY && process.env.TWITTER_API_SECRET) {
    passport.use(
      new TwitterStrategy(
        {
          consumerKey: process.env.TWITTER_API_KEY,
          consumerSecret: process.env.TWITTER_API_SECRET,
          callbackURL: getCallbackURL("twitter"),
          includeEmail: true,
          passReqToCallback: true,
        },
        async (req, token, tokenSecret, profile, done) => {
          try {
            await upsertOAuthUserAndLink("twitter", profile.id, profile);
            const oauthUser = await storage.getOAuthUserByProviderId("twitter", profile.id);
            done(null, { provider: "twitter", profile, oauthUser } as any);
          } catch (error) {
            done(error);
          }
        }
      )
    );

    // Twitter auth routes
    app.get(
      "/api/auth/twitter",
      passport.authenticate("twitter", { session: true })
    );

    app.get(
      "/api/auth/twitter/callback",
      passport.authenticate("twitter", { 
        failureRedirect: "/login",
        session: true 
      }),
      (req, res) => {
        res.redirect("/");
      }
    );

    console.log("✓ Twitter OAuth configured");
  } else {
    console.log("⚠ Twitter OAuth not configured (missing TWITTER_API_KEY or TWITTER_API_SECRET)");
  }

  // Note: Passport middleware (initialize/session) is already set up in setupAuth() 
  // which is called before this function in server/index.ts
  
  console.log("Direct OAuth setup complete");
}

// Middleware to check if user is authenticated via OAuth
export function isOAuthAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized - OAuth authentication required" });
}
