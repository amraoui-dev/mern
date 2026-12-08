import { ArrowLeft, Trash } from "lucide-react";
import { Link, Outlet, useNavigate, useParams } from "react-router";
import api from "../lib/axiost";
import toast from "react-hot-toast";
import axios from "axios";

const Navbar2 = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <>
      <header className="navbar bg-base-200 shadow-sm px-10">
        <div className="navbar-start">
          <Link to="/" className="flex items-center gap-2 font-bold text-sm">
            <ArrowLeft size={17} /> Back to Notes
          </Link>
        </div>
        {id && (
          <div className="navbar-end">
            <button
              onClick={async (e) => {
                e.stopPropagation();
                if (
                  !window.confirm("Are you sure you want to delete this note?")
                )
                  return;
                try {
                  await api.delete(`/notes/${id}`);
                  navigate("/");
                  toast.error("Deleted");
                } catch (error) {
                  if (
                    axios.isAxiosError(error) &&
                    error.response?.status === 429
                  ) {
                    toast.error("Slow down! You're creating notes too fast", {
                      duration: 4000,
                      icon: "💀",
                    });
                    toast.error("Faild to delete note");
                    console.log(error);
                  }
                }
              }}
              className="btn btn-outline btn-error"
            >
              <Trash size={17} />
              <span> Delete</span>
            </button>
          </div>
        )}
      </header>
      <Outlet />
    </>
  );
};
export default Navbar2;
