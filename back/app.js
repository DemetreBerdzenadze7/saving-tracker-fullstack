import express from "express";
import morgan from "morgan";
import userRoute from "./routes/userRoute.js";
import errorHandling from "./middlewares/errorHandling.js";
import goalRoute from "./routes/goalRoute.js";

const app = express();

app.use(express.json());

if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

app.use("/api/users", userRoute);
app.use("/api/goals", goalRoute);

app.use(errorHandling);

export default app;
