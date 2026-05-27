@echo off
echo Starting AirFlow Calculator...
echo.

echo Starting PostgreSQL with Docker...
docker-compose up -d

echo Waiting for PostgreSQL to be ready...
timeout /t 5 /nobreak > nul

echo Initializing database...
docker exec -i airflow-postgres psql -U postgres -d airflow_calculator < database\init.sql

echo.
echo Setup complete!
echo.
echo Next steps:
echo 1. Open terminal 1 and run: cd backend && npm run dev
echo 2. Open terminal 2 and run: npm run dev
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3001
echo.
pause
