import { Request, Response, NextFunction } from "express";
import { initFirebase } from "../utils/firebase";
import { prisma } from "../app";
import { AppError } from "../errors/app-error";

const admin = initFirebase();

export async function firebaseAuthMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return next(new AppError("Brak tokenu", 401));

  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) return next(new AppError("Nieprawidłowy token", 401));

  try {
    if (!admin || !admin.auth) {
      return next(new AppError("Firebase nie jest skonfigurowane", 501));
    }
    const decoded = await admin.auth().verifyIdToken(token);
    // decoded.uid, decoded.email, decoded.name
    const email = decoded.email;
    if (!email) return next(new AppError("Firebase token nie zawiera email", 400));

    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name: decoded.name || undefined,
          password: null,
        },
      });
    }

    req.user = { id: user.id, email: user.email };
    next();
  } catch (err: any) {
    console.error("Firebase auth error:", err);
    return next(new AppError("Token Firebase nieprawidłowy", 401));
  }
}
