// Shared session configuration for both legacy auth and Replit Auth
import session from "express-session";
import pgSession from "connect-pg-simple";
import { pool } from "./db";

const PostgreSQLStore = pgSession(session);

export function getSessionMiddleware() {
  const sessionStore = new PostgreSQLStore({
    pool: pool,
    tableName: 'sessions', // Unified sessions table
    createTableIfMissing: true,
  });

  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "temple-management-secret-key-change-in-production",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      httpOnly: true,
      sameSite: 'lax'
    },
  };

  console.log('Session storage: PostgreSQL (persistent)');
  console.log(`Session max age: ${sessionSettings.cookie?.maxAge} ms (${(sessionSettings.cookie?.maxAge as number) / (1000 * 60 * 60 * 24)} days)`);

  return session(sessionSettings);
}
