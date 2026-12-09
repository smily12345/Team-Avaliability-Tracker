CREATE DATABASE IF NOT EXISTS team_availability CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE team_availability;

CREATE TABLE IF NOT EXISTS members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  available BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO members (name, role, available) VALUES
('Alex Morgan','Product Designer',TRUE),('Jamie Chen','Frontend Engineer',TRUE),
('Sam Rivera','Backend Engineer',FALSE),('Taylor Brooks','Project Manager',TRUE),
('Jordan Patel','Data Analyst',FALSE),('Casey Nguyen','UX Researcher',TRUE),
('Riley Thompson','QA Engineer',FALSE),('Avery Kim','DevOps Engineer',TRUE)
ON DUPLICATE KEY UPDATE name=VALUES(name);
