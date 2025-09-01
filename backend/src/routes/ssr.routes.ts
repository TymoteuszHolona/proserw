import { Router } from "express";
import { prisma } from "../config/prisma";

const router = Router();

router.get("/", (req, res) => {
  res.render("index", { title: "Home" });
});

router.get("/songs", async (req, res) => {
  const songs = await prisma.song.findMany();
  res.render("songs", { title: "Songs", songs });
});

router.get("/rentals", async (req, res) => {
  const rentals = await prisma.rental.findMany({
    include: { song: true }
  });
  res.render("rentals", { title: "Rentals", rentals });
});

export default router;
