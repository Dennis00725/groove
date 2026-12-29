import express from "express";

const app = express();
const PORT = Number(process.env.PORT ?? 8080);

// Health check: "Are you alive?" Kubernetes will ask this every few seconds later.
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "groove-api" });
});

// Our first real endpoint: a few songs, as JSON.
app.get("/api/tracks", (_req, res) => {
  res.json([
    { id: "1", title: "Midnight Boulevard", artist: "Neon Harbor" },
    { id: "2", title: "Golden Hour", artist: "Mira Sol" },
  ]);
});

app.listen(PORT, () => {
  console.log(`🎵 Groove API listening on http://localhost:${PORT}`);
});