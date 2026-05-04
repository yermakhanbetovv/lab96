#  Cocktail App Backend

##  Описание проекта
Backend-приложение для создания рецептов коктейлей.

Пользователи могут:
- регистрироваться и входить в систему
- создавать коктейли
- просматривать опубликованные коктейли
- ставить оценки

Администратор может:
- публиковать коктейли
- удалять коктейли
- просматривать все коктейли

---

##  Установка проекта

### 1. Клонировать репозиторий
git clone <URL>
cd server

### 2. Установить зависимости
npm install

---

##  Настройка .env

Создать файл `.env` в папке server:

DATABASE_URL="postgresql://postgres:postgres@localhost:5432/coctail"
PORT=8000

---

## 🗄 Настройка базы данных

Применить миграции:
npx prisma migrate dev

Сгенерировать Prisma Client:
npx prisma generate

---

##  Заполнение базы (seed)

npx prisma db seed

---

##  Запуск сервера

npm run dev

Сервер будет доступен:
http://localhost:8000

---

##  API

### Auth

Регистрация:
POST /users/register

Логин:
POST /users/login

Получить текущего пользователя:
GET /users/me
Authorization: Bearer TOKEN

Logout:
DELETE /users/logout
Authorization: Bearer TOKEN

---

### Cocktails

Получить опубликованные:
GET /cocktails

Мои коктейли:
GET /cocktails/my
Authorization: Bearer TOKEN

Все коктейли (admin):
GET /cocktails/admin
Authorization: Bearer TOKEN

Создать коктейль:
POST /cocktails
Authorization: Bearer TOKEN

Опубликовать (admin):
PATCH /cocktails/:id/publish

Удалить (admin):
DELETE /cocktails/:id

Оценить:
POST /cocktails/:id/rate

---

##  Технологии

- Node.js
- Express
- TypeScript
- Prisma
- PostgreSQL
- Multer
- bcrypt

---

##  Роли

- user — обычный пользователь
- admin — администратор

---

## Структура проекта

src/
  controllers/
  services/
  routes/
  middleware/
  prisma/

---

## Важно

Все защищённые роуты требуют:

Authorization: Bearer TOKEN