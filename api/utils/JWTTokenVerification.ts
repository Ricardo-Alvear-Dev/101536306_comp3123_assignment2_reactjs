import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export const JWTTokenVerification = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  const token = authHeader.slice(7);
  const secret = process.env.JWT;

  if (!secret) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }

  try {
    const decoded = jwt.verify(token, secret, {
      algorithms: ["HS256"],
    });

    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "string" ||
      !mongoose.isValidObjectId(decoded.userId)
    ) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    req.userId = decoded.userId;

    return next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
