import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  getEmployees,
  deleteEmployee,
  searchEmployees,
} from "../api/employee.api";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeSearch from "../components/EmployeeSearch";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import ConfirmDialog from "../components/ConfirmDialog";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { getErrorMessage } from "../utils/getErrorMessage";

const Employees = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const debouncedDepartment = useDebounce(department.trim());

  const debouncedPosition = useDebounce(position.trim());

  const isSearching = Boolean(debouncedDepartment || debouncedPosition);

  const {
    data: employees = [],
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["employees", user?.id, debouncedDepartment, debouncedPosition],

    queryFn: () =>
      isSearching
        ? searchEmployees({
            department: debouncedDepartment,
            position: debouncedPosition,
          })
        : getEmployees(),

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

      setSelectedEmployee(null);

      toast.success("Employee deleted successfully");
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const clearFilters = () => {
    setDepartment("");
    setPosition("");
  };

  const confirmDelete = () => {
    if (selectedEmployee && !deleteMutation.isPending) {
      deleteMutation.mutate(selectedEmployee._id);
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

      <EmployeeSearch
        department={department}
        position={position}
        onDepartmentChange={setDepartment}
        onPositionChange={setPosition}
        onClear={clearFilters}
        isFetching={isFetching}
      />

      {isPending ? (
        <Loading message="Loading employees..." />
      ) : isError ? (
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
        />
      ) : employees.length === 0 ? (
        <EmptyState
          message={
            isSearching
              ? "Try changing your search filters."
              : "Add your first employee to get started."
          }
          showAddButton={!isSearching}
        />
      ) : (
        <>
          <p className="text-slate-400">
            {isSearching ? "Matching employees" : "Total employees"}:{" "}
            {employees.length}
          </p>

          <EmployeeTable
            employees={employees}
            onDelete={setSelectedEmployee}
            isDeleting={deleteMutation.isPending}
          />
        </>
      )}

      <ConfirmDialog
        open={Boolean(selectedEmployee)}
        title="Delete Employee"
        message={`Are you sure you want to delete ${
          selectedEmployee?.first_name ?? ""
        } ${selectedEmployee?.last_name ?? ""}? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setSelectedEmployee(null)}
        isPending={deleteMutation.isPending}
      />
    </section>
  );
};

export default Employees;
