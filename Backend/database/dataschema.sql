CREATE DATABASE IF NOT EXISTS wellness_clinic CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE wellness_clinic;

-- Only ONE admin signs up and logs in
CREATE TABLE IF NOT EXISTS admins (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    image VARCHAR(255),
    phone VARCHAR(20) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE otp (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mobile VARCHAR(15) NOT NULL,
    vid VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- patients (website users)
CREATE TABLE IF NOT EXISTS patients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(30) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE (email, phone)
);

-- services
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) DEFAULT 0.00,
  duration_minutes INT DEFAULT 30,
  image_url VARCHAR(512),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- appointments
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_id INT NOT NULL,
  service_id INT NOT NULL,
  consultation_mode ENUM('ONLINE', 'IN_PERSON') NOT NULL
  preferred_date DATE NOT NULL,
  preferred_time TIME NULL,
  scheduled_at DATETIME DEFAULT NULL,
  next_appointment_date DATE DEFAULT NULL,
  alt_mobile VARCHAR(30) DEFAULT NULL,
  patient_email VARCHAR(255) DEFAULT NULL,
  status ENUM('pending','confirmed','completed','cancelled') DEFAULT 'pending',
  payment_method VARCHAR(50) DEFAULT NULL,
  payment_amount DECIMAL(10,2) DEFAULT NULL;
  payment_status VARCHAR(50) DEFAULT NULL,
  payment_details JSON DEFAULT NULL,
  payment_order_id VARCHAR(100) NULL;
  notes TEXT,
  created_by_admin INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE RESTRICT,
  INDEX idx_status (status),
  INDEX idx_pref_date (preferred_date)
);

CREATE TABLE service_slots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_id INT NOT NULL,
  slot_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  max_bookings INT DEFAULT 1,
  booked_count INT DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  UNIQUE (service_id, slot_date, start_time)
);

CREATE TABLE therapists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  mobile VARCHAR(20),
  email VARCHAR(255),
  gender ENUM('male','female','other'),
  role_type VARCHAR(100), -- Psychologist, Healer, etc
  years_of_experience INT DEFAULT 0,
  consultation_mode ENUM('online','clinic','both'),
  session_duration INT DEFAULT 60,
  consultation_fee DECIMAL(10,2),
  short_bio TEXT,
  internal_notes TEXT,
  is_active TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE therapist_services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  therapist_id INT,
  service_id INT,
  FOREIGN KEY (therapist_id) REFERENCES therapists(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

CREATE TABLE therapist_languages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  therapist_id INT,
  language VARCHAR(50),
  FOREIGN KEY (therapist_id) REFERENCES therapists(id) ON DELETE CASCADE
);

CREATE TABLE therapist_availability (
  id INT AUTO_INCREMENT PRIMARY KEY,
  therapist_id INT,
  day_of_week ENUM('Mon','Tue','Wed','Thu','Fri','Sat','Sun'),
  start_time TIME,
  end_time TIME,
  FOREIGN KEY (therapist_id) REFERENCES therapists(id) ON DELETE CASCADE
);

CREATE TABLE therapist_documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  therapist_id INT,
  file_url VARCHAR(512),
  file_type ENUM('certificate','license'),
  FOREIGN KEY (therapist_id) REFERENCES therapists(id) ON DELETE CASCADE
);
