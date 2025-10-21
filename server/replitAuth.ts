// Replit Auth integration for social login (Google, GitHub, X, Apple, email/password)
// Reference: blueprint:javascript_log_in_with_replit

import * as client from "openid-client";
import { Strategy, type VerifyFunction } from "openid-client/passport";

import passport from "passport";
import session from "express-session";
import type { Express, RequestHandler } from "express";
import memoize from "memoizee";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";

if (!process.env.REPLIT_DOMAINS) {
  throw new Error("Environment variable REPLIT_DOMAINS not provided");
}

const getOidcConfig = memoize(
  async () => {
    return await client.discovery(
      new URL(process.env.ISSUER_URL ?? "https://replit.com/oidc"),
      process.env.REPL_ID!
    );
  },
  { maxAge: 3600 * 1000 }
);

export function getReplitAuthSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions", // Note: uses 'sessions' (plural) table
  });
  return session({
    name: 'replit.sid', // Different session name to avoid conflicts
    secret: process.env.SESSION_SECRET!,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: true,
      maxAge: sessionTtl,
    },
  });
}

function updateUserSession(
  user: any,
  tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers
) {
  user.claims = tokens.claims();
  user.access_token = tokens.access_token;
  user.refresh_token = tokens.refresh_token;
  user.expires_at = user.claims?.exp;
}

async function upsertUser(
  claims: any,
) {
  // Upsert Replit Auth user
  const replitAuthUser = await storage.upsertReplitAuthUser({
    id: claims["sub"],
    email: claims["email"],
    firstName: claims["first_name"],
    lastName: claims["last_name"],
    profileImageUrl: claims["profile_image_url"],
  });

  // Try to link with existing user account if email matches
  if (replitAuthUser.email && !replitAuthUser.linkedUserId) {
    const existingUser = await storage.getUserByEmail(replitAuthUser.email);
    if (existingUser) {
      await storage.linkReplitAuthToUser(replitAuthUser.id, existingUser.id);
      console.log(`Linked Replit Auth user ${replitAuthUser.id} to existing user ${existingUser.id}`);
    }
  }

  return replitAuthUser;
}

export async function setupReplitAuth(app: Express) {
  app.set("trust proxy", 1);

  const config = await getOidcConfig();

  const verify: VerifyFunction = async (
    tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
    verified: passport.AuthenticateCallback
  ) => {
    const user: any = {};
    updateUserSession(user, tokens);
    await upsertUser(tokens.claims());
    verified(null, user);
  };

  for (const domain of process.env
    .REPLIT_DOMAINS!.split(",")) {
    const strategy = new Strategy(
      {
        name: `replitauth:${domain}`,
        config,
        scope: "openid email profile offline_access",
        callbackURL: `https://${domain}/api/replit/callback`,
      },
      verify,
    );
    passport.use(strategy);
  }

  // Replit Auth login route
  app.get("/api/replit/login", (req, res, next) => {
    passport.authenticate(`replitauth:${req.hostname}`, {
      prompt: "login consent",
      scope: ["openid", "email", "profile", "offline_access"],
    })(req, res, next);
  });

  // Replit Auth callback route
  app.get("/api/replit/callback", (req, res, next) => {
    passport.authenticate(`replitauth:${req.hostname}`, {
      successReturnToOrRedirect: "/",
      failureRedirect: "/api/replit/login",
    })(req, res, next);
  });

  // Replit Auth logout route
  app.get("/api/replit/logout", (req, res) => {
    req.logout(() => {
      res.redirect(
        client.buildEndSessionUrl(config, {
          client_id: process.env.REPL_ID!,
          post_logout_redirect_uri: `${req.protocol}://${req.hostname}`,
        }).href
      );
    });
  });

  // User info endpoint for Replit Auth
  app.get('/api/replit/user', isReplitAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const replitUser = await storage.getReplitAuthUser(userId);
      
      if (!replitUser) {
        return res.status(404).json({ message: "User not found" });
      }

      // If linked to a regular user account, return combined data
      if (replitUser.linkedUserId) {
        const linkedUser = await storage.getUserById(replitUser.linkedUserId);
        if (linkedUser) {
          return res.json({
            ...replitUser,
            linkedUser: {
              id: linkedUser.id,
              name: linkedUser.name,
              email: linkedUser.email,
              mobileNumber: linkedUser.mobileNumber,
            }
          });
        }
      }

      res.json(replitUser);
    } catch (error) {
      console.error("Error fetching Replit auth user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
}

export const isReplitAuthenticated: RequestHandler = async (req, res, next) => {
  const user = req.user as any;

  if (!req.isAuthenticated() || !user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now <= user.expires_at) {
    return next();
  }

  const refreshToken = user.refresh_token;
  if (!refreshToken) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    const config = await getOidcConfig();
    const tokenResponse = await client.refreshTokenGrant(config, refreshToken);
    updateUserSession(user, tokenResponse);
    return next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
};
