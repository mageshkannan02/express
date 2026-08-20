import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import {
  InternalServerError,
  UnauthorizedError
} from "../utils/app_error";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return next(new UnauthorizedError("Authorization header required"));
    }

    const [type, token] = authorization.split(" ");

    if (type !== "Bearer" || !token) {
      return next(new UnauthorizedError("Invalid authorization format"));
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new InternalServerError("JWT_SECRET is not configured");
    }

    const decoded = jwt.verify(token, secret);

    if (typeof decoded === "string") {
      throw new UnauthorizedError("Invalid token");
    }

    req.user = {
      userId: decoded.userId,
      email: decoded.email,
    };

    next();
  } catch (error) {
    next(new UnauthorizedError("Invalid or expired token"));
  }
};
