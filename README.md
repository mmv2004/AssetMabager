# Studio Booking · Онлайн-запись

_A booking flow for a recording studio, from a React form to a typed API._

**React · TypeScript · Express · Drizzle ORM · PostgreSQL**

Связь интерфейса с сервером видна в client/src/pages/book.tsx и server/routes.ts. Экран бронирования запрашивает занятые интервалы для выбранного специалиста и даты.

## Что проверить в коде

Параметры запроса проверяются в server/slot-query.ts. Тесты проверяют високосный день, некорректные даты и идентификаторы. Для проверки нужен Node.js 24.

## Интерфейс и сервер

[Форма](client/src/pages/book.tsx) передаёт дату в формате YYYY-MM-DD. [Схема базы](shared/schema.ts) описывает шесть таблиц. Локальная проверка охватывает разбор параметров, а не конкурентное бронирование.

## Маршрут по коду

`book.tsx → GET /api/booked-slots → storage` · [Открыть реализацию](server/routes.ts)

## Проверка в отдельном окружении

Node.js 24 · без доступа к рабочей базе

```bash
node --test slot-query.test.mjs
```

[Инструкция к исходному приложению](docs/SETUP.md) · [Сценарий CI](.github/workflows/checks.yml)

Исходное приложение может требовать отдельной версии зависимостей. Для реального развёртывания используйте новые ключи и собственные данные.
