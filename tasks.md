Создать сайт где есть страница /shop и ее /admin
/shop лист продуктов который admin добавил с /admin/product/add
на каждом продукте возможно кликнуть и зайти в /shop/;id{} где видно еще много информации товара 
у каждого продукта есть 6 полей и на /shop только видно картина продукта и имя продукта , а /shop{id} видно
    1 картина продукта 
    2 имя
    3 описание
    4 цена
    5 остаток
    6 откуда продукт 

в /admin если user не логгирован admin не сможет не на каком route зайти во /admin и всегда редеректировать в /login
admin сможет регестировать на /register
поля для админ аккаунта email password email может быть только email типа и пароль должен быть инкрептирован

/admin/product/add и /admin/product/delete должны добавить или удалить продукты в /add должно быть все 6 полей чтобы добавить и 
/delete будет лист продуктов у которых есть delete{кнопка}




🏗 1️⃣ Архитектура проекта — окончательная
Стек технологий

Frontend

React 18+

React Router v6

Axios

Context API для auth state

Backend

FastAPI

SQLAlchemy + Alembic

PostgreSQL

JWT (httpOnly cookie)

Инфраструктура

Docker + Docker Compose

Migrations через Alembic

🗄 2️⃣ База данных
Таблица users
Поле	Тип	Ограничение
id	UUID	PRIMARY KEY
email	VARCHAR	UNIQUE, NOT NULL
hashed_password	VARCHAR	NOT NULL
role	ENUM	'user', 'admin', DEFAULT 'user'
created_at	TIMESTAMP	DEFAULT now()

✅ Обеспечивает роли и уникальность email.

Таблица products
Поле	Тип	Ограничение
id	UUID	PRIMARY KEY
name	VARCHAR(255)	NOT NULL
description	TEXT	NOT NULL
price	NUMERIC(10,2)	NOT NULL
stock	INTEGER	NOT NULL
origin	VARCHAR(255)	NOT NULL
image_url	TEXT	NOT NULL
is_deleted	BOOLEAN	DEFAULT FALSE
created_at	TIMESTAMP	DEFAULT now()
updated_at	TIMESTAMP	DEFAULT now()

✅ Soft delete реализован через is_deleted.

🧩 3️⃣ Backend структура (production-ready)
backend/
 ├── app/
 │   ├── main.py
 │   ├── core/
 │   │    ├── config.py
 │   │    ├── security.py          # bcrypt, JWT
 │   │    └── dependencies.py      # get_current_user/admin
 │   ├── db/
 │   │    ├── session.py
 │   │    └── base.py
 │   ├── models/
 │   │    ├── user.py
 │   │    └── product.py
 │   ├── schemas/
 │   │    ├── user.py
 │   │    └── product.py
 │   ├── crud/
 │   │    ├── user.py
 │   │    └── product.py
 │   ├── routers/
 │   │    ├── auth.py
 │   │    ├── products.py
 │   │    └── admin.py
 │   └── migrations/
 ├── Dockerfile
 └── docker-compose.yml
🔐 4️⃣ Backend API контракт
Auth
POST /auth/register   # регистрация admin/user
POST /auth/login      # возвращает JWT httpOnly
POST /auth/logout
GET  /auth/me         # текущий пользователь
Products (публичные)
GET /products?page=1&limit=20
GET /products/{id}
Admin (защищённые)
POST   /admin/products
PUT    /admin/products/{id}
DELETE /admin/products/{id}  # soft delete
🎨 5️⃣ Frontend структура
frontend/
 ├── src/
 │   ├── main.jsx
 │   ├── app/
 │   │    └── router.jsx
 │   ├── pages/
 │   │    ├── Shop.jsx
 │   │    ├── ProductPage.jsx
 │   │    ├── Login.jsx
 │   │    ├── Register.jsx
 │   │    ├── AdminAdd.jsx
 │   │    └── AdminDelete.jsx
 │   ├── features/
 │   │    ├── auth/
 │   │    │    ├── AuthContext.jsx
 │   │    │    └── api.js
 │   │    └── products/
 │   │         └── api.js
 │   └── shared/
 │        ├── components/
 │        └── ui/
🚀 6️⃣ Frontend маршруты
Путь	Компонент	Доступ
/shop	Shop.jsx	все пользователи
/shop/:id	ProductPage.jsx	все пользователи
/login	Login.jsx	не авторизованные
/register	Register.jsx	не авторизованные
/admin/product/add	AdminAdd.jsx	admin only
/admin/product/delete	AdminDelete.jsx	admin only

ProtectedRoute для админов

Проверка auth через backend → frontend только redirect UX

🏁 7️⃣ Шаги реализации
Этап 1 — Backend

Создать FastAPI проект

Подключить PostgreSQL через SQLAlchemy

Создать модели User и Product

Настроить Alembic и миграции

Реализовать bcrypt + JWT (security.py)

Сделать CRUD для Products

Сделать auth (register/login/me/logout)

Настроить dependencies для admin check

Протестировать Swagger

Этап 2 — Frontend

Создать React проект

Настроить роутинг через React Router

Сделать AuthContext (login/logout/me)

Сделать страницы /shop и /shop/:id (fetch GET /products)

Сделать /login и /register (POST /auth/login/register)

Сделать /admin/product/add (POST /admin/products)

Сделать /admin/product/delete (GET + DELETE /admin/products/{id})

Добавить ProtectedRoute для admin pages

Этап 3 — Docker + запуск

Написать Dockerfile для backend и frontend

Написать docker-compose.yml (backend + db + frontend)

Запустить, проверить миграции

Проверить работу всего цикла: register → login → add/delete product → shop page

💎 8️⃣ Ключевые правила

JWT хранить только в httpOnly cookie

Пароли хранить через bcrypt

Admin check всегда на backend

Цена = Decimal (NUMERIC), stock = integer

Soft delete → is_deleted = true

Пагинация для GET /products




