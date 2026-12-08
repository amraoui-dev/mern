import { useEffect, useState } from "react";
import RateLimitedUI from "../components/RateLimitedUI";
import axios from "axios";
import { OrbitProgress } from "react-loading-indicators";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard";
import { useNavigate } from "react-router";
import { formatDate } from "../lib/utils";
import api from "../lib/axiost";
import NotesNotFound from "../components/NotesNotFound";
import type { Note } from "../types";

const Home = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState<Note[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const { data } = await api.get("/notes");
        setNotes(data.data);
      } catch (error) {
        console.log(error);
        if (axios.isAxiosError(error) && error.response?.status == 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Faild to load notes");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, [loading]);
  if (isRateLimited) {
    return <RateLimitedUI />;
  }
  if (loading)
    return (
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <OrbitProgress variant="track-disc" speedPlus={4} easing="linear" />
      </div>
    );
  if (!notes.length && !isRateLimited) {
    return <NotesNotFound />;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full p-10 gap-6">
      {notes.map((note) => {
        return (
          <NoteCard
            key={note._id}
            id={note._id}
            title={note.title}
            content={note.content}
            date={formatDate(note.updatedAt)}
            onDelete={async (e) => {
              e.stopPropagation();
              setLoading(true);
              if (!window.confirm("Are you sure you want to delete this note?"))
                return;
              try {
                await api.delete(`/notes/${note._id}`);
                toast.error("Deleted");
              } catch (error) {
                toast.error("Faild to delete note");
                console.log(error);
              }
            }}
            onEdit={() => {
              navigate(`/note/${note._id}`);
            }}
          />
        );
      })}
    </div>
  );
};
export default Home;
