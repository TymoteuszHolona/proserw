import { Request, Response, NextFunction } from "express";
import { prisma } from "../app";
import { AppError } from "../errors/app-error";

export const rentSong = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { songId } = req.body;
    const userId = req.user?.id;
    if (!userId) return next(new AppError("Brak użytkownika", 401));

    const existingRental = await prisma.rental.findFirst({
      where: {
        songId,
        userId,
        returnedAt: null,
      },
    });

    if (existingRental) {
      return next(new AppError("Użytkownik już wypożycza tę piosenkę", 400));
    }

    const rental = await prisma.rental.create({
      data: { songId, userId, dueAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
    });

    res.json(rental);
  } catch (err) {
    next(err);
  }
};

export const returnSong = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const rentalId = parseInt(req.params.id);
    const userId = req.user?.id;

    const rental = await prisma.rental.findUnique({ where: { id: rentalId } });
    if (!rental || rental.userId !== userId) {
      return next(new AppError("Nie znaleziono wypożyczenia", 404));
    }

    const updated = await prisma.rental.update({
      where: { id: rentalId },
      data: { returnedAt: new Date() },
    });

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const listUserRentals = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const rentals = await prisma.rental.findMany({
      where: { userId },
      include: { song: true },
    });

    res.json(rentals);
  } catch (err) {
    next(err);
  }
};
