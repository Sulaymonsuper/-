-- Seed data for testing AirFlow Calculator

-- Insert test user (password: password123)
INSERT INTO users (name, email, password_hash, company) VALUES
('Иван Иванов', 'test@airflow.ru', '$2a$10$YourHashedPasswordHere', 'ООО Вентиляция');

-- Get user ID
DO $$
DECLARE
  test_user_id INTEGER;
  test_project_id INTEGER;
  basement_floor_id INTEGER;
  floor1_id INTEGER;
BEGIN
  -- Get test user
  SELECT id INTO test_user_id FROM users WHERE email = 'test@airflow.ru';

  -- Insert test project
  INSERT INTO projects (user_id, name, address, outdoor_temp)
  VALUES (test_user_id, 'Тестовый проект', 'г. Екатеринбург, ул. Ленина 1', -32)
  RETURNING id INTO test_project_id;

  -- Insert floors
  INSERT INTO floors (project_id, name, floor_number, height)
  VALUES
    (test_project_id, 'Подвал', -1, 3.0),
    (test_project_id, '1 этаж', 1, 2.7)
  RETURNING id INTO floor1_id;

  SELECT id INTO basement_floor_id FROM floors WHERE project_id = test_project_id AND floor_number = -1;

  -- Insert rooms for basement
  INSERT INTO rooms (project_id, floor_id, room_number, name, area, height, category, supply_rate, exhaust_rate, supply_system, exhaust_system)
  VALUES
    (test_project_id, basement_floor_id, 'С1', 'Насосная АПТ', 55.7, 3.0, 'Д', 1, 1, 'П(-1)тех1', 'В(-1)тех1'),
    (test_project_id, basement_floor_id, 'К1', 'Венткамера', 28.3, 3.0, 'В4', 2, 2, 'П(-1)тех1', 'В(-1)тех1');

  -- Insert rooms for 1st floor
  INSERT INTO rooms (project_id, floor_id, room_number, name, area, height, category, supply_rate, exhaust_rate, supply_system, exhaust_system)
  VALUES
    (test_project_id, floor1_id, '1.01', 'Вестибюль', 45.2, 2.7, 'В3', 2, 1.5, 'П1моп', 'В1моп'),
    (test_project_id, floor1_id, '1.02', 'Коридор МОП', 28.5, 2.7, 'В3', 1, 0.5, 'П1моп', 'В1моп'),
    (test_project_id, floor1_id, '1.03', 'Санузел', 8.2, 2.7, 'В3', 0, 2, '-', 'В1моп');

  RAISE NOTICE 'Seed data inserted successfully!';
END $$;
