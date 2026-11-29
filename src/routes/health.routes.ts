import { Router } from "express";

// Создаём отдельный маршрутизатор
export const healthRouter = Router();

// Регистрируем GET-маршрут /
healthRouter.get("/", (_req, res) => {
  // Отправляем HTTP-ответ со статусом 200
  // и JSON-объектом { status: "ok" }
  res.status(200).json({ status: "ok" });
});
