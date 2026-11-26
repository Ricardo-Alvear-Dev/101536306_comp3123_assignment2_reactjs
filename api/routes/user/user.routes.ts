import express from "express";
import rateLimit from "express-rate-limit";
import {
  postLoginUserController,
  postSignUpUserController,
} from "../../controllers/user/user.controller";

const userRouter = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many authentication attempts. Try again later.",
  },
});

userRouter.post("/signup", authLimiter, postSignUpUserController);
userRouter.post("/login", authLimiter, postLoginUserController);

export default userRouter;
