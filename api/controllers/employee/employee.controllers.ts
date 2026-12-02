import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ZodError } from "zod";
import {
  deleteEmployeesIdService,
  getAllEmployeesService,
  getEmployeeSearchService,
  getEmployeesIdService,
  postAllEmployeesService,
  putEmployeesIdService,
} from "../../services/employee/employee.services";

const handleError = (error: unknown, res: Response) => {
  if (error instanceof ZodError) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      message: error.issues.map((issue) => issue.message).join(", "),
    });
  }

  if (error instanceof Error) {
    if ("code" in error && error.code === 11000) {
      return res.status(StatusCodes.CONFLICT).json({
        message: "Employee email already exists",
      });
    }

    if ("status" in error && typeof error.status === "number") {
      return res.status(error.status).json({
        message: error.message,
      });
    }
  }

  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    message: "Internal server error",
  });
};

const getUserId = (req: Request): string => {
  if (!req.userId) {
    throw Object.assign(new Error("Authentication required"), { status: 401 });
  }

  return req.userId;
};

// GET ALL EMPLOYEES
export const getAllEmployeeController = async (req: Request, res: Response) => {
  try {
    const employees = await getAllEmployeesService(getUserId(req));

    return res.status(StatusCodes.OK).json(employees);
  } catch (error) {
    return handleError(error, res);
  }
};

// CREATE EMPLOYEE
export const postAllEmployeesController = async (
  req: Request,
  res: Response,
) => {
  try {
    const employee = await postAllEmployeesService(
      req.body,
      getUserId(req),
      req.file,
    );

    return res.status(StatusCodes.CREATED).json(employee);
  } catch (error) {
    return handleError(error, res);
  }
};

// GET EMPLOYEE BY ID
export const getEmployeesIdController = async (req: Request, res: Response) => {
  try {
    const eid = req.params.eid as string;

    const employee = await getEmployeesIdService(eid, getUserId(req));

    return res.status(StatusCodes.OK).json(employee);
  } catch (error) {
    return handleError(error, res);
  }
};

// UPDATE EMPLOYEE
export const putEmployeesIdController = async (req: Request, res: Response) => {
  try {
    const eid = req.params.eid as string;

    const employee = await putEmployeesIdService(
      eid,
      req.body,
      getUserId(req),
      req.file,
    );

    return res.status(StatusCodes.OK).json(employee);
  } catch (error) {
    return handleError(error, res);
  }
};
// DELETE EMPLOYEE
export const deleteEmployeesIdController = async (
  req: Request,
  res: Response,
) => {
  try {
    const eid = req.query.eid;

    if (typeof eid !== "string") {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Employee ID is required",
      });
    }

    await deleteEmployeesIdService(eid, getUserId(req));

    return res.status(StatusCodes.NO_CONTENT).send();
  } catch (error) {
    return handleError(error, res);
  }
};

// SEARCH EMPLOYEES
export const getEmployeeSearchController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { department, position } = req.query;

    if (
      (department !== undefined && typeof department !== "string") ||
      (position !== undefined && typeof position !== "string")
    ) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Invalid search parameters",
      });
    }

    const employees = await getEmployeeSearchService(
      department,
      position,
      getUserId(req),
    );

    return res.status(StatusCodes.OK).json(employees);
  } catch (error) {
    return handleError(error, res);
  }
};
