CREATE TABLE events (
  id SERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  total_seats INT NOT NULL
);
CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  event_id INT REFERENCES events(id) ON DELETE CASCADE,
  user_id VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE (event_id, user_id)
);
INSERT INTO events (name, total_seats) VALUES
('Концерт группы X', 5),
('Театр Y', 3);
