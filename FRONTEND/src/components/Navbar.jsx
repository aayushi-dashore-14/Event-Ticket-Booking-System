
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-violet-100 text-violet-700"
        : "text-slate-600 hover:bg-violet-50 hover:text-violet-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-violet-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-xl text-white shadow-lg shadow-violet-200">
            ✦
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Event<span className="text-violet-600">Sphere</span>
          </span>
        </Link>

        <button
          type="button"
          className="rounded-lg p-2 text-2xl text-slate-700 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute left-0 top-full w-full flex-col gap-3 border-b border-violet-100 bg-white p-5 shadow-lg md:static md:flex md:w-auto md:flex-row md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <NavLink
            to="/"
            className={navClass}
            onClick={() => setMenuOpen(false)}
          >
            Explore Events
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink
                to="/my-bookings"
                className={navClass}
                onClick={() => setMenuOpen(false)}
              >
                My Bookings
              </NavLink>

              {user?.role === "admin" && (
                <NavLink
                  to="/admin"
                  className={navClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Admin Panel
                </NavLink>
              )}

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 md:ml-3 md:flex-row md:items-center md:border-0 md:pt-0">
                <span className="text-sm font-semibold text-slate-700">
                  Hi, {user?.name || user?.email?.split("@")[0] || "User"}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full border border-violet-200 px-5 py-2 text-sm font-bold text-violet-700 transition hover:bg-violet-50"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 md:ml-3 md:flex-row md:border-0 md:pt-0">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-full px-5 py-2 text-center text-sm font-bold text-slate-700 transition hover:bg-violet-50"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2 text-center text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
