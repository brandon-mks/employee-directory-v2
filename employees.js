import express from "express";
import { employees, getEmployee, getEmployees, getRandomEmployee } from "#db/employees";

export const employeeRouter = express.Router();

employeeRouter.get("/", (req, res) => {
  const employees = getEmployees();
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
employeeRouter.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

employeeRouter.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = getEmployee(+id);

  if (!employee) {
    return res.status(404).send(`Employee #${id} not found.`);
  }

  res.send(employee);
});

employeeRouter.post("/", (req, res, next) => {
  if (!req.body) {
    res.status(400).send("Please provide an employee name");
  }
  if (!req.body.name || req.body.name.length < 1) {
    res.status(400).send("Please provide an employee name");
  }
  const newEmployee = {
    name: `${req.body.name}`,
  };
  employees.push(newEmployee);
  newEmployee = { ...newEmployee, id: employees[newEmployee] };
  //Can't figure out why this isn't working correctly
  res.status(201).send(newEmployee);
});

employeeRouter.use((err, req, res, next) => {
  res.status(500).send(err.message);
});
