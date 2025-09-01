import { Request, Response, NextFunction } from "express";
import { ValidationError } from "class-validator";
import { AppError } from "../errors/app-error";

function formatValidationErrors(errors: ValidationError[]): string[] {
  const result: string[] = [];
  for (const err of errors) {
    if (err.constraints) {
      result.push(...Object.values(err.constraints));
    }
    if (err.children && err.children.length) {
      result.push(...formatValidationErrors(err.children));
    }
  }
  return result;
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error(err);

  if (Array.isArray(err) && err[0] instanceof ValidationError) {
    const messages = formatValidationErrors(err);
    return res.status(400).json({ message: "Validation error", errors: messages });
  }

  if (err instanceof AppError) {
    return res.status(err.status).json({ message: err.message });
  }

  // fallback
  const status = err.status || 500;
  const message = err.message || "Wystąpił błąd serwera";
  res.status(status).json({ message });
}
