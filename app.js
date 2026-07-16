import express from "express";
import { employeeRouter } from "./employees";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

//path is "/employees"
app.use("/employees", employeeRouter);

app.use((err, req, res, next) => {
  res.status(500).send(err.message);
});

export default app;
