import { Link } from "react-router-dom";

const EmptyState = ({
  title = "No employees found",
  message,
  showAddButton = false,
}) => {
  return (
    <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-900 p-12 text-center">
      <h2 className="text-xl font-semibold">{title}</h2>

      <p className="text-slate-400">{message}</p>

      {showAddButton && (
        <Link
          to="/employees/add"
          className="inline-block rounded-lg bg-blue-600 px-5 py-3 hover:bg-blue-700"
        >
          Add Employee
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
