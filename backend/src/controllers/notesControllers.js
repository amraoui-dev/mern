import Note from "../models/Note.js";
import mongoose from "mongoose";

export const getNotes = async (_, res) => {
  try {
    const notes = await Note.find().sort("-createdAt"); // to put the newest first (desc not asc)
    return res
      .status(200)
      .json({ success: true, msg: "Fetching notes successfully", data: notes });
  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: `Fetching notes failed: ${String(error)}`,
      data: null,
    });
  }
};
export const addNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    newNote.save();
    return res
      .status(201)
      .json({ success: true, msg: "Note added successfully", data: newNote });
  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: `Adding note failed: ${String(error)}`,
      data: null,
    });
  }
};
export const editNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        success: false,
        msg: `Could not found the note that you want to update`,
        data: null,
      });
    }
    const editedNote = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { new: true },
    );
    return res.json({
      success: true,
      msg: "Note edited successfully",
      data: editedNote,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: `Editing the note failed: ${String(error)}`,
      data: null,
    });
  }
};
export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        success: false,
        msg: `Could not found the note that you want to delete`,
        data: null,
      });
    }
    const deletedNote = await Note.findByIdAndDelete(id);

    return res.json({
      success: true,
      msg: "Note deleted successfully",
      data: null,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: `Deleting the note failed: ${String(error)}`,
      data: null,
    });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id))
      return res.status(404).json({
        success: false,
        msg: `Could not found the note you are looking for`,
        data: null,
      });
    const note = await Note.findById(id);

    return res.json({
      success: true,
      msg: "Fetching the note was successful",
      data: note,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: `Fetching the note failed: ${String(error)}`,
      data: null,
    });
  }
};
