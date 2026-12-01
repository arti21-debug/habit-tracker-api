import express from "express";
import { healthRouter } from "./routes/health.routes.js";
import { habitsRouter } from "./routes/habits.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

// Создаём Express-приложение
export const app = express();

// Middleware для парсинга JSON в req.body
app.use(express.json());

// Подключаем healthRouter по префиксу /health
app.use("/health", healthRouter);
app.use("/habits", habitsRouter);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);
