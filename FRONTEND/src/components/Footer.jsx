
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-16 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3 lg:px-8">
        <div>
          <Link to="/" className="text-2xl font-extrabold">
            Event<span className="text-violet-400">Sphere</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            Discover amazing experiences, explore exciting events and book
            your next unforgettable moment with us.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/" className="transition hover:text-violet-300">
              Explore Events
            </Link>
            <Link to="/bookings" className="transition hover:text-violet-300">
              My Bookings
            </Link>
            <Link to="/login" className="transition hover:text-violet-300">
              Login
            </Link>
            <Link to="/register" className="transition hover:text-violet-300">
              Create Account
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Your Next Experience</h3>
          <p className="text-sm leading-7 text-slate-400">
            Find events you love, reserve your tickets and make every moment
            memorable.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-violet-900/40"
          >
            Explore Now →
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} EventSphere. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
