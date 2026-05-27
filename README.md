# AirFlow Calculator

Полноценное веб-приложение для автоматизации расчётов систем вентиляции в строительстве.

## Основные возможности

- 🔐 **Авторизация и регистрация** - JWT токены для безопасности
- 📄 **Парсинг PDF** - автоматическое извлечение данных из архитектурных чертежей
- 🏢 **Управление проектами** - создание и редактирование проектов вентиляции
- 🧮 **Автоматические расчёты** - объём, кратности, воздухообмены
- ⚙️ **Системы вентиляции** - автоматическая группировка и расчёт систем
- 📊 **Экспорт** - Excel и PDF отчёты
- 🎨 **Современный UI** - тёмная/светлая тема, адаптивный дизайн

## Технологии

### Frontend
- React 18 + TypeScript
- TailwindCSS 4
- Lucide Icons
- Vite

### Backend
- Node.js + Express
- TypeScript
- PostgreSQL
- PDF Parse
- Excel/PDF Generation

## Быстрый старт

### 1. Установка зависимостей

```bash
# Frontend
npm install

# Backend
cd backend
npm install
```

### 2. Запуск PostgreSQL

Используя Docker:

```bash
docker-compose up -d
```

Или вручную:

```bash
docker run --name airflow-postgres \
  -e POSTGRES_DB=airflow_calculator \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  -d postgres:15-alpine
```

### 3. Инициализация базы данных

```bash
# Подождите 5 секунд после запуска PostgreSQL
sleep 5

# Выполните миграции
docker exec -i airflow-postgres psql -U postgres -d airflow_calculator < database/init.sql
```

Или если у вас установлен psql локально:

```bash
psql -h localhost -U postgres -d airflow_calculator -f database/init.sql
```

### 4. Настройка переменных окружения

```bash
# Frontend
cp .env.example .env

# Backend
cp backend/.env.example backend/.env
```

### 5. Запуск приложения

Откройте два терминала:

**Терминал 1 - Backend:**

```bash
cd backend
npm run dev
```

Backend запустится на http://localhost:3001

**Терминал 2 - Frontend:**

```bash
npm run dev
```

Frontend запустится на http://localhost:5173

## Использование

### 1. Регистрация

- Откройте http://localhost:5173
- Нажмите "Создать аккаунт"
- Заполните форму регистрации

### 2. Создание проекта

- После входа нажмите "+ Новый проект"
- Введите название проекта

### 3. Загрузка PDF

- Загрузите PDF с экспликацией помещений
- Система автоматически извлечёт:
  - Номера помещений
  - Наименования
  - Площади
  - Категории
  - Высоты этажей

### 4. Редактирование

- Просмотрите и отредактируйте данные в таблице
- Измените кратности воздухообмена
- Назначьте системы вентиляции

### 5. Системы вентиляции

- Перейдите в раздел "Системы"
- Просмотрите автоматически сформированные системы
- Подберите оборудование

### 6. Экспорт

- Экспортируйте проект в Excel или PDF
- Отчёт включает все расчёты и сводки

## API Endpoints

### Authentication
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `GET /api/auth/profile` - Профиль пользователя

### Projects
- `GET /api/projects` - Список проектов
- `POST /api/projects` - Создать проект
- `GET /api/projects/:id` - Получить проект
- `PUT /api/projects/:id` - Обновить проект
- `DELETE /api/projects/:id` - Удалить проект

### PDF Parsing
- `POST /api/parse-pdf` - Загрузить и распарсить PDF

### Rooms
- `GET /api/rooms/:projectId` - Получить помещения
- `POST /api/rooms/:projectId` - Создать помещение
- `PUT /api/rooms/:id` - Обновить помещение
- `DELETE /api/rooms/:id` - Удалить помещение

### Systems
- `GET /api/systems/:projectId` - Получить системы
- `PUT /api/systems/:id` - Обновить систему
- `DELETE /api/systems/:id` - Удалить систему

### Export
- `GET /api/export/excel/:projectId` - Экспорт в Excel
- `GET /api/export/pdf/:projectId` - Экспорт в PDF

## Автоматические расчёты

### Формулы

- **Объём** = Площадь × Высота
- **Приток** = CEIL(Объём × Кратность_притока / 10) × 10
- **Вытяжка** = CEIL(Объём × Кратность_вытяжки / 10) × 10
- **Расход системы** = Сумма всех помещений с данной системой
- **Расход с запасом** = CEIL(Расход × 1.1 / 5) × 5

### Дефолтные кратности

| Тип помещения | Приток | Вытяжка |
|--------------|--------|---------|
| Кладовая (В3) | 1 | 1 |
| Венткамера (В4) | 2 | 2 |
| Насосная (Д) | 1 | 1 |
| Электрощитовая | 1 | 1 |
| Офис (Ф4.3) | 2-4* | 2-4* |
| Велосипедная | 1.5 | 1.5 |
| Коридор | 1 | 0.5 |
| Санузел | 0 | 2 |

*В зависимости от площади

## Структура проекта

```
airflow-calculator/
├── src/                    # Frontend исходники
│   ├── app/               # React компоненты
│   ├── components/        # Переиспользуемые компоненты
│   ├── hooks/             # React хуки
│   ├── lib/               # API клиент
│   └── styles/            # Стили и темы
├── backend/               # Backend исходники
│   └── src/
│       ├── controllers/   # API контроллеры
│       ├── services/      # Бизнес-логика
│       ├── models/        # БД модели
│       ├── routes/        # API маршруты
│       └── middleware/    # Middleware
├── database/              # SQL миграции
└── docker-compose.yml     # Docker конфигурация
```

## Разработка

### Frontend

```bash
# Запуск dev сервера
npm run dev

# Сборка для production
npm run build
```

### Backend

```bash
cd backend

# Запуск с hot reload
npm run dev

# Сборка TypeScript
npm run build

# Запуск production
npm start
```

## Production Deployment

### 1. Build Frontend

```bash
npm run build
# Dist файлы в /dist
```

### 2. Build Backend

```bash
cd backend
npm run build
# Скомпилированные файлы в backend/dist
```

### 3. Environment Variables

Настройте переменные окружения для production:

- `JWT_SECRET` - случайная строка для JWT
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` - данные PostgreSQL
- `NODE_ENV=production`

### 4. Deploy

Используйте PM2, Docker, или любой другой process manager для запуска backend.

## Тестирование

### Пример использования API

```bash
# Регистрация
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Иван Иванов","email":"ivan@example.com","password":"password123"}'

# Вход
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ivan@example.com","password":"password123"}'

# Создание проекта
curl -X POST http://localhost:3001/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Жилой блок А7","address":"г. Екатеринбург","outdoor_temp":-32}'
```

## Поддержка

Для вопросов и предложений создайте Issue в репозитории.

## Лицензия

MIT
