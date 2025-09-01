import { Router } from "express";
import * as ctrl from "../controllers/rentals.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
router.post("/", authMiddleware, ctrl.rentSong);
router.post("/:id/return", authMiddleware, ctrl.returnSong);
router.get("/me", authMiddleware, ctrl.listUserRentals);


export default router;
