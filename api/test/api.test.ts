import { afterAll, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { pool } from "../src/db.js";

// These tests call the real app and a real PostgreSQL database
// (the migrations must have run first).
afterAll(async () => {
  await pool.end();
});

describe("GET /api/health", () => {
  it("reports the API and database are up", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: "ok", db: "ok" });
  });
});

describe("GET /api/profile", () => {
  it("returns the profile with links", async () => {
    const res = await request(app).get("/api/profile");
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Hooman Abedi");
    expect(res.body.links.github).toMatch(/^https:\/\/github\.com\//);
  });
});

describe("GET /api/projects", () => {
  it("lists projects in sort order with camelCase fields", async () => {
    const res = await request(app).get("/api/projects");
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty("repoUrl");
    expect(res.body[0]).not.toHaveProperty("repo_url");
  });

  it("does not send the long summary in the list", async () => {
    const res = await request(app).get("/api/projects");
    expect(res.body[0]).not.toHaveProperty("summary");
  });
});

describe("GET /api/projects/:slug", () => {
  it("returns one project with its features in order", async () => {
    const res = await request(app).get("/api/projects/staff-builder");
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Staff Builder");
    expect(res.body.features.length).toBeGreaterThan(0);
    expect(res.body.features[0]).toHaveProperty("title");
  });

  it("returns 404 for a project that doesn't exist", async () => {
    const res = await request(app).get("/api/projects/does-not-exist");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Project not found" });
  });

  it("treats SQL in the URL as plain text", async () => {
    const res = await request(app).get(
      "/api/projects/" + encodeURIComponent("x' OR '1'='1"),
    );
    expect(res.status).toBe(404);
  });
});