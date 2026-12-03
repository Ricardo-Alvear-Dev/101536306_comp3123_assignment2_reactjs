import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();

    toast.success("Successfully logged out");

    navigate("/login", {
      replace: true,
    });
  };

  const linkStyle = ({ isActive }) =>
    `rounded-lg px-4 py-2 transition ${
      isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-700"
    }`;

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 bg-slate-900 px-6 py-4">
      <div>
        <h1 className="text-xl font-bold text-white">Employee Management</h1>

        <p className="text-sm text-slate-400">{user?.email}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <NavLink to="/employees" end className={linkStyle}>
          Employees
        </NavLink>

        <NavLink to="/employees/add" className={linkStyle}>
          Add Employee
        </NavLink>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
