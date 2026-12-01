import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";
import { HttpError } from "../errors/http-error.js";

// Создаёт middleware для валидации тела запроса по Zod-схеме
export function validateBody(schema: z.ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    // Проверяет данные запроса и получает результат валидации
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // Преобразует ошибки Zod в удобный формат
      const issues = result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));

      // Передаёт ошибку валидации централизованному обработчику ошибок
      next(new HttpError(400, "Validation failed", issues));
      return;
    }

    // Заменяет тело запроса проверенными и преобразованными данными
    req.body = result.data;

    // Передаёт управление следующему middleware или контроллеру
    next();
  };
}