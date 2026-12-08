import { PlusIcon } from "lucide-react";
import { Link, Outlet } from "react-router";

const Navbar = () => {
  return (
    <>
      <header className="navbar bg-base-200 shadow-sm px-10 border-b border-base-content/10">
        <div className="navbar-start">
          <Link
            className="text-primary text-xl font-mono cursor-pointer font-bold tracking-tigh"
            to="/"
          >
            ThinkBoard
          </Link>
        </div>
        <div className="navbar-end">
          <Link className="btn btn-primary" to="/create">
            <PlusIcon size={20} /> <span>Add Note</span>
          </Link>
        </div>
      </header>
      <Outlet />
    </>
  );
};
export default Navbar;
