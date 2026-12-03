import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { getEmployeeById } from "../api/employee.api";
import EmployeeAvatar from "../components/EmployeeAvatar";
import { useAuth } from "../hooks/useAuth";
import { formatSalary, formatDate } from "../utils/formatters";
import { getErrorMessage } from "../utils/getErrorMessage";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const FindEmployees = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const {
    data: employee,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["employee", user?.id, id],
    queryFn: () => getEmployeeById(id),
    enabled: Boolean(user?.id && id),
  });

 if (isPending) {
   return <Loading message="Loading employee..." />;
 }

 if (isError) {
   return (
     <div className="space-y-4">
       <ErrorState message={getErrorMessage(error)} />

       <Link
         to="/employees"
         className="inline-block text-blue-400 hover:underline"
       >
         Back to Employees
       </Link>
     </div>
   );
 }

  const details = [
    { label: "Email", value: employee.email },
    { label: "Position", value: employee.position },
    { label: "Department", value: employee.department },
    { label: "Salary", value: formatSalary(employee.salary) },
    {
      label: "Date of Joining",
      value: formatDate(employee.date_of_joining),
    },
    {
      label: "Created At",
      value: formatDate(employee.createdAt),
    },
  ];

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Employee Details</h1>

      <div className="space-y-6 rounded-xl border border-slate-700 bg-slate-900 p-6">
        <div className="flex items-center gap-4">
          <EmployeeAvatar employee={employee} />

          <div>
            <h2 className="text-2xl font-bold">
              {employee.first_name} {employee.last_name}
            </h2>

            <p className="text-slate-400">{employee.position}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {details.map((detail) => (
            <div key={detail.label} className="rounded-lg bg-slate-800 p-4">
              <p className="text-sm text-slate-400">{detail.label}</p>

              <p className="mt-1 font-medium">{detail.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to={`/employees/${id}/edit`}
            className="rounded-lg bg-blue-600 px-5 py-3"
          >
            Edit Employee
          </Link>

          <Link to="/employees" className="rounded-lg bg-slate-700 px-5 py-3">
            Back to Employees
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FindEmployees;
