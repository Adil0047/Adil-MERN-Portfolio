import { Router } from "express";
import { body, param } from "express-validator";
import {
  createMessage,
  deleteMessage,
  listMessages,
  markMessageRead,
} from "../controllers/contactController.js";
import { protect } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validate.js";

const router = Router();

router
  .route("/")
  .post(
    [
      body("name").isString().trim().isLength({ min: 2, max: 80 }),
      body("email").isEmail().normalizeEmail().isLength({ max: 160 }),
      body("message").isString().trim().isLength({ min: 10, max: 2000 }),
    ],
    validateRequest,
    createMessage,
  )
  .get(protect, listMessages);

router.patch(
  "/:id/read",
  protect,
  param("id").isMongoId(),
  validateRequest,
  markMessageRead,
);
router.delete(
  "/:id",
  protect,
  param("id").isMongoId(),
  validateRequest,
  deleteMessage,
);

export default router;
