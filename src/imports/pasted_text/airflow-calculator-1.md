Создай полноценное веб-приложение "AirFlow Calculator" для автоматизации расчётов воздухообменов в строительстве.

## СТЕК ТЕХНОЛОГИЙ ДЛЯ ГЕНЕРАЦИИ:
- Фронтенд: React + TypeScript + TailwindCSS
- Бэкенд: Node.js/Express (сгенерируй API эндпоинты)
- База данных: PostgreSQL (схему и SQL-скрипты приложи)
- Парсинг: библиотека pdf-parse для извлечения данных из PDF

## ФУНКЦИОНАЛ ПРИЛОЖЕНИЯ:

### 1. АВТОРИЗАЦИЯ (2 экрана)
- Страница входа: email + пароль, кнопка "Войти", "Забыли пароль?"
- Страница регистрации: ФИО, email, пароль, подтверждение, компания
- JWT-токены для сессий

### 2. ДАШБОРД (после входа)
- Список всех проектов пользователя (карточки)
- Кнопка "+ Новый проект"
- Статистика: всего проектов, суммарный воздухообмен, активные задачи
- График: расход воздуха по месяцам (Chart.js)

### 3. ЗАГРУЗКА PDF И ПАРСИНГ (КЛЮЧЕВАЯ ФИЧА)
Экран загрузки PDF с архитектурными чертежами (входные данные: файл ЮКВ08-ПД-АР-05.25_Изм.4.pdf)

ПАРСИНГ ДОЛЖЕН ИЗВЛЕКАТЬ:
- Номера помещений (например: "1.5.8", "К8.-1.190", "П5.-1.0-1")
- Наименования помещений (например: "Кладовая", "Венткамера приточная", "Насосная АПТ")
- Площади помещений (числовые значения в м² из колонок)
- Категории помещений (В3, В4, Д, А, Б)
- Высоты этажей (из текста: "высота подвала 3,0м", "высота этажа 2,7м")
- Этажность (номера этажей: -1 этаж, 1 этаж, 2 этаж...)

АЛГОРИТМ ПАРСИНГА:
1. Отправить PDF на бэкенд
2. Бэкенд конвертирует PDF в текст (pdf-parse)
3. Регулярными выражениями найти:
   - "Номер помещения", затем значения
   - "Наименование", затем значения
   - "Площадь", затем числа с запятой
   - "Кат." и буквы (В3, В4, Д)
4. Из экспликаций извлечь строки таблиц
5. Вернуть JSON с распарсенными данными

Пример ожидаемого вывода парсинга (вкладка 1 этажа, секция 1):
[
  { "roomId": "1.5.1", "name": "Прихожая", "area": 3.4, "category": "В3", "floor": "5 этаж" },
  { "roomId": "1.5.2", "name": "Гостиная", "area": 17.4, "category": "В3", "floor": "5 этаж" },
  { "roomId": "Р7.1.1-2", "name": "Офис", "area": 107.5, "category": "Ф4.3", "floor": "1 этаж" }
]

### 4. РЕДАКТОР ПРОЕКТА (таблица с авторасчётом)
После парсинга PDF пользователь попадает в редактор, где данные уже предзаполнены.

Таблица с колонками:
| № | Наименование | Площадь | Высота | Объём (авто) | Кратность П | Кратность В | Приток (авто) | Вытяжка (авто) | Приточная с-ма | Вытяжная с-ма | Категория |

АВТОМАТИЧЕСКИЕ РАСЧЁТЫ:
- Объём = Площадь × Высота (высота по умолчанию из этажа)
- Приток = Объём × Кратность П (округление вверх до 10)
- Вытяжка = Объём × Кратность В

ДЕФОЛТНЫЕ КРАТНОСТИ (справочник):
- Кладовая (В3): приток 1, вытяжка 1
- Венткамера (В4): приток 2, вытяжка 2
- Насосная (Д): приток 1, вытяжка 1
- Электрощитовая (В4): приток 1, вытяжка 1
- Офис (Ф4.3): приток по площади (<120м2=2, >120м2=4), вытяжка то же
- Велосипедная (В4): приток 1.5, вытяжка 1.5
- Коридор: приток по балансу, вытяжка 0.5
- С/у: вытяжка 50м3/ч на унитаз

### 5. СИСТЕМЫ ВЕНТИЛЯЦИИ (автосборка)
Страница, где автоматически формируются системы:

АЛГОРИТМ ГРУППИРОВКИ:
- Найти все уникальные названия приточных систем из таблицы
- Для каждой системы: собрать все помещения с таким названием
- Суммировать воздухообмены этих помещений
- Расход с запасом = Расход × 1.1 (округление до 5)

Отображение: карточки систем с возможностью открыть список помещений

### 6. ПОДБОР ОБОРУДОВАНИЯ
Для каждой системы вентиляции:
- Выбор типа вентилятора (канальный, каркасный, крышный)
- Выбор секции нагрева (водяной, электрический, не требуется)
- Выбор шумоглушителя (со стороны улицы, со стороны помещения, оба, не требуется)
- Расчёт нагрузки на калорифер = Расход × 1.005 × (Т_притока - Т_наруж) × 1.2 / 3600
- Т_наруж = -32°C (Екатеринбург, можно редактировать)
- Т_притока = 16°C для техпомещений, 18°C для офисов

### 7. ЭКСПОРТ
- Экспорт в Excel (xlsx) — вся таблица помещений и сводка систем
- Экспорт в PDF — отчёт для печати с шапкой и подписью
- Экспорт в CSV — для импорта в Revit

### 8. ПОЛЬЗОВАТЕЛЬСКИЕ НАСТРОЙКИ
- Город → меняет температуру наружного воздуха
- Единицы измерения (м³/ч или л/с)
- Настройки округления

## СТРУКТУРА БАЗЫ ДАННЫХ (сгенерируй SQL):

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password_hash VARCHAR(255),
  company VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  name VARCHAR(200),
  address VARCHAR(300),
  outdoor_temp DECIMAL DEFAULT -32,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP
);

CREATE TABLE floors (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id),
  name VARCHAR(50), -- "Подвал", "1 этаж", "Парковка"
  floor_number INTEGER, -- -1, 1, 2
  height DECIMAL DEFAULT 2.7 -- высота этажа
);

CREATE TABLE rooms (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id),
  floor_id INTEGER REFERENCES floors(id),
  room_number VARCHAR(50),
  name VARCHAR(200),
  area DECIMAL(10,2),
  height DECIMAL(10,2),
  volume DECIMAL(10,2) GENERATED ALWAYS AS (area * height) STORED,
  category VARCHAR(10), -- В3, В4, Д, А, Б
  supply_rate DECIMAL(5,2),
  exhaust_rate DECIMAL(5,2),
  supply_airflow DECIMAL(10,0) GENERATED ALWAYS AS (CEIL(volume * supply_rate / 10) * 10) STORED,
  exhaust_airflow DECIMAL(10,0) GENERATED ALWAYS AS (CEIL(volume * exhaust_rate / 10) * 10) STORED,
  supply_system VARCHAR(50),
  exhaust_system VARCHAR(50),
  notes TEXT
);

CREATE TABLE ventilation_systems (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id),
  name VARCHAR(50), -- "П1моп", "В1моп"
  type VARCHAR(10), -- "supply" или "exhaust"
  total_flow DECIMAL(10,0),
  flow_with_reserve DECIMAL(10,0) GENERATED ALWAYS AS (CEIL(total_flow * 1.1 / 5) * 5) STORED,
  fan_type VARCHAR(20), -- канальный, каркасный, крышный
  heater_type VARCHAR(20), -- водяной, электрический, не требуется
  silencer_type VARCHAR(40), -- со стороны улицы, со стороны помещения, оба, не требуется
  pressure_loss INTEGER DEFAULT 0,
  notes TEXT
);

## API ЭНДПОИНТЫ (сгенерируй код):

POST /api/auth/register - регистрация
POST /api/auth/login - вход
GET /api/projects - список проектов
POST /api/projects - создать проект
GET /api/projects/:id - получить проект со всеми комнатами
PUT /api/projects/:id - обновить проект
DELETE /api/projects/:id - удалить проект
POST /api/parse-pdf - загрузить и распарсить PDF (multipart/form-data)
GET /api/rooms/:projectId - получить все комнаты
PUT /api/rooms/:id - обновить комнату (кратности, систему)
POST /api/rooms/:id - создать комнату
DELETE /api/rooms/:id - удалить комнату
GET /api/systems/:projectId - получить все системы с суммарными расходами
PUT /api/systems/:id - обновить систему (тип вентилятора, нагреватель)
GET /api/export/excel/:projectId - скачать Excel
GET /api/export/pdf/:projectId - скачать PDF

## СТИЛИ И ТЕМА:
- Тёмная тема (#0F172A фон, #1E293B карточки)
- Акцентный цвет: #3B82F6 (синий)
- Шрифт: Inter
- Скругления: 12px
- Иконки: Lucide Icons
- Адаптивность: мобильная версия (бургер-меню)

## ФАЙЛОВАЯ СТРУКТУРА ДЛЯ ГЕНЕРАЦИИ:

frontend/
  src/
    components/
      Layout.tsx (шапка, сайдбар)
      ProjectCard.tsx
      RoomTable.tsx (главная таблица с авторасчётом)
      SystemCard.tsx
      PDFUploader.tsx (компонент загрузки с прогрессом)
      ExportButtons.tsx
    pages/
      Login.tsx
      Register.tsx
      Dashboard.tsx
      ProjectEditor.tsx
      Systems.tsx
      EquipmentSelection.tsx
    hooks/
      useAuth.ts
      useProjects.ts
      useParsePDF.ts
    utils/
      calculations.ts (функции расчёта объёма, воздухообмена)
      excelExport.ts
      pdfExport.ts
    App.tsx
    main.tsx
    index.css

backend/
  src/
    controllers/
      authController.ts
      projectController.ts
      roomController.ts
      systemController.ts
      parseController.ts (парсинг PDF)
      exportController.ts
    services/
      pdfParserService.ts (основная логика парсинга извлечения данных из PDF)
      airCalculationService.ts
    models/
      User.ts
      Project.ts
      Room.ts
      System.ts
    routes/
      api.ts
    middleware/
      auth.ts
    server.ts
  package.json
  tsconfig.json

database/
  init.sql (полная схема БД)

## ТРЕБОВАНИЯ К ПАРСИНГУ PDF (подробно):

При загрузке PDF файла (образец - ЮКВ08-ПД-АР-05.25_Изм.4.pdf) необходимо:

1. Искать блоки "Экспликация помещений" - это таблицы с комнатами
2. В таблице колонки: "Номер помещения", "Наименование", "Площадь, м2", "Кат. пом."
3. Извлекать номера вида: "1.5.8", "К8.-1.190", "М4.-1-1", "Р7.1.1-2"
4. Названия: "Кладовая", "Прихожая", "Офис", "Венткамера приточная"
5. Площади: числа через запятую (3,6 → 3.6)
6. Категории: В3, В4, Д, Ф4.3
7. Определять этаж по заголовку ("Подвал", "1 этаж", "Секция 1")
8. Также искать "Таблица воздухообменов" - там есть кратности
9. В файле есть готовые воздухообмены в колонках I и J (Приток и Вытяжка) - их можно использовать как дефолтные

После парсинга пользователь должен увидеть заполненную таблицу и иметь возможность редактировать кратности и названия систем.

## ПРИМЕР JSON ОТВЕТА ПАРСИНГА:
{
  "success": true,
  "floors": [
    {
      "name": "Подвал",
      "floorNumber": -1,
      "height": 3.0,
      "rooms": [
        { "roomNumber": "С1", "name": "Насосная АПТ", "area": 55.7, "category": "Д", "supplySystem": "П(-1)тех1", "exhaustSystem": "В(-1)тех1", "supplyRate": 1, "exhaustRate": 1 }
      ]
    }
  ],
  "totalRoomsParsed": 320,
  "totalFloors": 6
}

Сгенерируй полностью работающий код на React + Node.js. Все API эндпоинты должны быть реализованы. Парсинг PDF должен работать на реальных файлах (используй pdf-parse). База данных PostgreSQL с миграциями. Приложение должно быть готово к деплою.