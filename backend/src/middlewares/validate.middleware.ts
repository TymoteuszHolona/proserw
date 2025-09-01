import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { Request, Response, NextFunction } from "express";

export function validateDto(dtoClass: any) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const dtoObject = plainToInstance(dtoClass, req.body);
    const errors = await validate(dtoObject, { whitelist: true, forbidNonWhitelisted: false });
    if (errors.length > 0) {
      return next(errors);
    }
    req.body = dtoObject;
    return next();
  };
}
