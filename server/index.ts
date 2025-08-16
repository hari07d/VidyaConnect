import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { setupAuth } from "./auth";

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

  // Set up authentication
  setupAuth(app);
  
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

  const port = process.env.PORT || 5000;
  
  const startServer = (attemptPort: number, retries = 5): Promise<void> => {
    return new Promise((resolve, reject) => {
      const serverInstance = server.listen(attemptPort, "0.0.0.0", () => {
        log(`Server running at http://0.0.0.0:${attemptPort}`);
        resolve();
      });
      
      serverInstance.on('error', (err: any) => {
        if (err.code === 'EADDRINUSE' && retries > 0) {
          console.log(`Port ${attemptPort} is in use, trying port ${attemptPort + 1}...`);
          setTimeout(() => {
            startServer(attemptPort + 1, retries - 1).then(resolve).catch(reject);
          }, 1000);
        } else {
          reject(err);
        }
      });
    });
  };
  
  await startServer(Number(port));
})().catch((err) => {
  console.error("Server startup error:", err);
  process.exit(1);
});