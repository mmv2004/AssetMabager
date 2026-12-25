# Studio Booking

**React · TypeScript · Express · Drizzle ORM · PostgreSQL**

Онлайн-запись в студию звукозаписи. Клиент выбирает специалиста и дату, а форма показывает занятые интервалы.

## От формы до запроса в базу

1. [Форма на React](client/src/pages/book.tsx) отправляет идентификатор специалиста и дату в формате `YYYY-MM-DD`.
2. В [маршруте Express](server/routes.ts) обработчик `GET /api/booked-slots` передаёт параметры [валидатору](server/slot-query.ts).
3. После проверки сервер запрашивает занятые интервалы. [Схема Drizzle](shared/schema.ts) описывает данные приложения.

Тесты разбирают високосные даты, несуществующие дни и некорректные идентификаторы. Они запускаются без PostgreSQL. Одновременное бронирование одного времени в этот набор проверок не входит.

## Как запустить тесты

Node.js 24 · без доступа к рабочей базе

```bash
node --test slot-query.test.mjs
```

[Тестовые сценарии](slot-query.test.mjs) · [Настройка приложения](docs/SETUP.md) · [GitHub Actions](.github/workflows/checks.yml)
