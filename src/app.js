import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./config/database.js";
dotenv.config();
import userRoute from "./routes/userRoute.js";
import CustomerRoute from "./routes/customerRoute.js";
import productRoute from "./routes/productRoute.js";
import invoiceRoute from "./routes/invoiceRoute.js";

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/auth", userRoute);
app.use("/", CustomerRoute);
app.use("/", productRoute);
app.use("/", invoiceRoute);
app.get("/", (req, res) => {
  res.send("Connected to the backend server");
});

export default app;
