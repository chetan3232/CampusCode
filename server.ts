import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import helmet from "helmet";
import apiRouter from "./server/routes/index";
import { rateLimiter } from "./server/middlewares/rateLimiter.middleware";
import { requestTimer } from "./server/middlewares/logger.middleware";
import { errorHandler } from "./server/middlewares/error.middleware";

// Initialize express app
const app = express();
const PORT = 3000;

// Security Middlewares
app.use(helmet({
  contentSecurityPolicy: false, // Disabled for local development compatibility with Vite HMR
}));
app.use(cors());

// Request Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Logger (times response durations)
app.use(requestTimer);

// --- API Routes with Rate Limiting ---
app.use("/api", rateLimiter, apiRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "CampusCode API is running" });
});

// Global Error Handler Middleware (placed after API routes)
app.use(errorHandler as any);

// Vite middleware for development or Static serving in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
