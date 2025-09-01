import jwt from "jsonwebtoken";
const SECRET = process.env.JWT_SECRET || "dev_secret";

export function signJwt(payload: object, expiresIn = process.env.JWT_EXPIRES_IN || "1d") {
  return jwt.sign(payload, SECRET, { expiresIn });
}

export function verifyJwt<T = any>(token: string): T {
  return jwt.verify(token, SECRET) as T;
}
