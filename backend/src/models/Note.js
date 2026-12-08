import mongoose from "mongoose";

// 1- make a schema
// 2- create a model based on that schema

const notesSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }, // createdAt and updatedAt added by mongoose
);

const Note = mongoose.model("Note", notesSchema);
export default Note;
