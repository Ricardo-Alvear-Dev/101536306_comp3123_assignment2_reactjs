import { Link } from "react-router-dom";
import EmployeeAvatar from "./EmployeeAvatar";
import { formatSalary, formatDate } from "../utils/formatters";

const EmployeeTable = ({ employees, onDelete, isDeleting }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700">
      <table className="w-full text-left">
        <thead className="bg-slate-800 text-slate-300">
          <tr>
            <th className="p-4">Employee</th>
            <th className="p-4">Position</th>
            <th className="p-4">Department</th>
            <th className="p-4">Salary</th>
            <th className="p-4">Joining Date</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr
              key={employee._id}
              className="border-t border-slate-700 bg-slate-900 hover:bg-slate-800"
            >
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <EmployeeAvatar employee={employee} />

                  <div>
                    <p className="font-semibold">
                      {employee.first_name} {employee.last_name}
                    </p>

                    <p className="text-sm text-slate-400">{employee.email}</p>
                  </div>
                </div>
              </td>

              <td className="p-4">{employee.position}</td>

              <td className="p-4">{employee.department}</td>

              <td className="p-4">{formatSalary(employee.salary)}</td>

              <td className="p-4">{formatDate(employee.date_of_joining)}</td>

              <td className="p-4">
                <div className="flex gap-2">
                  <Link
                    to={`/employees/${employee._id}`}
                    className="rounded-lg bg-slate-700 px-3 py-2 text-sm hover:bg-slate-600"
                  >
                    View
                  </Link>

                  <Link
                    to={`/employees/${employee._id}/edit`}
                    className="rounded-lg bg-blue-600 px-3 py-2 text-sm hover:bg-blue-700"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => onDelete(employee)}
                    disabled={isDeleting}
                    className="rounded-lg bg-red-600 px-3 py-2 text-sm hover:bg-red-700 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
