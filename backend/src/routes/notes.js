import express from "express";
import {
  addNote,
  getNotes,
  editNote,
  deleteNote,
  getNoteById,
} from "../controllers/notesControllers.js";
const router = express.Router();

router.get("/", getNotes);
router.get("/:id", getNoteById);
router.post("/", addNote);
router.put("/:id", editNote);
router.delete("/:id", deleteNote);

export default router;
