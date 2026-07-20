import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-8xl font-extrabold text-blue-600 md:text-9xl">
          404
        </h1>

        <h2 className="mt-6 text-4xl font-bold text-gray-900">
          Oops! Page Not Found
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
          The page you are looking for might have been removed, renamed,
          or is temporarily unavailable. Please check the URL or return
          to the homepage.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Home size={20} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    </section>
  );
};

export default NotFound;