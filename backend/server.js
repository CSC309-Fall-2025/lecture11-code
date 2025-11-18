import express from "express";
import fs from "fs";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_URL,
  })
);

// Route to return announcements from announcements.json
app.get("/api/announcements", (req, res) => {
  fs.readFile("./announcements.json", "utf8", (err, data) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "Failed to load announcements" });
    }
    res.json(JSON.parse(data));
  });
});

// load from environment variable or 3000 
const PORT = process.env.PORT | 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
