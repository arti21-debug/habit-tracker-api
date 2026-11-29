// Загружает переменные окружения из .env
import "dotenv/config";

// Импортируем настроенное Express-приложение
import { app } from "./app.js";

// Берём PORT из .env.
// Если PORT отсутствует или falsy — используем 3000.
const PORT = Number(process.env.PORT) || 3000;

// Запускаем HTTP-сервер
app.listen(PORT, () => {
  // Callback выполняется после успешного запуска сервера
  console.log(`Server is running on http://localhost:${PORT}`);
});
