-- Users
INSERT INTO users (username, email, password_hash, role) VALUES
('admin', 'admin@assetflow.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN');

-- Roles
INSERT INTO roles (name, description) VALUES
('ADMIN', 'Administrator role'),
('MANAGER', 'Manager role'),
('EMPLOYEE', 'Employee role');

-- Departments
INSERT INTO departments (name, description) VALUES
('IT', 'Information Technology'),
('Operations', 'Operations team'),
('Finance', 'Finance team');

-- Employees
INSERT INTO employees (full_name, email, department_id, position, phone) VALUES
('Alicia Chen', 'alicia@assetflow.com', 1, 'IT Lead', '555-0101'),
('Marcus Rivera', 'marcus@assetflow.com', 2, 'Operations Manager', '555-0102'),
('Priya Kapoor', 'priya@assetflow.com', 3, 'Finance Analyst', '555-0103');

-- Asset Categories
INSERT INTO asset_categories (name, description) VALUES
('Laptop', 'Portable computing devices'),
('Monitor', 'Display equipment'),
('Printer', 'Printing devices');

-- Assets
INSERT INTO assets (
    asset_tag,
    name,
    category_id,
    department_id,
    status,
    purchase_date,
    warranty_end,
    assigned_to
) VALUES
(
    'AST-1001',
    'Dell Latitude 7420',
    1,
    1,
    'AVAILABLE',
    '2024-01-10',
    '2026-01-10',
    1
),
(
    'AST-1002',
    'Samsung 27" Monitor',
    2,
    1,
    'IN_USE',
    '2024-03-05',
    '2026-03-05',
    2
),
(
    'AST-1003',
    'HP LaserJet Pro',
    3,
    2,
    'MAINTENANCE',
    '2023-11-20',
    '2025-11-20',
    NULL
);

-- Asset Allocation
INSERT INTO asset_allocation (
    asset_id,
    employee_id,
    allocated_from,
    allocated_to,
    status
) VALUES
(
    1,
    1,
    '2024-01-15',
    NULL,
    'ACTIVE'
);

-- Resource Bookings
INSERT INTO bookings (
    resource_name,
    booked_by,
    booking_date,
    start_time,
    end_time,
    status
) VALUES
(
    'Conference Room A',
    1,
    '2026-07-15',
    '10:00:00',
    '11:30:00',
    'BOOKED'
);

-- Notifications
INSERT INTO notifications
(title, message, employee_id, type, is_read, created_at)
VALUES
('Welcome',
 'Welcome to AssetFlow ERP',
 1,
 'GENERAL',
 FALSE,
 CURRENT_TIMESTAMP);

 -- Activity Logs
INSERT INTO activity_logs(employee_id, action, module_name, description, activity_time)
VALUES
(1,'LOGIN','Authentication','User logged in',CURRENT_TIMESTAMP),
(2,'CREATE','Assets','Created Dell Laptop',CURRENT_TIMESTAMP),
(1,'UPDATE','Maintenance','Updated maintenance ticket',CURRENT_TIMESTAMP);