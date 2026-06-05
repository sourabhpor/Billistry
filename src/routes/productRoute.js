import { Router } from "express";
const router = Router();
import productController from "../controllers/productController.js";
import validate from "../middlewares/validateMiddleware.js";
import productValidation from "../validation/productValidation.js";

router.post(
  "/products",
  validate(productValidation.createCustomerValidation),
  productController.createProduct,
);
router.get("/products", productController.getProducts);

export default router;
