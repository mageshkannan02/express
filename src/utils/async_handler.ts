import { Request, RequestHandler, Response, NextFunction } from "express";

type AsyncController<RequestType extends Request = Request> = (
  req: RequestType,
  res: Response,
  next: NextFunction
) => Promise<unknown>;

export const asyncHandler = <RequestType extends Request = Request>(
  controller: AsyncController<RequestType>
): RequestHandler => {
  return async (req, res, next) => {
    try {
      await controller(req as RequestType, res, next);
    } catch (error) {
      next(error);
    }
  };
};