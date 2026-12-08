import dotenv from "dotenv";
dotenv.config();
import express from "express";
import router from "./routes/notes.js";
import path from "path";
import cors from "cors";
import { connectDB } from "../config/db.js";
import rateLimiter from "../middleware/rateLimiter.js";
const app = express();

const PORT = process.env.PORT || 3000;
const __dirname = path.resolve();
console.log(__dirname);

if (process.env.NODE_ENV !== "production") {
  app.use(cors({ origin: "http://localhost:3000" }));
}

app.use(express.json()); // Alows access to req.body
app.use(rateLimiter);
// app.use((req, res, next) => {
//   console.log("MMMIDDLEWARE");     // Simple custom middleware
//   next();
// });

app.use("/api/notes", router);
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`server listening on PORT: ${PORT}`);
  });
});
