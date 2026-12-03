import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getEmployeeById, updateEmployee } from "../api/employee.api";
import EmployeeForm from "../components/EmployeeForm";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";

const EditEmployees = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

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

  const mutation = useMutation({
    mutationFn: (data) => updateEmployee(id, data),

    onSuccess: (updatedEmployee) => {
      queryClient.setQueryData(["employee", user.id, id], updatedEmployee);

      queryClient.invalidateQueries({
        queryKey: ["employees", user.id],
      });

      toast.success("Employee updated successfully");

      navigate(`/employees/${id}`, {
        replace: true,
      });
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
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

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Employee</h1>

        <p className="mt-1 text-slate-400">
          Update {employee.first_name} {employee.last_name}'s information.
        </p>
      </div>

      <EmployeeForm
        key={employee._id}
        employee={employee}
        onSubmit={(data) => mutation.mutate(data)}
        isPending={mutation.isPending}
        submitLabel="Save Changes"
        error={mutation.isError ? getErrorMessage(mutation.error) : null}
      />
    </section>
  );
};

export default EditEmployees;
