import axios from "axios";
import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import api from "../lib/axiost";
import { useNavigate, useParams } from "react-router";
import type { Note } from "../types";
import { OrbitProgress } from "react-loading-indicators";
import NoteNotFound from "../components/NoteNotFound";

const NoteDetailPage = () => {
  const { id } = useParams();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const { data } = await api.get(`/notes/${id}`);
        const fetchedNote: Note = data.data;
        setNote(fetchedNote);
        setContent(fetchedNote.content);
        setTitle(fetchedNote.title);
      } catch (error) {
        console.log("Error fetching note", error);
        if (axios.isAxiosError(error) && error.response?.status === 429) {
          toast.error("Slow down! You're making too many requests");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, []);

  const handleEditingNote = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const noteData = {
      title,
      content,
    };
    try {
      const { data } = await api.put(`/notes/${id}`, noteData);
      if (data.data) {
        navigate("/");
        toast.success("Note Edited");
      }
    } catch (error) {
      console.log("Error editing note", error);
      if (axios.isAxiosError(error) && error.response?.status === 429) {
        toast.error("Slow down! You're editing notes too fast", {
          duration: 4000,
          icon: "💀",
        });
      }
    }
  };

  if (loading)
    return (
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <OrbitProgress variant="track-disc" speedPlus={4} easing="linear" />
      </div>
    );
  if (!note) {
    return <NoteNotFound />;
  }
  return (
    <form onSubmit={handleEditingNote}>
      <fieldset className="fieldset absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <label className="label">Title</label>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.currentTarget.value)}
          type="text"
          className="input outline-0"
          placeholder="My awesome page"
        />

        <label className="label">Content</label>
        <textarea
          required
          value={content}
          onChange={(e) => setContent(e.currentTarget.value)}
          className="textarea outline-0 rounded-xl"
          placeholder="Content"
        ></textarea>
        <div className="flex w-full justify-end mt-2">
          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </fieldset>
    </form>
  );
};
export default NoteDetailPage;
