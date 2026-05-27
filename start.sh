#!/bin/bash

echo "🚀 Starting AirFlow Calculator..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
  echo "❌ Docker is not running. Please start Docker first."
  exit 1
fi

# Start PostgreSQL
echo "📦 Starting PostgreSQL..."
docker-compose up -d

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 5

# Check if database is initialized
echo "🗄️ Checking database..."
TABLES=$(docker exec airflow-postgres psql -U postgres -d airflow_calculator -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';" 2>/dev/null | tr -d ' ')

if [ "$TABLES" = "0" ] || [ -z "$TABLES" ]; then
  echo "🔧 Initializing database..."
  docker exec -i airflow-postgres psql -U postgres -d airflow_calculator < database/init.sql
  echo "✅ Database initialized"
else
  echo "✅ Database already initialized"
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "📥 Installing frontend dependencies..."
  npm install
fi

if [ ! -d "backend/node_modules" ]; then
  echo "📥 Installing backend dependencies..."
  cd backend && npm install && cd ..
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Open terminal 1 and run: cd backend && npm run dev"
echo "2. Open terminal 2 and run: npm run dev"
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:3001"
echo ""
