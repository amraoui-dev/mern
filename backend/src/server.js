import express from "express";
import router from "./routes/notes.js";
import cors from "cors";
import { connectDB } from "../config/db.js";
import dotenv from "dotenv";
import rateLimiter from "../middleware/rateLimiter.js";
const app = express();

dotenv.config();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json()); // Alows access to req.body
app.use(rateLimiter);
// app.use((req, res, next) => {
//   console.log("MMMIDDLEWARE");     // Simple custom middleware
//   next();
// });
app.use("/api/notes", router);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`server listening on PORT: ${PORT}`);
  });
});
