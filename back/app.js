import express from "express";
import cors from "cors";
import morgan from "morgan";
import userRoute from "./routes/userRoute.js";
import errorHandling from "./middlewares/errorHandling.js";
import goalRoute from "./routes/goalRoute.js";
import depositRoute from "./routes/depositRoute.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({ message: "OK" });
});

app.use("/api/users", userRoute);
app.use("/api/goals", goalRoute);
app.use("/api/deposits", depositRoute);

app.use(errorHandling);

export default app;
