
-- Create the workshop database if it does not already exist.
CREATE DATABASE IF NOT EXISTS student_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Select this database so the table below is created in the right place.
USE student_management;

-- Store one record for each student. The college register number and email
-- must be unique, while phone, gender, and address can be left blank.
CREATE TABLE IF NOT EXISTS students (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id VARCHAR(30) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  phone VARCHAR(25) NULL,
  gender VARCHAR(30) NULL,
  department VARCHAR(100) NOT NULL,
  `year` TINYINT UNSIGNED NOT NULL,
  address TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT uq_students_student_id UNIQUE (student_id),
  CONSTRAINT uq_students_email UNIQUE (email)
) ENGINE=InnoDB
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Add fictional records for trying out the student directory.
INSERT INTO students
  (student_id, full_name, email, phone, gender, department, `year`, address)
VALUES
  ('CS2026001', 'Aarav Mehta', 'aarav.mehta@example.edu', '+91 98765 43210', 'male', 'computer-science', 1, '12 Lake View Road, Chennai'),
  ('BA2025008', 'Diya Nair', 'diya.nair@example.edu', '+91 98765 12340', 'female', 'business-administration', 2, '8 Palm Grove, Kochi'),
  ('EE2026004', 'Kabir Rao', 'kabir.rao@example.edu', '+91 98980 23456', 'male', 'electrical-engineering', 1, '44 Green Park, Bengaluru'),
  ('ME2024012', 'Ananya Iyer', 'ananya.iyer@example.edu', '+91 98450 67891', 'female', 'mechanical-engineering', 3, '21 Sunrise Avenue, Coimbatore'),
  ('AH2025017', 'Rohan Das', 'rohan.das@example.edu', '+91 98123 45678', 'prefer-not-to-say', 'arts-humanities', 2, '5 Hill Street, Kolkata');
