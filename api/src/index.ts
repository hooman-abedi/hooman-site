import express from "express";
import cors from "cors";
import { profile } from "./data/profile.js";

const app = express();
const PORT = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

// Quick check that the API is alive.
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Who you are: the top strip of the site reads this.
app.get("/api/profile", (_req, res) => {
  res.json(profile);
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});