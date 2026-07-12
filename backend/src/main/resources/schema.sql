CREATE DATABASE IF NOT EXISTS assetflow_db;
USE assetflow_db;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) NOT NULL UNIQUE,
  full_name VARCHAR(150),
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS roles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS departments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL UNIQUE,
  description VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS employees (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  department_id BIGINT,
  position VARCHAR(150),
  phone VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS asset_categories (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL UNIQUE,
  description VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS assets (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  asset_tag VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(150) NOT NULL,
  category_id BIGINT,
  department_id BIGINT,
  status VARCHAR(50) NOT NULL,
  purchase_date DATE,
  warranty_end DATE,
  assigned_to BIGINT
);

CREATE TABLE IF NOT EXISTS asset_allocation (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  asset_id BIGINT NOT NULL,
  employee_id BIGINT,
  allocated_from DATE,
  allocated_to DATE,
  status VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS transfer_requests (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  asset_id BIGINT NOT NULL,
  requested_by BIGINT,
  requested_to BIGINT,
  status VARCHAR(50) NOT NULL,
  request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    resource_name VARCHAR(150) NOT NULL,
    booked_by BIGINT,
    booking_date DATE,
    start_time TIME,
    end_time TIME,
    status VARCHAR(50) NOT NULL,
    CONSTRAINT fk_booking_employee
        FOREIGN KEY (booked_by)
        REFERENCES employees(id)
);

CREATE TABLE IF NOT EXISTS maintenances (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    asset_id BIGINT NOT NULL,
    issue VARCHAR(500),
    priority VARCHAR(30) NOT NULL,
    status VARCHAR(30) NOT NULL,
    CONSTRAINT fk_maintenance_asset
        FOREIGN KEY(asset_id)
        REFERENCES assets(id)
);

CREATE TABLE IF NOT EXISTS audits (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  asset_id BIGINT NOT NULL,
  audit_date DATE NOT NULL,
  auditor VARCHAR(150) NOT NULL,
  remarks VARCHAR(500),
  status VARCHAR(30) NOT NULL,
  CONSTRAINT fk_audit_asset
      FOREIGN KEY(asset_id)
      REFERENCES assets(id)
);

DROP TABLE IF EXISTS notifications;

CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    message VARCHAR(1000) NOT NULL,
    employee_id BIGINT,
    type VARCHAR(100) NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP,
    CONSTRAINT fk_notification_employee
        FOREIGN KEY (employee_id)
        REFERENCES employees(id)
);

CREATE TABLE activity_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employee_id BIGINT,
    action VARCHAR(255) NOT NULL,
    module_name VARCHAR(255) NOT NULL,
    description VARCHAR(1000),
    activity_time TIMESTAMP,
    CONSTRAINT fk_activity_employee
        FOREIGN KEY (employee_id)
        REFERENCES employees(id)
);
