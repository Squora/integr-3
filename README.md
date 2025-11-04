# Отчёт по лабораторной работе №3  
**"Разработка React-клиента (TypeScript) для Game Store API v2"**

**Студент**: Скворцов Никита Романович

**Группа**: 221-371

**Дата**: 04 ноября 2025 г.  

---

## 1. Обмен проектами

- **Полученный API**: Game Store API v2 (Flask + SQLAlchemy + JWT)  
- **Автор API**: Евдокимов Артемий  

---

## 2. Изучение чужого API

### Документация
- **Формат**: Swagger/OpenAPI v3 (Flasgger)  
- **Доступ**: `/docs/` — полная интерактивная документация с примерами запросов/ответов  
- **Качество**: **4/10** (низкое)  
  - **Плюсы**: Все эндпоинты описаны, схемы JSON корректны  
  - **Минусы**:  
    - **Нет поддержки JWT в Swagger UI** → защищённые запросы падают 401  
    - **Нет кнопки "Authorize"** → нельзя ввести токен  
    - **Нет CORS** → клиент не может подключиться без фикса 

### Версии API
| Версия | Эндпоинты | Описание |
|--------|-----------|----------|
| **v1** | `/api/v1/*` | Основные: auth, user, games, orders, deposit |
| **v2** | `/api/v2/games/<id>/reviews` | Обновлённые отзывы с пагинацией |

### Ресурсы и операции (CRUD)
| Ресурс | GET (Read) | POST (Create) | PUT/PATCH (Update) | DELETE | Особенности |
|--------|------------|---------------|--------------------|--------|-------------|
| **Auth** | - | `/auth/register`, `/auth/login` | - | - | JWT-токены, rate-limit |
| **User** | `/user/profile` | `/user/deposit` (идемпотентно) | - | - | Фильтрация полей, JWT |
| **Games** | `/games` (пагинация, фильтры), `/games/<id>` | - | - | - | `?fields=`, `?genre=`, `?page=` |
| **Orders** | `/orders` (пагинация) | `/orders` (идемпотентно) | - | - | Проверка баланса, сток |
| **Reviews** | `/v2/games/<id>/reviews` (пагинация) | `/v2/games/<id>/reviews` | - | - | Только после покупки |

### Задачи, решаемые через API
- **Аутентификация**: Регистрация, логин, JWT  
- **CRUD для пользователей**: Чтение профиля, пополнение баланса (C)  
- **CRUD для игр**: Чтение списка/деталей (R)  
- **CRUD для заказов**: Чтение истории (R), создание (C)  
- **CRUD для отзывов**: Чтение списка (R), создание (C)  
- **Дополнительно**: Пагинация, фильтрация полей, rate-limiting, идемпотентность  

**Вывод**: API охватывает полный цикл: auth → просмотр → покупка → отзывы. Отсутствует Update/Delete.

---

## 3. Разработка клиента

### Стек технологий
- **Фронтенд**: React 18 + TypeScript  
- **Сборка**: Vite  
- **Роутинг**: React Router v6  
- **HTTP**: Axios (с интерсепторами для JWT и ошибок)  
- **Состояние**: Zustand (для auth)  
- **Формы**: React Hook Form  
- **Уведомления**: React Hot Toast  
- **Стили**: CSS-модули (кастомные классы)  

### Структура проекта
```
game-store-client/
├── src/
│   ├── api/          # Axios-клиент + эндпоинты
│   │   ├── client.ts
│   │   └── endpoints.ts
│   ├── components/   # UI: GameCard, Pagination, Navbar
│   ├── pages/        # Страницы: Login, Catalog, GameDetail и т.д.
│   ├── store/        # Zustand для auth
│   ├── types/        # TypeScript-интерфейсы
│   └── App.tsx       # Роутинг + ProtectedRoute
└── README.md
```

### Реализованные функции
| Функция | Реализация | Соответствие заданию |
|---------|------------|----------------------|
| **Аутентификация** | Регистрация/логин с JWT, localStorage, интерсептор Axios | Полная (JWT, logout на 401) |
| **Базовые операции (CRUD)** | GET игр/заказов/профиля, POST заказов/депозита/отзывов | R/C (Update/Delete отсутствуют в API) |
| **Обработка ошибок** | Интерсептор: 401→logout, 429→retry, toast-уведомления | Полная (валидация, rate-limit) |
| **Пагинация** | Компонент Pagination, `?page=`, `?per_page=` | Полная (с метаданными) |
| **Идемпотентность** | `Idempotency-Key` (UUID) в headers для deposit/orders | Поддержана (повтор POST без дублей) |

### Ключевые особенности клиента
- **Интерсептор Axios**: Автоматическая подстановка токена, обработка 401/429  
- **ProtectedRoute**: Защищённые роуты (profile, orders)  
- **Типизация**: Полные интерфейсы (User, GameListItem, GameDetail, Review)  
- **UI**: Кастомные CSS-классы (`.card`, `.btn-primary`, `.form-input`) для стилизации  
- **UX**: Toast-уведомления, loading-спиннеры, валидация форм  

**Пример кода (идемпотентность)**:
```ts
// endpoints.ts
deposit: (amount: number, idempotencyKey: string) =>
  api.post('/v1/user/deposit', { amount }, { headers: { 'Idempotency-Key': idempotencyKey } }),

// Profile.tsx
const idempotencyKey = crypto.randomUUID();
await userAPI.deposit(value, idempotencyKey);
```

**Вывод**: Клиент полностью покрывает API, с фокусом на безопасность (JWT) и UX (обработка ошибок).

---

## 4. Анализ API

### Удобство и понятность
| Аспект | Оценка (1-10) | Комментарий |
|--------|---------------|-------------|
| **Простота старта** | 9 | `python app.py` → Swagger работает сразу; JWT простой |
| **Документация** | 7 | Полная, но **проблема с JWT в Swagger** — запросы падают 401 без токена (не настроен `securityDefinitions`) |
| **Структура данных** | 6 | JSON последовательный, но **нет CORS** — клиент не может подключиться без настройки (ошибка `Access-Control-Allow-Origin`) |
| **Коды ошибок** | 9 | 400/401/429 с детальными сообщениями; rate-limit с `Retry-After` |
| **Примеры** | 6 | Swagger генерирует, но **отсутствуют тестовые данные** — каталог пустой |

### Проблемы, возникшие при разработке
1. **Нет CORS**: Клиент (localhost:5173) не может запросить API (localhost:5000) — добавил `@app.after_request` с `Access-Control-Allow-Origin: *`  
2. **Swagger + JWT**: Документация не поддерживает Bearer-токены — запросы `/user/profile` дают 401 без ручного ввода токена  
3. **Нет тестовых данных**: База пустая — добавил скрипт в `app.py` для 2 тестовых игр (Witcher 3, Cyberpunk)  
4. **Нет эндпоинта для создания игр**: Только чтение; **нет сидера** — вручную через DB Browser for SQLite  
5. **Нет Docker**: Развёртывание локальное; в проде нужна docker-compose для БД  
6. **Хеширование SHA-256**: Устаревшее — уязвимо к rainbow tables; лучше bcrypt  
7. **Отсутствие Update/Delete**: Нет PATCH/DELETE для отзывов/профиля  

### Предложения по улучшениям
1. **Добавить CORS**: `from flask_cors import CORS; CORS(app)`  
2. **Настроить Swagger JWT**: Добавить `securityDefinitions` в config  
3. **Seeder для данных**: Скрипт `/seed` с 10+ играми (JSON-файл)  
4. **Эндпоинт создания игр**: `POST /admin/games` с валидацией (только для роли 'admin')  
5. **Docker**: `Dockerfile` + `docker-compose.yml` для БД/Redis (rate-limit)  
6. **Безопасность**: bcrypt для паролей; шифрование GameKey  
7. **Тесты**: pytest для эндпоинтов; CI/CD с GitHub Actions  

**Пул-реквест**: Готов внести (CORS + seeder) — ссылка на мр: https://gitverse.ru/Evdik/Integration_System_labs/pulls/1

**Вывод**: API функционален и документирован, но требует доработок для production (CORS, тесты, безопасность, документация).

---

## 5. Документация клиента


# Game Store Client

React + TypeScript клиент для **Game Store API v2**. Полный CRUD с JWT, пагинацией и идемпотентностью.

## Функции

- **Аутентификация**: Регистрация, логин (JWT в localStorage)
- **Каталог**: Пагинация, фильтры (?genre, ?fields)
- **Покупки**: Создание заказов (идемпотентно), история с пагинацией
- **Баланс**: Пополнение (Idempotency-Key)
- **Отзывы**: Только после покупки, пагинация (v2)
- **Ошибки**: Обработка 401/429, toast-уведомления
- **UI**: Адаптивный, кастомные CSS-классы

## API

- **Бэкенд**: http://localhost:5000/api  
- **Swagger**: http://localhost:5000/docs  
- **Запуск бэка**: `pip install -r requirements.txt && python app.py`

## Установка и запуск

```bash
# Клонировать
git clone <repo>

# Установить
npm install

# Запустить
npm run dev  # http://localhost:5173
```

## Примеры использования

### Логин
```ts
// api/endpoints.ts
await authAPI.login('user', 'pass');  // → { access_token, user }
```

**Ответ**:
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "user": { "id": 1, "username": "user", "balance": 100.0 }
}
```

### Создание заказа (идемпотентно)
```ts
const key = crypto.randomUUID();
await ordersAPI.create([{ game_id: 1, quantity: 1 }], key);
```

**Ответ**:
```json
{
  "order_id": 1,
  "total_amount": 39.99,
  "status": "completed",
  "message": "Order completed successfully"
}
```

### Пагинация игр
```
GET /api/v1/games?page=1&per_page=12&genre=RPG&fields=title,price
```

**Ответ**:
```json
{
  "games": [{ "title": "Witcher 3", "price": 39.99 }],
  "pagination": { "total": 50, "pages": 5, "current_page": 1 }
}
```

## Структура

- `src/api/`: Axios + эндпоинты  
- `src/components/`: UI (GameCard, Pagination)  
- `src/pages/`: Роуты (Catalog, Profile)  
- `src/store/`: Zustand auth  
- `src/types/`: TypeScript типы  

## Тестирование

- **Бэк**: Запусти `app.py`, проверь Swagger  
- **Фронт**: `npm run build` → `npm run preview`  
- **E2E**: Добавь Cypress (опционально)  

## Зависимости

- React 18, TypeScript, Vite  
- Axios, React Router, Zustand, React Hook Form  
- React Hot Toast (уведомления)  

## Заключение

**Достижения**:
- Полностью рабочий клиент: auth, CRUD, пагинация, идемпотентность  
- Анализ API: Выявлены проблемы (CORS, Swagger JWT, отсутствие seeders)  
- Улучшения: Предложены фиксы + готовый PR  
