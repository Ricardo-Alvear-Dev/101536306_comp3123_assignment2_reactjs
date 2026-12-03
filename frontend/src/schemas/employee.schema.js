import { z } from "zod";

export const employeeSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required"),

  last_name: z.string().trim().min(1, "Last name is required"),

  email: z.string().trim().toLowerCase().pipe(z.email()),

  position: z.string().trim().min(1, "Position is required"),

  department: z.string().trim().min(1, "Department is required"),

  salary: z
    .string()
    .trim()
    .min(1, "Salary is required")
    .pipe(z.coerce.number().finite().nonnegative()),

  date_of_joining: z.iso.date(),
});
