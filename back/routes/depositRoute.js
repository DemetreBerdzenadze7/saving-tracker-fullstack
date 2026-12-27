import express from "express";
import auth from "../middlewares/auth.js";
import {
  createDeposit,
  getAllDeposits,
  getDeposits,
} from "../controllers/depositControllers.js";

const depositRoute = express.Router();

depositRoute.use(auth);

depositRoute.route("/").get(getAllDeposits);
depositRoute.route("/:goalId").get(getDeposits).post(createDeposit);

export default depositRoute;
