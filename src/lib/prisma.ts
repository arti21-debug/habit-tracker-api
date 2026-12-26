import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;

// Падаем сразу и с понятным текстом, а не при первом запросе к базе
if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Check your .env file");
}

const adapter = new PrismaPg({ connectionString });

// Один клиент на всё приложение: внутри него живёт пул подключений к базе
export const prisma = new PrismaClient({ adapter });
