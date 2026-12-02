import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const EmployeeLayout = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default EmployeeLayout;
