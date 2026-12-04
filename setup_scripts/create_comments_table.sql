CREATE DATABASE IF NOT EXISTS cs208demo;
USE cs208demo;

CREATE TABLE IF NOT EXISTS comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  author_name VARCHAR(80) NOT NULL,
  comment_text VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed 12 sample comments so pagination (> 10 comments) works immediately
INSERT INTO comments (author_name, comment_text, created_at) VALUES
  ('Maya Lin', 'The Maple Bacon Bar and a large Cold Brew make my mornings every single time.', '2026-08-18 08:15:00'),
  ('Devon Brooks', 'Stopped by on Saturday morning—the Classic Glazed is still unbeatable.', '2026-08-19 09:40:00'),
  ('Priya Patel', 'Love the cozy vibe downtown. The Lemon Poppy Seed has such a bright glaze.', '2026-08-20 11:05:00'),
  ('Carlos Mendez', 'Ordered a dozen Donut Holes for a team meeting and everyone asked where they were from.', '2026-09-21 07:50:00'),
  ('Hannah Kim', 'Vanilla Chai Latte with oat milk pairs so well with the Cinnamon Sugar Twist.', '2026-09-22 10:22:00'),
  ('Liam O’Connor', 'Family-owned since 1992 and it really shows in how welcoming the staff is.', '2026-10-23 13:10:00'),
  ('Sofia Rossi', 'Boston Cream has the richest Bavarian cream filling without feeling overly heavy.', '2026-10-24 08:45:00'),
  ('Noah Carter', 'Super convenient having DoorDash and UberEats when I cannot make it in person.', '2026-10-25 12:30:00'),
  ('Grace Thompson', 'The Blueberry Cake donut is packed with berries and crispy around the edges.', '2026-11-26 09:15:00'),
  ('Ethan Alvarez', 'Chocolate Old Fashioned is a must-try if you like a slightly denser crumb.', '2026-11-27 08:05:00'),
  ('Chloe Nguyen', 'Dulce de Leche is sweet, smooth, and easily one of my favorite treats in town.', '2026-11-28 10:50:00'),
  ('Owen Gallagher', 'PB & J sounds unusual at first, but the raspberry jam and peanut glaze combo works.', '2026-11-29 11:20:00');