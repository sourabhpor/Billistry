import { Router } from "express";
const router = Router();
import customerController from "../controllers/customerController.js";
import customerValidation from "../validation/customerValidation.js";
import validate from "../middlewares/validateMiddleware.js";

router.post(
  "/customers",
  validate(customerValidation.createCustomerValidation),
  customerController.createCustomer,
);

router.get("/customers", customerController.getCustomers);

export default router;
