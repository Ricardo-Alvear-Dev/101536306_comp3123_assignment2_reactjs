import { useState } from "react";
import { Link } from "react-router-dom";
import { employeeSchema } from "../schemas/employee.schema";
import { formatInputDate } from "../utils/formatters";
import { createEmployeeFormData } from "../utils/createEmployeeFormData";
import ImageUpload from "./ImageUpload";

const EmployeeForm = ({
  employee,
  onSubmit,
  isPending,
  error,
  submitLabel,
}) => {
  const [formData, setFormData] = useState({
    first_name: employee?.first_name ?? "",
    last_name: employee?.last_name ?? "",
    email: employee?.email ?? "",
    position: employee?.position ?? "",
    department: employee?.department ?? "",
    salary: String(employee?.salary ?? ""),
    date_of_joining: formatInputDate(employee?.date_of_joining),
  });

  const [image, setImage] = useState(null);
  const [imageError, setImageError] = useState(null);
  const [errors, setErrors] = useState({});

  const fields = [
    { name: "first_name", label: "First Name", type: "text" },
    { name: "last_name", label: "Last Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "position", label: "Position", type: "text" },
    { name: "department", label: "Department", type: "text" },
    { name: "salary", label: "Salary", type: "number" },
    {
      name: "date_of_joining",
      label: "Date of Joining",
      type: "date",
    },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (imageError || isPending) return;

    const result = employeeSchema.safeParse(formData);

    if (!result.success) {
      const validationErrors = {};

      result.error.issues.forEach((issue) => {
        validationErrors[issue.path[0]] = issue.message;
      });

      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const payload = createEmployeeFormData(result.data, image);

    onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-xl border border-slate-700 bg-slate-900 p-6"
    >
      <ImageUpload
        file={image}
        onChange={setImage}
        existingImage={employee?.profile_picture}
        disabled={isPending}
        error={imageError}
        onError={setImageError}
      />

      <div className="border-t border-slate-700" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="mb-2 block font-medium">
              {field.label}
            </label>

            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={formData[field.name]}
              onChange={handleChange}
              disabled={isPending}
              min={field.type === "number" ? 0 : undefined}
              step={field.type === "number" ? "0.01" : undefined}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={
                errors[field.name] ? `${field.name}-error` : undefined
              }
              className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
            />

            {errors[field.name] && (
              <p
                id={`${field.name}-error`}
                className="mt-1 text-sm text-red-400"
              >
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}
      </div>

      {error && (
        <div role="alert" className="rounded-lg bg-red-500/10 p-3 text-red-400">
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isPending || Boolean(imageError)}
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending ? "Saving..." : submitLabel}
        </button>

        <Link
          to="/employees"
          className="rounded-lg bg-slate-700 px-6 py-3 hover:bg-slate-600"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
};

export default EmployeeForm;
