import { CorsOptions } from "cors";
import { ForbiddenError } from "../utils/app_error";

export const defaultWhitelist: string[] = [
  "http://localhost:3000",
];

export const defaultBlacklist: string[] = [];

export const getWhitelist = (): string[] => {
  if (process.env.CORS_WHITELIST) {
    return process.env.CORS_WHITELIST.split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return defaultWhitelist;
};
export const getBlacklist = (): string[] => {
  if (process.env.CORS_BLACKLIST) {
    return process.env.CORS_BLACKLIST.split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return defaultBlacklist;
};

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    const whitelist = getWhitelist();
    const blacklist = getBlacklist();

    if (!origin) {
      return callback(null, true);
    }
    if (blacklist.includes(origin)) {
      return callback(
        new ForbiddenError(`Access blocked by CORS policy: Origin '${origin}' is blacklisted`)
      );
    }
    if (whitelist.includes(origin)) {
      return callback(null, true);
    }
    return callback(
      new ForbiddenError(`Access blocked by CORS policy: Origin '${origin}' is not allowed`)
    );
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  credentials: true
};
