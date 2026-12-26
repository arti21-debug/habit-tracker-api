import { prisma } from "../lib/prisma.js";

const DEMO_EMAIL = "demo@example.com";

// Полночь UTC для дня «n дней назад»: в колонку DATE попадёт ровно эта дата
function daysAgo(n: number): Date {
  const now = new Date();
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - n),
  );
}

async function main() {
  // Создаём демо-пользователя или берём существующего
  const user = await prisma.user.upsert({
    where: { email: DEMO_EMAIL },
    update: {},
    create: {
      email: DEMO_EMAIL,
      // Заглушка, а не хеш: войти с ней нельзя. Настоящий хеш появится на неделе 3
      passwordHash: "not-a-real-hash",
      username: "Demo",
      timeZone: "Europe/Kyiv",
    },
  });

  // Убираем прошлые демо-привычки, чтобы повторный запуск не создавал дубли.
  // Отметки удалит сама база (onDelete: Cascade)
  await prisma.habit.deleteMany({ where: { userId: user.id } });

  await prisma.habit.create({
    data: {
      userId: user.id,
      name: "Медитация",
      icon: "🧘",
      color: "#8b83e8",
      category: "Здоровье",
      frequency: "Ежедневно",
      days: [],
      completions: {
        create: [0, 1, 2, 4].map((n) => ({ date: daysAgo(n) })),
      },
    },
  });

  await prisma.habit.create({
    data: {
      userId: user.id,
      name: "Бег",
      icon: "🏃",
      color: "#1D9E75",
      category: "Спорт",
      frequency: "По дням недели",
      days: [1, 3, 5],
    },
  });

  console.log("Seed completed:", {
    users: await prisma.user.count(),
    habits: await prisma.habit.count(),
    completions: await prisma.completion.count(),
  });
}

try {
  await main();
} finally {
  // Закрываем пул подключений, иначе скрипт завершится не сразу
  await prisma.$disconnect();
}
