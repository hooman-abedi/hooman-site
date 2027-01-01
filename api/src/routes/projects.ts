import { Router } from "express";
import { pool } from "../db.js";

export const projectsRouter = Router();

// GET /api/projects: every project, for the cards on the home page.
projectsRouter.get("/", async (_req, res) => {
  const { rows } = await pool.query(`
    SELECT slug, name, tagline, kind, status, stack,
           repo_url AS "repoUrl", demo_url AS "demoUrl", preview_url AS "previewUrl"
    FROM projects
    ORDER BY sort_order, name
  `);
  res.json(rows);
});

// GET /api/projects/:slug: one project with its key features.
projectsRouter.get("/:slug", async (req, res) => {
  const { rows } = await pool.query(
    `
    SELECT p.slug, p.name, p.tagline, p.summary, p.kind, p.status, p.stack,
           p.repo_url AS "repoUrl", p.demo_url AS "demoUrl", p.preview_url AS "previewUrl",
           COALESCE(
             json_agg(
               json_build_object('title', f.title, 'description', f.description)
               ORDER BY f.sort_order
             ) FILTER (WHERE f.id IS NOT NULL),
             '[]'
           ) AS features
    FROM projects p
    LEFT JOIN project_features f ON f.project_id = p.id
    WHERE p.slug = $1
    GROUP BY p.id
    `,
    [req.params.slug], // $1: never paste user input into SQL yourself
  );

  if (rows.length === 0) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  res.json(rows[0]);
});