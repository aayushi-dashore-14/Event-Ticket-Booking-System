
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-6">
      <div className="max-w-lg text-center">
        <p className="text-8xl font-extrabold text-violet-600">404</p>

        <h1 className="mt-5 text-3xl font-extrabold text-slate-900">
          Page Not Found
        </h1>

        <p className="mt-3 text-slate-500">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="mt-7 inline-block rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-3 font-bold text-white shadow-md hover:opacity-90"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
