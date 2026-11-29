# habit-tracker-api
Habit Tracker REST API (Node.js, Express, PostgreSQL).
Work in progress: migrating the frontend from Supabase to a custom backend.

## Scope (API v1)

| Method | Path | Auth | Description | Success |
|---|---|---|---|---|
| GET | /health | no | Проверка, что сервер жив | 200 |
| POST | /auth/register | no | Регистрация | 201 |
| POST | /auth/login | no | Вход, выдача токена | 200 |
| GET | /auth/me | yes | Текущий пользователь (включая timezone и avatarUrl) | 200 |
| PATCH | /auth/me | yes | Обновление данных пользователя (timezone, имя) | 200 |
| GET | /habits | yes | Мои привычки с отметками выполнения | 200 |
| POST | /habits | yes | Создание привычки | 201 |
| GET | /habits/:id | yes | Привычка по id | 200 |
| PATCH | /habits/:id | yes | Изменение привычки (в т.ч. архивация через isArchived) | 200 |
| DELETE | /habits/:id | yes | Удаление привычки | 204 |
| GET | /habits/:id/completions | yes | Отметки привычки (период: ?from=&to=) | 200 |
| PUT | /habits/:id/completions/:date | yes | Отметить выполненной за дату | 200 |
| DELETE | /habits/:id/completions/:date | yes | Отменить отметку за дату | 204 |
| GET | /habits/:id/stats | yes | Стрики и статистика привычки | 200 |


## Out of scope

- Загрузка аватара
- Сброс пароля
- Refresh-токен
- Вход через Google
- Выход из системы

## Progress

- [ ] Week 1: Express, TypeScript, validation
- [ ] Week 2: PostgreSQL and Prisma
- [ ] Week 3: Authorization
- [ ] Week 4: Business logic
- [ ] Week 5: Tests and CI
- [ ] Week 6: Frontend integration
- [ ] Week 7: Docker and deploy
- [ ] Week 8: Docs and polish