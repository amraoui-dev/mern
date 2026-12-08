import axios from "axios";
import { PlusIcon } from "lucide-react";
import { useRef, type FormEvent } from "react";
import toast from "react-hot-toast";
import api from "../lib/axiost";

const CreatePage = () => {
  const form = useRef<HTMLFormElement>(null);

  const title = useRef<HTMLInputElement>(null);
  const content = useRef<HTMLTextAreaElement>(null);
  const handleAddingNote = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const note = {
      title: title.current?.value,
      content: content.current?.value,
    };
    try {
      const { data } = await api.post("/notes", note);
      if (data.success) {
        form.current?.reset();
        toast.success("Note Added");
      }
    } catch (error) {
      console.log("Error creating note", error);
      if (axios.isAxiosError(error) && error.response?.status === 429) {
        toast.error("Slow down! You're creating notes too fast", {
          duration: 4000,
          icon: "💀",
        });
      }
    }
  };
  return (
    <form ref={form} onSubmit={handleAddingNote}>
      <fieldset className="fieldset absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Create Note</legend>

        <label className="label">Title</label>
        <input
          required
          ref={title}
          type="text"
          className="input outline-0"
          placeholder="My awesome page"
        />

        <label className="label">Content</label>
        <textarea
          required
          ref={content}
          className="textarea outline-0 rounded-xl"
          placeholder="Content"
        ></textarea>
        <div className="flex w-full justify-end mt-2">
          <button type="submit" className="btn btn-primary">
            <PlusIcon size={20} /> <span>Add Note</span>
          </button>
        </div>
      </fieldset>
    </form>
  );
};
export default CreatePage;
