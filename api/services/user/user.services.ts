import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { z } from "zod";
import userModel from "../../models/user/user.model";

const userInputValidation = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(8).max(72),
});

const createError = (message: string, status: number) => {
  return Object.assign(new Error(message), { status });
};

const generateToken = (userId: string) => {
  const secret = process.env.JWT;

  if (!secret) {
    throw new Error("JWT secret is not configured");
  }

  return jwt.sign(
    { userId },
    secret,
    { expiresIn: "1d" },
  );
};

export const postSignUpUserService = async (input: {
  email: string;
  password: string;
}) => {
  const { email, password } = userInputValidation.parse(input);

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw createError("Password is too long", 400);
  }

  const existingUser = await userModel.findOne({ email });

  if (existingUser) {
    throw createError("Email already taken", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    email,
    hashedPassword,
  });

  return {
    token: generateToken(user._id.toString()),
    user: {
      id: user._id.toString(),
      email: user.email,
    },
  };
};

export const postLoginUserService = async (input: {
  email: string;
  password: string;
}) => {
  const { email, password } = userInputValidation.parse(input);

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw createError("Password is too long", 400);
  }

  const user = await userModel.findOne({ email });

  if (!user) {
    throw createError("Invalid email or password", 401);
  }

  const validPassword = await bcrypt.compare(
    password,
    user.hashedPassword,
  );

  if (!validPassword) {
    throw createError("Invalid email or password", 401);
  }

  return {
    token: generateToken(user._id.toString()),
    user: {
      id: user._id.toString(),
      email: user.email,
    },
  };
};
