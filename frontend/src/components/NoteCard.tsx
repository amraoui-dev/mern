import { Link } from "react-router";
import type { MouseEvent } from "react";

type NoteCardProps = {
  id: string;
  title?: string;
  content?: string;
  date?: string;
  onEdit?: () => void;
  onDelete?: (event: MouseEvent<HTMLButtonElement>) => void;
};
const NoteCard = ({
  id,
  title,
  content,
  date,
  onEdit,
  onDelete,
}: NoteCardProps) => {
  return (
    <div className="card relative w-full max-w-sm bg-base-200 rounded-tr-none [clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)]">
      <Link to={`/note/${id}`}>
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 size-8 rounded-bl-lg bg-[linear-gradient(225deg,transparent_50%,var(--color-primary)_50%)]"
        />

        <div className="card-body gap-3">
          <h2 className="card-title pr-6">{title}</h2>
          <p className="text-base-content/70">{content}</p>

          <div className="mt-4 flex items-center justify-between">
            <time className="text-sm text-base-content/50">{date}</time>
          </div>
        </div>
      </Link>
      <div className="flex gap-1 absolute bottom-4.5 right-4">
        <button
          type="button"
          onClick={onEdit}
          className="btn btn-ghost btn-sm btn-square"
          aria-label="Edit note"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.4 2.6a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="btn btn-ghost btn-sm btn-square text-error"
          aria-label="Delete note"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6" />
          </svg>
        </button>
      </div>
    </div>
  );
};
export default NoteCard;
