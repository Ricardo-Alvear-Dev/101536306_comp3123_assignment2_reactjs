import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createEmployee } from "../api/employee.api";
import EmployeeForm from "../components/EmployeeForm";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";

const AddEmployees = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const mutation = useMutation({
    mutationFn: createEmployee,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employees", user.id],
      });

      toast.success("Employee created successfully");

      navigate("/employees", { replace: true });
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add Employee</h1>

        <p className="mt-1 text-slate-400">
          Enter the new employee's information.
        </p>
      </div>

      <EmployeeForm
        onSubmit={(data) => mutation.mutate(data)}
        isPending={mutation.isPending}
        submitLabel="Add Employee"
        error={mutation.isError ? getErrorMessage(mutation.error) : null}
      />
    </section>
  );
};

export default AddEmployees;
