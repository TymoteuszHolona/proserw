import { Router } from "express";
import * as ctrl from "../controllers/whitelist.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
router.post("/", authMiddleware, ctrl.listWhitelist);
router.post("/add/", authMiddleware, ctrl.addToWhitelist);
router.get("/remove/", authMiddleware, ctrl.removeFromWhitelist);

export default router;