import { Request, Response, NextFunction } from "express";
import { prisma } from "../app";
//import { AppError } from "../errors/app-error";


export const listWhitelist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const whitelists = await prisma.wishlistItem.findMany();
        res.json(whitelists);
    } catch (err) {
        next(err);
    }
};

export const addToWhitelist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId, songId } = req.body;

        const existingEntry = await prisma.wishlistItem.findFirst({
            where: {
                userId: userId,
                songId: songId
            }
        });

        if (existingEntry) {
            return res.status(409).json({ message: "Whitelist item already exists." });
        }

        const whitelistEntry = await prisma.wishlistItem.create({
            data: {
                user: { connect: { id: userId } },
                song: { connect: { id: songId } }
            }
        });
        res.status(201).json(whitelistEntry);
    } catch (err) {
        next(err);
    }
};

export const removeFromWhitelist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.body.id;
        const { songId } = req.body;

        const whitelistEntry = await prisma.wishlistItem.findFirst({
            where: {
                userId: userId,
                songId: songId
            }
        });

        if (!whitelistEntry) {
            return res.status(404).json({ message: "Whitelist item not found." });
        }

        await prisma.wishlistItem.delete({
            where: { id: whitelistEntry.id }
        });

        res.status(204).send();
    } catch (err) {
        next(err);
    }
};