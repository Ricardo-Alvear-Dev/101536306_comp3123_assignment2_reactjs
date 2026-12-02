import express from "express";
import {
  deleteEmployeesIdController,
  getAllEmployeeController,
  getEmployeeSearchController,
  getEmployeesIdController,
  postAllEmployeesController,
  putEmployeesIdController,
} from "../../controllers/employee/employee.controllers";
import { JWTTokenVerification } from "../../utils/JWTTokenVerification";
import upload from "../../middlewares/imageUpload";

const employeeRouter = express.Router();

employeeRouter.use(JWTTokenVerification);

employeeRouter
  .route("/employees")
  .get(getAllEmployeeController)
  .post(upload.single("image"), postAllEmployeesController)
  .delete(deleteEmployeesIdController);

employeeRouter.route("/employees/search").get(getEmployeeSearchController);

employeeRouter
  .route("/employees/:eid")
  .get(getEmployeesIdController)
  .patch(upload.single("image"), putEmployeesIdController);

export default employeeRouter;
