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




🏆 Финальный стек проекта
Frontend

Next.js 14 (App Router) – основной фреймворк

TypeScript – сквозная типизация

TanStack Query – работа с серверными данными и кэш

Zustand – глобальное состояние (auth)

Axios – HTTP клиент

Почему: современный подход, полный контроль над SPA + SSR, типизация на фронте.

Backend

Next.js API Routes / App Router Server Actions – backend встроенный в Next.js

Drizzle ORM – ORM для PostgreSQL, полностью типизированная

PostgreSQL – база данных

JWT + bcrypt – авторизация и хранение паролей

Почему:

Полностью сквозной TypeScript → фронт + бэк в одном языке

Drizzle ORM интегрируется с Next.js без проблем

Легко масштабировать и добавлять middleware

База данных

PostgreSQL

Таблицы:

users

id (UUID, PK)

email (VARCHAR, unique)

password_hash (VARCHAR)

role ("admin" | "user")

created_at (TIMESTAMP)

products

id (UUID, PK)

image_url (TEXT)

name (VARCHAR)

description (TEXT)

price (NUMERIC/Decimal)

stock (INTEGER)

origin (VARCHAR)

is_deleted (BOOLEAN, default false)

created_at, updated_at (TIMESTAMP)

🔐 Backend API контракт

Auth

POST /api/auth/register

POST /api/auth/login

GET /api/auth/me

POST /api/auth/logout

Products (публичные)

GET /api/products?page=1&limit=20

GET /api/products/{id}

Admin (только admin)

POST /api/admin/products/add

DELETE /api/admin/products/{id}

🌐 Frontend маршруты (Next.js App Router)
URL	Страница	Доступ
/shop	список продуктов	все пользователи
/shop/[id]	страница продукта	все пользователи
/login	логин	неавторизованные
/register	регистрация	неавторизованные
/admin/product/add	добавить продукт	только admin
/admin/product/delete	удалить продукт	только admin
🏁 Порядок старта проекта

Backend

Настроить PostgreSQL

Создать Drizzle ORM схемы для users и products

Сделать API routes: auth + products + admin

Проверить API через Postman или fetch

Frontend

Настроить Next.js App Router + TypeScript

Подключить TanStack Query + Zustand

Сделать страницы /shop, /shop/[id], /login, /register, /admin/...

Подключить API через axios и TanStack Query

Тестирование полного цикла

Register → Login → Add product → Delete product → Shop page

✅ Итоговое решение:

Проект полностью на Next.js + TypeScript, с backend через API Routes + Drizzle ORM для PostgreSQL, с авторизацией через JWT и bcrypt, frontend с TanStack Query и Zustand.




my-shop-project/
├── package.json
├── tsconfig.json
├── next.config.js
├── db/
│    ├── client.ts          # Подключение к PostgreSQL через Drizzle ORM
│    └── schema.ts          # Drizzle ORM схемы: User и Product
├── lib/
│    ├── auth.ts            # bcrypt + JWT функции
│    ├── middleware.ts      # проверка auth/admin
│    ├── api.ts             # axios wrapper для запросов
│    └── store.ts           # Zustand store для глобального auth state
├── providers/
│    └── ReactQueryProvider.tsx  # TanStack Query Provider
├── app/
│    ├── layout.tsx         # глобальный layout (header/footer)
│    ├── page.tsx           # главная страница
│    ├── shop/
│    │    ├── page.tsx      # список продуктов
│    │    └── [id]/page.tsx # страница продукта
│    ├── login/page.tsx
│    ├── register/page.tsx
│    └── admin/product/
│         ├── add/page.tsx
│         └── delete/page.tsx
│
├── app/api/
│    ├── auth/
│    │     ├── register/route.ts
│    │     ├── login/route.ts
│    │     ├── me/route.ts
│    │     └── logout/route.ts
│    ├── products/
│    │     ├── route.ts         # GET /products
│    │     └── [id]/route.ts    # GET /products/{id}
│    └── admin/
│          └── products/
│                ├── add/route.ts       # POST /admin/products/add
│                └── [id]/route.ts      # DELETE /admin/products/{id}




📁 Корень проекта

package.json – хранит зависимости проекта, скрипты (dev, build, start) и метаданные.

tsconfig.json – конфигурация TypeScript (типизация, пути, strict режимы).

next.config.js – настройки Next.js (например, поддержка env, rewrites, image domains).

📁 db/ – работа с базой данных

client.ts

Создаёт подключение к PostgreSQL через Drizzle ORM.

Экспортирует объект db, который используется во всех API routes для запросов.

Пример: const products = await db.select().from(productsTable)

schema.ts

Здесь описаны Drizzle ORM схемы таблиц User и Product.

Определяет типы полей: UUID, Decimal, Boolean, Timestamp.

Эти схемы нужны Drizzle для правильного SQL и типизации.

📁 lib/ – вспомогательные функции

auth.ts

Хранит функции для:

Хэширования пароля (bcrypt)

Генерации JWT

Верификации JWT

Используется в API routes для регистрации и логина.

middleware.ts

Проверка токена JWT и роли пользователя (admin).

Защищает маршруты /admin/... → редиректит если не admin.

api.ts

Axios wrapper для фронтенда.

Позволяет делать запросы к backend, автоматически добавляя токен, базовый URL и обработку ошибок.

store.ts

Zustand store для глобального состояния.

Хранит текущего пользователя, токен, статус авторизации.

Используется на frontend, чтобы не дергать API каждый раз для /auth/me.

📁 providers/

ReactQueryProvider.tsx

Оборачивает приложение в TanStack Query Provider.

Управляет кэшированием данных, автоматическим refetch, и state для API запросов.

📁 app/ – frontend страницы и layout

layout.tsx

Глобальный layout для всех страниц.

Может содержать header, footer, общую стилизацию и обертку для TanStack Query Provider.

page.tsx

Главная страница / (может быть лендинг или редирект на /shop).

shop/page.tsx

Страница /shop, показывает список продуктов.

Подключается к API /api/products?page=1&limit=20.

shop/[id]/page.tsx

Страница /shop/{id}, показывает детальную информацию о продукте.

Подключается к API /api/products/{id}.

login/page.tsx

Страница /login.

Форма логина → POST /api/auth/login.

После успешного входа обновляет Zustand store и делает редирект.

register/page.tsx

Страница /register.

Форма регистрации → POST /api/auth/register.

Позволяет создать нового пользователя (или admin, если планируем).

admin/product/add/page.tsx

Страница /admin/product/add.

Форма добавления продукта → POST /api/admin/products/add.

Поля: image_url, name, description, price, stock, origin.

admin/product/delete/page.tsx

Страница /admin/product/delete.

Список продуктов с кнопкой DELETE.

Вызывает API /api/admin/products/{id} → soft delete через is_deleted = true.

📁 app/api/ – backend API routes
auth/

register/route.ts → POST /api/auth/register

Создаёт нового пользователя, хэширует пароль.

login/route.ts → POST /api/auth/login

Проверяет email + пароль, возвращает JWT.

me/route.ts → GET /api/auth/me

Возвращает текущего пользователя по токену.

logout/route.ts → POST /api/auth/logout

Удаляет токен или делает frontend “выход”.

products/

route.ts → GET /api/products?page=1&limit=20

Возвращает список всех продуктов (только name и image_url)

[id]/route.ts → GET /api/products/{id}

Возвращает все поля продукта: name, image_url, description, price, stock, origin.

admin/products/

add/route.ts → POST /api/admin/products/add

Добавляет новый продукт в БД, проверяет admin через middleware.

[id]/route.ts → DELETE /api/admin/products/{id}

Soft delete продукта (ставит is_deleted = true), проверка admin через middleware.

💡 Итог:

Frontend → страницы, UI, формы, TanStack Query + Zustand

Backend → API routes внутри Next.js (app/api/...)

db/ → Drizzle ORM схемы и подключение

lib/ → auth, middleware, api wrapper, Zustand store

providers/ → обертка для TanStack Query