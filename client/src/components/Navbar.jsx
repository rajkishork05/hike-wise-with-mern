import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItemStyle =
    "px-3 py-2 rounded-lg transition hover:text-secondary hover:bg-white/30";
  const navItemActive = "text-white bg-secondary hover:bg-secondary";

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/30 backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Brand */}
        <Link to="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-primary">Hike</span>
          <span className="text-secondary">Wise</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${navItemStyle} ${isActive ? navItemActive : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/treks"
            className={({ isActive }) =>
              `${navItemStyle} ${isActive ? navItemActive : ""}`
            }
          >
            Treks
          </NavLink>
          <NavLink
            to="/booking"
            className={({ isActive }) =>
              `${navItemStyle} ${isActive ? navItemActive : ""}`
            }
          >
            Booking
          </NavLink>
        </div>

        {/* Auth Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-full bg-secondary text-white font-medium hover:bg-primary transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-full border border-secondary text-secondary font-medium hover:bg-secondary hover:text-white transition"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-white/30"
        >
          <svg
            className="w-6 h-6 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/80 backdrop-blur-lg px-6 py-4 shadow-md">
          <NavLink
            to="/"
            end
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `block mb-2 px-3 py-2 rounded-lg ${isActive ? navItemActive : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/treks"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `block mb-2 px-3 py-2 rounded-lg ${isActive ? navItemActive : ""}`
            }
          >
            Treks
          </NavLink>
          <NavLink
            to="/booking"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `block mb-2 px-3 py-2 rounded-lg ${isActive ? navItemActive : ""}`
            }
          >
            Booking
          </NavLink>
          <div className="mt-2 flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 rounded-full bg-secondary text-white text-center"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 rounded-full border border-secondary text-secondary text-center"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
