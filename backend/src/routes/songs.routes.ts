import { Router } from "express";
import * as ctrl from "../controllers/songs.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validateDto } from "../middlewares/validate.middleware";
import { CreateSongDTO } from "../dto/song/create-song.dto";
import { UpdateSongDTO } from "../dto/song/update-song.dto";

const router = Router();
router.get("/", ctrl.listSongs);
router.get("/:id", ctrl.getSong);
router.post("/", authMiddleware, validateDto(CreateSongDTO), ctrl.createSong);
router.put("/:id", authMiddleware, validateDto(UpdateSongDTO), ctrl.updateSong);
router.delete("/:id", authMiddleware, ctrl.deleteSong);

export default router;
