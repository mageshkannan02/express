import { Router } from "express";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../controller/task_controller";

import { authenticate } from "../middleware/auth_middleware";
import { asyncHandler } from "../utils/async_handler";

const router = Router();

router.use(authenticate);

router.get("/", asyncHandler(getTasks));
router.post("/", asyncHandler(createTask));
router.put("/:id", asyncHandler(updateTask));
router.delete("/:id", asyncHandler(deleteTask));

export default router;