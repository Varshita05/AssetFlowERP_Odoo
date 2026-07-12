INSERT INTO users (username, email, password_hash, role) VALUES
('admin', 'admin@assetflow.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN');

INSERT INTO roles (name, description) VALUES
('ADMIN', 'Administrator role'),
('MANAGER', 'Manager role'),
('EMPLOYEE', 'Employee role');

INSERT INTO departments (name, description) VALUES
('IT', 'Information Technology'),
('Operations', 'Operations team'),
('Finance', 'Finance team');

INSERT INTO employees (full_name, email, department_id, position, phone) VALUES
('Alicia Chen', 'alicia@assetflow.com', 1, 'IT Lead', '555-0101');

INSERT INTO asset_categories (name, description) VALUES
('Laptop', 'Portable computing devices'),
('Monitor', 'Display equipment'),
('Printer', 'Printing devices');

INSERT INTO assets (asset_tag, name, category_id, department_id, status, purchase_date, warranty_end, assigned_to) VALUES
('AST-1001', 'Dell Latitude 7420', 1, 1, 'ACTIVE', '2024-01-10', '2026-01-10', 1);

INSERT INTO notifications (title, message) VALUES
('Welcome', 'AssetFlow ERP is ready for use.');
