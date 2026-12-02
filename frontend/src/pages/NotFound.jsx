import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const NotFound = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-white">
      <h1 className="text-8xl font-bold text-blue-500">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">Page Not Found</h2>

      <p className="mt-2 text-slate-400">The requested page does not exist.</p>

      <Link
        to={isAuthenticated ? "/employees" : "/login"}
        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 hover:bg-blue-700"
      >
        Go Back
      </Link>
    </div>
  );
};

export default NotFound;
