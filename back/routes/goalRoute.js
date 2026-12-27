import express from "express";
import auth from "../middlewares/auth.js";
import {
  createGoals,
  getOneGoal,
  getGoals,
  updateGoal,
  deleteGoal,
} from "../controllers/goalControllers.js";

const goalRoute = express.Router();

goalRoute.use(auth);

goalRoute.route("/").get(getGoals).post(createGoals);
goalRoute.route("/:id").get(getOneGoal).patch(updateGoal).delete(deleteGoal);

export default goalRoute;
