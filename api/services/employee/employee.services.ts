import mongoose from "mongoose";
import { z } from "zod";
import employeeModel from "../../models/employee/employee.model";
import { deleteImage } from "../../utils/deleteImage";
import { saveImage } from "../../utils/saveImage";

const employeeInputValidation = z.object({
  first_name: z.string().trim().min(1),
  last_name: z.string().trim().min(1),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  position: z.string().trim().min(1),
  salary: z
    .union([z.number(), z.string().trim().min(1)])
    .transform((value) => Number(value))
    .pipe(z.number().finite().nonnegative()),
  date_of_joining: z.coerce.date(),
  department: z.string().trim().min(1),
});

const employeeUpdateInputValidation = employeeInputValidation.partial();

const searchQueryValidation = z.object({
  department: z.string().trim().max(100).optional(),
  position: z.string().trim().max(100).optional(),
});

const createError = (message: string, status: number) => {
  return Object.assign(new Error(message), { status });
};

const validateId = (eid: string) => {
  if (!mongoose.isValidObjectId(eid)) {
    throw createError("Invalid employee ID", 400);
  }
};

// GET ALL EMPLOYEES
export const getAllEmployeesService = async (userId: string) => {
  return await employeeModel.find({ user: userId }).sort({ createdAt: -1 });
};

// CREATE EMPLOYEE
export const postAllEmployeesService = async (
  input: unknown,
  userId: string,
  file?: Express.Multer.File,
) => {
  const validInput = employeeInputValidation.parse(input);

  let imageUrl: string | undefined;

  try {
    if (file) {
      const savedImage = await saveImage(file);
      imageUrl = savedImage.imageUrl;
    }

    return await employeeModel.create({
      ...validInput,
      user: userId,
      profile_picture: imageUrl,
    });
  } catch (error) {
    await deleteImage(imageUrl);
    throw error;
  }
};

// GET EMPLOYEE BY ID
export const getEmployeesIdService = async (eid: string, userId: string) => {
  validateId(eid);

  const employee = await employeeModel.findOne({
    _id: eid,
    user: userId,
  });

  if (!employee) {
    throw createError("Employee not found", 404);
  }

  return employee;
};

// UPDATE EMPLOYEE
export const putEmployeesIdService = async (
  eid: string,
  input: unknown,
  userId: string,
  file?: Express.Multer.File,
) => {
  validateId(eid);

  const validInput = employeeUpdateInputValidation.parse(input);

  if (Object.keys(validInput).length === 0 && !file) {
    throw createError("No fields provided to update", 400);
  }

  const existingEmployee = await getEmployeesIdService(eid, userId);

  let newImageUrl: string | undefined;

  try {
    if (file) {
      const savedImage = await saveImage(file);
      newImageUrl = savedImage.imageUrl;
    }

    const updatedEmployee = await employeeModel.findOneAndUpdate(
      {
        _id: eid,
        user: userId,
      },
      {
        $set: {
          ...validInput,
          ...(newImageUrl ? { profile_picture: newImageUrl } : {}),
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedEmployee) {
      throw createError("Employee not found", 404);
    }

    if (newImageUrl) {
      await deleteImage(existingEmployee.profile_picture ?? undefined);
    }

    return updatedEmployee;
  } catch (error) {
    await deleteImage(newImageUrl);
    throw error;
  }
};

// DELETE EMPLOYEE
export const deleteEmployeesIdService = async (eid: string, userId: string) => {
  validateId(eid);

  const employee = await employeeModel.findOneAndDelete({
    _id: eid,
    user: userId,
  });

  if (!employee) {
    throw createError("Employee not found", 404);
  }

  await deleteImage(employee.profile_picture ?? undefined);

  return employee;
};

// SEARCH EMPLOYEES
export const getEmployeeSearchService = async (
  department: string | undefined,
  position: string | undefined,
  userId: string,
) => {
  const validInput = searchQueryValidation.parse({
    department,
    position,
  });

  const filter: Record<string, unknown> = {
    user: userId,
  };

  const escapeRegex = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  if (validInput.department) {
    filter.department = {
      $regex: escapeRegex(validInput.department),
      $options: "i",
    };
  }

  if (validInput.position) {
    filter.position = {
      $regex: escapeRegex(validInput.position),
      $options: "i",
    };
  }

  return await employeeModel.find(filter).sort({ createdAt: -1 });
};
