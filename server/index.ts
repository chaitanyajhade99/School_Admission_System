import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { getPrograms } from "./api/programs.js";
import { registerApiRoutes } from "./routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });




const app = express();
// ✅ FIX: PORT should be a number
const PORT = parseInt(process.env.PORT || "5000", 10);

app.use(express.json());

// API routes
app.get("/api/programs", getPrograms);
registerApiRoutes(app);

// Serve frontend build
const clientBuildPath = path.resolve(__dirname, "../dist/public");
app.use(express.static(clientBuildPath));


// SPA fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
