import { Router } from "express";
import { body, param } from "express-validator";
import {
  createProject,
  deleteProject,
  getProject,
  listProjects,
  updateProject,
} from "../controllers/projectController.js";
import { protect } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validate.js";

const router = Router();
const projectRules = [
  body("title").isString().trim().isLength({ min: 2, max: 140 }),
  body("description").isString().trim().isLength({ min: 20, max: 1200 }),
  body("category").isString().trim().isLength({ min: 2, max: 100 }),
  body("period").optional({ values: "falsy" }).isString().trim().isLength({ max: 80 }),
  body("organization").optional({ values: "falsy" }).isString().trim().isLength({ max: 140 }),
  body("location").optional({ values: "falsy" }).isString().trim().isLength({ max: 140 }),
  body("contribution").optional({ values: "falsy" }).isString().trim().isLength({ max: 1600 }),
  body("technologies").isArray({ max: 20 }),
  body("technologies.*").optional().isString().trim().isLength({ max: 60 }),
  body("github").optional({ values: "falsy" }).isURL({ protocols: ["http", "https"], require_protocol: true }),
  body("liveDemo").optional({ values: "falsy" }).isURL({ protocols: ["http", "https"], require_protocol: true }),
  body("image").optional({ values: "falsy" }).custom((value) => {
    if (/^\/[A-Za-z0-9][A-Za-z0-9/_\-.]*$/.test(value)) return true;
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  }),
  body("imageAlt").optional({ values: "falsy" }).isString().trim().isLength({ max: 240 }),
  body("media").optional().isArray({ max: 8 }),
  body("media.*.src").optional({ values: "falsy" }).custom((value) => {
    if (/^\/[A-Za-z0-9][A-Za-z0-9/_\-.]*$/.test(value)) return true;
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  }),
  body("media.*.alt").optional({ values: "falsy" }).isString().trim().isLength({ max: 240 }),
  body("media.*.label").optional({ values: "falsy" }).isString().trim().isLength({ max: 100 }),
  body("sourceLabel").optional({ values: "falsy" }).isString().trim().isLength({ max: 100 }),
  body("featured").optional().isBoolean(),
];

router.route("/").get(listProjects).post(protect, projectRules, validateRequest, createProject);
router
  .route("/:id")
  .get(param("id").isMongoId(), validateRequest, getProject)
  .put(protect, param("id").isMongoId(), projectRules, validateRequest, updateProject)
  .delete(protect, param("id").isMongoId(), validateRequest, deleteProject);

export default router;
