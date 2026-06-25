import express from "express";
import dotenv from "dotenv";
import dbConnect from "./config/dbConnect.js";
import goalRouter from "./routes/goalRoutes.js";
import userRouter from "./routes/userRoutes.js";
import cors from "cors";

dotenv.config();

const port = process.env.PORT || 5000;

dbConnect();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/goals", goalRouter);
app.use("/api/users", userRouter);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});