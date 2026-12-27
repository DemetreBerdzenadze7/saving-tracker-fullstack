import express from "express";
import morgan from "morgan";
import userRoute from "./routes/userRoute.js";
import errorHandling from "./middlewares/errorHandling.js";

const app = express();

app.use(express.json());

if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

app.use("/api/users", userRoute);

app.use(errorHandling);

export default app;
