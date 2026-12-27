import express from "express";
import {
  forgotPassword,
  logIn,
  resetPassword,
  signUp,
} from "../controllers/userControllers.js";

const userRoute = express.Router();

userRoute.route("/sign-up").post(signUp);
userRoute.route("/log-in").post(logIn);
userRoute.route("/forgot-password").post(forgotPassword);
userRoute.route("/reset-password").post(resetPassword);

export default userRoute;
