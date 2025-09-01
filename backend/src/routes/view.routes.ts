import { Router } from "express";
import { prisma } from "../config/prisma";

const router = Router();

router.get("/", async (req, res) => {
  const rentals = await prisma.rental.findMany({ include: { song: true, user: true } });
  res.render("index", { rentals });
});

router.get("/songs", async (req, res) => {
  const songs = await prisma.song.findMany();
  res.render("songs", { songs });
});

router.get("/rentals", async (req, res) => {
  const rentals = await prisma.rental.findMany({ include: { song: true, user: true } });
  res.render("rentals", { rentals });
});

router.get("/wishlist", async (req, res) => {
  const wishlist = await prisma.wishlistItem.findMany({ include: { song: true } });
  res.render("wishlist", { wishlist });
});

export default router;