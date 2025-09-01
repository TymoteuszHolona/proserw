import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../app";
import { signJwt } from "../utils/jwt";
import { AppError } from "../errors/app-error";

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, name } = req.body;
    const exist = await prisma.user.findUnique({ where: { email } });
    if (exist) return next(new AppError("Użytkownik już istnieje", 409));

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { email, password: hashed, name } });
    const token = signJwt({ userId: user.id, email: user.email });

    res.json({ user: { id: user.id, email: user.email, name: user.name }, token });
  } catch (err) {
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.password) return next(new AppError("Błędne dane logowania", 401));

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return next(new AppError("Błędne dane logowania", 401));

    const token = signJwt({ userId: user.id, email: user.email });
    res.json({ user: { id: user.id, email: user.email, name: user.name }, token });
  } catch (err) {
    next(err);
  }
};
