import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";
import { HttpError } from "../errors/http-error.js";

function toIssues(error: z.ZodError) {
  return error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
}

export function validateBody(schema: z.ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      next(new HttpError(400, "Validation failed", toIssues(result.error)));
      return;
    }

    req.body = result.data;
    next();
  };
}

export function validateParams(schema: z.ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      next(new HttpError(400, "Validation failed", toIssues(result.error)));
      return;
    }

    next();
  };
}
