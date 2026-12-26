import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// Настройки Prisma CLI (команды npx prisma ...).
// Само приложение этот файл не читает, оно подключается через src/lib/prisma.ts
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx src/scripts/seed.ts",
  },
  datasource: {
    // Миграциям нужно прямое подключение, без пула
    url: env("DIRECT_URL"),
  },
});
