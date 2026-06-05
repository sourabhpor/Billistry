import { Router } from "express";
const router = Router();
import userController from "../controllers/userController.js";
import userMiddleware from "../middlewares/userMiddleware.js";
import userValidation from "../validation/userValidation.js";
import validate from "../middlewares/validateMiddleware.js";

router.post(
  "/signup",
  validate(userValidation.registerValidation),
  userMiddleware.checkEmailExist,
  userController.registerUser,
);

router.post(
  "/login",
  validate(userValidation.loginValidation),
  userMiddleware.checkValidEmail,
  userController.loginUser,
);

export default router;
