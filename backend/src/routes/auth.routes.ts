import { Router } from "express";
import * as ctrl from "../controllers/auth.controller";
import { validateDto } from "../middlewares/validate.middleware";
import { RegisterDTO } from "../dto/auth/register.dto";
import { LoginDTO } from "../dto/auth/login.dto";

const router = Router();
router.post("/register", validateDto(RegisterDTO), ctrl.register);
router.post("/login", validateDto(LoginDTO), ctrl.login);

export default router;
