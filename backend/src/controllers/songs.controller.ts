import { Request, Response } from "express";
import { prisma } from "../app";

export const listSongs = async (req: Request, res: Response) => {
  const songs = await prisma.song.findMany();
  res.json(songs);
};

export const getSong = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const song = await prisma.song.findUnique({ where: { id } });
  if (!song) return res.status(404).json({ message: "Nie znaleziono piosenki" });
  res.json(song);
};

export const createSong = async (req: Request, res: Response) => {
  const { title, artist, album, genre, durationSec } = req.body;
  const song = await prisma.song.create({
    data: { title, artist, album, genre, durationSec: durationSec ?? null },
  });
  res.status(201).json(song);
};

export const updateSong = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = req.body;
  const song = await prisma.song.update({ where: { id }, data });
  res.json(song);
};

export const deleteSong = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await prisma.song.delete({ where: { id } });
  res.status(204).send();
};
