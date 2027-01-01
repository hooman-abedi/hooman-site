import express from "express";
import cors from "cors";
import { profile } from "./data/profile.js";
import { pool } from "./db.js";
import { projectsRouter } from "./routes/projects.js";

// Builds the Express app without starting it.
// index.ts starts it for real; the tests use it directly.
export const app = express();

app.use(cors());
app.use(express.json());

// Quick check that the API and the database are alive.
app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", db: "ok", time: new Date().toISOString() });
  } catch {
    res.status(503).json({ status: "degraded", db: "down", time: new Date().toISOString() });
  }
});

// Who you are: the top strip of the site reads this.
app.get("/api/profile", (_req, res) => {
  res.json(profile);
});

// Everything under /api/projects lives in routes/projects.ts.
app.use("/api/projects", projectsRouter);