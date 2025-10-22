import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { setupAuth } from "./auth";
import { setupReplitAuth } from "./replitAuth";
import { setupDirectOAuth } from "./directOAuth";
import { getSessionMiddleware } from "./session";

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Diagnostic route
app.get("/ping", (_req, res) => res.send("pong"));

// Logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  console.log("Starting server setup...");

  // Set up shared session middleware FIRST (used by both auth systems)
  console.log("Setting up shared session middleware...");
  app.use(getSessionMiddleware());
  
  // Set up authentication (existing email/phone/OTP auth)
  console.log("Setting up legacy authentication (email/phone/OTP)...");
  setupAuth(app);
  
  // Set up Replit Auth (social media login - Google, GitHub, X, Apple)
  if (process.env.REPLIT_DOMAINS && process.env.REPL_ID) {
    console.log("Setting up Replit Auth (social media login)...");
    await setupReplitAuth(app);
    console.log("Replit Auth setup complete");
  } else {
    console.log("Skipping Replit Auth setup (REPLIT_DOMAINS or REPL_ID not configured)");
  }
  
  // Set up Direct OAuth (Google, Facebook, Twitter/X)
  console.log("Setting up direct OAuth (Google, Facebook, Twitter/X)...");
  await setupDirectOAuth(app);
  console.log("Direct OAuth setup complete");
  
  // Serve static files from attached_assets directory
  app.use('/attached_assets', express.static('attached_assets'));
  console.log("Set up route to serve files from attached_assets directory");

  // Register routes after auth setup
  const server = await registerRoutes(app);

  // Error handling
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    console.error("Error:", err);
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
  });

  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development server...");
    await setupVite(app, server);
    console.log("Vite setup complete");
  } else {
    serveStatic(app);
  }

  const port = Number(process.env.PORT || 5000);
  
  server.listen(port, "0.0.0.0", () => {
    log(`Server running at http://0.0.0.0:${port}`);
  });
})().catch((err) => {
  console.error("Server startup error:", err);
  process.exit(1);
});