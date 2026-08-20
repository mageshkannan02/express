import { Router } from "express";
import {
  register,
  login
} from "../controller/auth_controller";
import { asyncHandler } from "../utils/async_handler";

const router = Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));

export default router;