import { Router } from "express";
import { body } from "express-validator";
import { login } from "../controllers/authController.js";
import { validateRequest } from "../middleware/validate.js";

const router = Router();

router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail().withMessage("A valid email is required"),
    body("password").isString().isLength({ min: 8, max: 128 }).withMessage("A valid password is required"),
  ],
  validateRequest,
  login,
);

export default router;
