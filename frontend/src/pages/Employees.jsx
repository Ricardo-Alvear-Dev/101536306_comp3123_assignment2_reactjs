import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getEmployees, deleteEmployee } from "../api/employee.api";
import EmployeeTable from "../components/EmployeeTable";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";

const Employees = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data: employees = [],
    isPending,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["employees", user?.id],
    queryFn: getEmployees,
    enabled: Boolean(user?.id),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteEmployee,

    onSuccess: (_, id) => {
      queryClient.removeQueries({
        queryKey: ["employee", user.id, id],
      });

      queryClient.invalidateQueries({
        queryKey: ["employees", user.id],
      });

      toast.success("Employee deleted successfully");
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const handleDelete = (employee) => {
    const confirmed = window.confirm(
      `Delete ${employee.first_name} ${employee.last_name}?`,
    );

    if (confirmed) {
      deleteMutation.mutate(employee._id);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Employees</h1>

          <p className="mt-1 text-slate-400">Manage your employee records.</p>
        </div>

        <Link
          to="/employees/add"
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium hover:bg-blue-700"
        >
          Add Employee
        </Link>
      </div>

      {isPending ? (
        <p role="status">Loading employees...</p>
      ) : isError ? (
        <div role="alert" className="rounded-xl bg-slate-800 p-6">
          <p className="text-red-400">{getErrorMessage(error)}</p>

          <button
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2"
          >
            Try Again
          </button>
        </div>
      ) : employees.length === 0 ? (
        <div className="rounded-xl border border-slate-700 bg-slate-900 p-12 text-center">
          <h2 className="text-xl font-semibold">No employees found</h2>

          <p className="mt-2 text-slate-400">
            Add your first employee to get started.
          </p>
        </div>
      ) : (
        <>
          <p className="text-slate-400">Total employees: {employees.length}</p>

          <EmployeeTable
            employees={employees}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isPending}
          />
        </>
      )}
    </section>
  );
};

export default Employees;
