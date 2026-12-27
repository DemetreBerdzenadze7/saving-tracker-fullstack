import express from "express";
import auth from "../middlewares/auth.js";
import {
  createDeposit,
  getDeposits,
} from "../controllers/depositControllers.js";

const depositRoute = express.Router();

depositRoute.use(auth);

depositRoute.route("/:goalId").get(getDeposits).post(createDeposit);

export default depositRoute;
