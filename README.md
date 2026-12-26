# habit-tracker-api

Habit Tracker REST API (Node.js, Express, PostgreSQL).
Work in progress: migrating the frontend from Supabase to a custom backend.

## Tech stack

Node.js, Express 5, TypeScript, Zod (validation), PostgreSQL + Prisma 7.

The `/habits` endpoints still keep data in memory. Moving them to the database is the next part of week 2.

## Getting started

Requirements: Node.js 22+ and a PostgreSQL database (for example, a free [Neon](https://neon.com) project).

```bash
git clone https://github.com/arti21-debug/habit-tracker-api.git
cd habit-tracker-api
npm install
cp .env.example .env   # then put your database URLs into .env
npm run db:migrate     # create tables
npm run db:generate    # generate Prisma Client
npm run db:seed        # demo data (optional)
npm run dev
```

The server starts on http://localhost:3000 (check `GET /health`).

## Scripts

| Script                | Description                       |
| --------------------- | --------------------------------- |
| `npm run dev`         | Start in watch mode (tsx)         |
| `npm run build`       | Compile TypeScript to `dist/`     |
| `npm start`           | Run the compiled server           |
| `npm run lint`        | Run ESLint                        |
| `npm run format`      | Format code with Prettier         |
| `npm run db:migrate`  | Create and apply migrations (dev) |
| `npm run db:generate` | Generate Prisma Client            |
| `npm run db:seed`     | Fill the database with demo data  |
| `npm run db:studio`   | Browse the data in Prisma Studio  |

## Error format

```json
{
  "message": "Validation failed",
  "issues": [{ "path": "name", "message": "..." }]
}
```

`issues` is present only for validation errors (400). Unknown routes and missing resources return 404, unexpected errors return 500 without details.

## Project structure

```
prisma/
├── schema.prisma  # data models
└── migrations/    # SQL history of schema changes
src/
├── routes/        # URL + method -> controller
├── controllers/   # HTTP layer (req/res, status codes)
├── services/      # business logic (no HTTP)
├── schemas/       # Zod schemas
├── middleware/    # validation, error handler
├── errors/        # HttpError
├── lib/           # Prisma Client
├── scripts/       # database seed
└── types/
```

## Scope (API v1)

| Method | Path                          | Auth | Description                                            | Success |
| ------ | ----------------------------- | ---- | ------------------------------------------------------ | ------- |
| GET    | /health                       | no   | Проверка, что сервер жив                               | 200     |
| POST   | /auth/register                | no   | Регистрация                                            | 201     |
| POST   | /auth/login                   | no   | Вход, выдача токена                                    | 200     |
| GET    | /auth/me                      | yes  | Текущий пользователь (включая timezone и avatarUrl)    | 200     |
| PATCH  | /auth/me                      | yes  | Обновление данных пользователя (timezone, имя)         | 200     |
| GET    | /habits                       | yes  | Мои привычки с отметками выполнения                    | 200     |
| POST   | /habits                       | yes  | Создание привычки                                      | 201     |
| GET    | /habits/:id                   | yes  | Привычка по id                                         | 200     |
| PATCH  | /habits/:id                   | yes  | Изменение привычки (в т.ч. архивация через isArchived) | 200     |
| DELETE | /habits/:id                   | yes  | Удаление привычки                                      | 204     |
| GET    | /habits/:id/completions       | yes  | Отметки привычки (период: ?from=&to=)                  | 200     |
| PUT    | /habits/:id/completions/:date | yes  | Отметить выполненной за дату                           | 200     |
| DELETE | /habits/:id/completions/:date | yes  | Отменить отметку за дату                               | 204     |
| GET    | /habits/:id/stats             | yes  | Стрики и статистика привычки                           | 200     |

## Out of scope

- Загрузка аватара
- Сброс пароля
- Refresh-токен
- Вход через Google
- Выход из системы

## Progress

- [x] Week 1: Express, TypeScript, validation
- [ ] Week 2: PostgreSQL and Prisma
- [ ] Week 3: Authorization
- [ ] Week 4: Business logic
- [ ] Week 5: Tests and CI
- [ ] Week 6: Frontend integration
- [ ] Week 7: Docker and deploy
- [ ] Week 8: Docs and polish
