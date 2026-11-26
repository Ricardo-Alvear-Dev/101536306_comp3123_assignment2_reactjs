import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ZodError } from "zod";
import {
  postLoginUserService,
  postSignUpUserService,
} from "../../services/user/user.services";

const handleError = (error: unknown, res: Response) => {
  if (error instanceof ZodError) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      message: error.issues.map((issue) => issue.message).join(", "),
    });
  }

  if (error instanceof Error) {
    if ("code" in error && error.code === 11000) {
      return res.status(StatusCodes.CONFLICT).json({
        message: "Email already taken",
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

export const postSignUpUserController = async (req: Request, res: Response) => {
  try {
    const result = await postSignUpUserService(req.body);

    return res.status(StatusCodes.CREATED).json(result);
  } catch (error) {
    return handleError(error, res);
  }
};

export const postLoginUserController = async (req: Request, res: Response) => {
  try {
    const result = await postLoginUserService(req.body);

    return res.status(StatusCodes.OK).json(result);
  } catch (error) {
    return handleError(error, res);
  }
};
