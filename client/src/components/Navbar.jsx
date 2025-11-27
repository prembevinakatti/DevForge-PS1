// src/components/Navbar.jsx
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass =
    "px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800";

  const activeClass = "bg-slate-800 text-indigo-300";

  return (
    <nav className="w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-20">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="font-semibold text-indigo-300 text-lg">
          VectorGraphDB
        </Link>
        <div className="flex gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/nodes/new"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Add Node
          </NavLink>
          <NavLink
            to="/edges/new"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Add Edge
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Search
          </NavLink>
          <NavLink
            to="/graph"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Graph
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
