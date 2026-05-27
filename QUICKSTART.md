# Quick Start Guide

Самый быстрый способ запустить AirFlow Calculator.

## Шаг 1: Запустить базу данных

```bash
# Запустить PostgreSQL в Docker
docker-compose up -d

# Подождать 5 секунд
sleep 5

# Инициализировать базу данных
npm run db:init
```

## Шаг 2: Установить зависимости

```bash
# Установить зависимости для frontend и backend
npm run setup
```

## Шаг 3: Запустить приложение

Откройте **два терминала**:

### Терминал 1 - Backend

```bash
cd backend
npm run dev
```

Backend будет доступен на http://localhost:3001

### Терминал 2 - Frontend

```bash
npm run dev
```

Frontend будет доступен на http://localhost:5173

## Шаг 4: Открыть в браузере

Откройте http://localhost:5173 в браузере.

## Первый запуск

1. Нажмите **"Создать аккаунт"**
2. Заполните форму:
   - ФИО: Иван Иванов
   - Email: test@airflow.ru
   - Пароль: password123
   - Компания: ООО Вентиляция
3. Нажмите **"Создать аккаунт"**

## Создание проекта

1. После входа нажмите **"+ Новый проект"**
2. Введите название: "Жилой блок А7"
3. Нажмите **"Создать"**

## Загрузка PDF

1. Нажмите **"Загрузить PDF"**
2. Выберите PDF файл с экспликацией помещений
3. Система автоматически распарсит данные

## Просмотр данных

1. Перейдите в проект
2. Просмотрите таблицу помещений
3. Перейдите в **"Системы"** для просмотра систем вентиляции
4. Нажмите **"Экспорт отчёта"** для скачивания в Excel или PDF

## Остановка

```bash
# Остановить PostgreSQL
docker-compose down
```

## Troubleshooting

### База данных не запускается

```bash
# Проверить статус Docker
docker ps

# Перезапустить базу данных
docker-compose down
docker-compose up -d
```

### Backend не запускается

```bash
# Проверить переменные окружения
cd backend
cat .env

# Переустановить зависимости
rm -rf node_modules
npm install
```

### Frontend не запускается

```bash
# Проверить переменные окружения
cat .env

# Переустановить зависимости
rm -rf node_modules
npm install
```

## Полезные команды

```bash
# Посмотреть логи PostgreSQL
docker logs airflow-postgres

# Подключиться к базе данных
docker exec -it airflow-postgres psql -U postgres -d airflow_calculator

# Посмотреть таблицы
docker exec -it airflow-postgres psql -U postgres -d airflow_calculator -c "\dt"

# Добавить тестовые данные
npm run db:seed
```

## API Documentation

API документация доступна в файле `backend/README.md`

Все эндпоинты:
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `GET /api/projects` - Список проектов
- `POST /api/parse-pdf` - Парсинг PDF
- `GET /api/systems/:projectId` - Системы вентиляции
- `GET /api/export/excel/:projectId` - Экспорт в Excel
- `GET /api/export/pdf/:projectId` - Экспорт в PDF

## Следующие шаги

1. Прочитайте полную документацию в `README.md`
2. Изучите API endpoints в `backend/README.md`
3. Настройте production deployment
