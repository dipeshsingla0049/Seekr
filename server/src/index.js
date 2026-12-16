import "dotenv/config";
import express from "express";
import cors from "cors";
import { ZodError } from "zod";
import authRoutes from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/auth", authRoutes);
app.get("/me", requireAuth, (req, res) => res.json({ user: req.user }));

// Central error handler (Express 5 forwards errors from async routes here)
app.use((err, req, res, next) => {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: "Invalid input", details: err.issues });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

const port = process.env.PORT || 5001;
app.listen(port, () => console.log(`Seekr API running on http://localhost:${port}`));
