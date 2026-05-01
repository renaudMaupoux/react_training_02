import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();
const PORT = Number(process.env.API_PORT ?? 3001);

app.use(
  cors({
    origin:
      process.env.CORS_ORIGIN?.split(",") ?? [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
      ],
  }),
);
app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ ok: true });
  } catch (error) {
    res.status(500).json({ ok: false, error: String(error) });
  }
});

app.get("/assignments", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, title, completed, tags FROM assignments ORDER BY id ASC",
    );
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch assignments", details: String(error) });
  }
});

app.post("/assignments", async (req, res) => {
  const { title, tags } = req.body;

  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "title is required" });
  }

  const safeTags = Array.isArray(tags)
    ? tags.filter((tag) => typeof tag === "string" && tag.trim().length > 0)
    : [];

  try {
    const { rows } = await pool.query(
      "INSERT INTO assignments (title, completed, tags) VALUES ($1, $2, $3) RETURNING id, title, completed, tags",
      [title.trim(), false, safeTags],
    );

    return res.status(201).json(rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Failed to create assignment", details: String(error) });
  }
});

app.patch("/assignments/:id/toggle", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  try {
    const { rows } = await pool.query(
      "UPDATE assignments SET completed = NOT completed WHERE id = $1 RETURNING id, title, completed, tags",
      [id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Assignment not found" });
    }

    return res.status(200).json(rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Failed to toggle assignment", details: String(error) });
  }
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
