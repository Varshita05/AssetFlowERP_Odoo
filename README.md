# AssetFlowERP_Odoo

AssetFlowERP_Odoo is a base implementation of an enterprise asset management system. It provides a full-stack starter kit for ERP-style workflows, including asset registration, user management, booking, maintenance, auditing, reporting, and profile management.

## Key Features

- Modular frontend shell built with React and Vite
- Responsive dashboard layout with enterprise navigation patterns
- Tailwind CSS styling with professional ERP color palette
- JWT authentication and profile management
- Spring Boot backend with secure REST API and Spring Data JPA
- Local H2 database for development and MySQL support for production
- Swagger/OpenAPI documentation support
- Initial database schema and seed data for users and roles

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hook Form
- Recharts
- FullCalendar
- React Query

### Backend

- Spring Boot
- Spring Security (JWT)
- Spring Data JPA
- Hibernate ORM
- MySQL / H2
- Swagger / OpenAPI
- Lombok (optional support available)

## Architecture Overview

This repository is split into two primary workspaces:

- `frontend/` — UI and web client
- `backend/` — REST API and application server

### Frontend structure

- `public/` — static public assets
- `src/assets/` — image and icon assets
- `src/components/` — reusable UI components organized by feature
- `src/layouts/` — layout components for authenticated and auth pages
- `src/pages/` — route-based pages for auth, dashboard, organization, assets, allocation, booking, maintenance, audit, reports, notifications, activity logs, and profile
- `src/services/` — API client and request handling
- `src/styles/` — global styles and Tailwind entrypoint
- `src/constants/` — shared route values and constants

### Backend structure

- `src/main/java/com/assetflow/` — root package
  - `auth/` — login, registration, user entity, and JWT auth service
  - `config/` — security configuration, database initialization, and CORS setup
  - `profile/` — profile read/update and password-change service
  - `security/` — JWT utilities and filters
  - `common/` — shared response wrapper and common utilities
  - `exception/` — global exception handler
- `src/main/resources/` — application configuration and SQL scripts

## Database Model

The current starter schema supports the following modules:

- Users
- Roles
- Departments
- Employees
- Asset Categories
- Assets
- Asset Allocation
- Transfer Requests
- Bookings
- Maintenance Requests
- Audit Cycles
- Audit Records
- Notifications
- Activity Logs

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Java 17+ (Java 26 is currently used in the workspace)
- Maven 3.9+
- Optional: MySQL for production profile

### Backend setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Run the application with H2 database:

```bash
mvn spring-boot:run
```

3. To run using MySQL, enable the `mysql` profile:

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

### Frontend setup

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the Vite development server:

```bash
npm run dev
```

4. Open the browser at the URL shown in the terminal (usually `http://localhost:5173`).

## Environment Configuration

### Backend

The backend application uses `src/main/resources/application.yml` for configuration. The default configuration starts with an in-memory H2 database. MySQL settings are available under the `mysql` profile.

Example MySQL startup properties:

- `DB_USERNAME` — MySQL username (default: `root`)
- `DB_PASSWORD` — MySQL password (default: `root`)

### Frontend

The frontend reads `VITE_API_BASE_URL` from environment variables. By default it points to:

```text
http://localhost:8080/api
```

## Default Credentials

The project seeds a default admin account on first startup:

- Username: `admin`
- Password: `Admin@123`

## API Reference

### Authentication

- `POST /api/auth/login`
  - Request body: `{ username, password }`
  - Response: JWT token and user profile

- `POST /api/auth/register`
  - Request body: `{ username, password, fullName, email }`

### Profile

- `GET /api/profile`
  - Returns the current authenticated user profile

- `PUT /api/profile`
  - Update profile fields such as email
  - Request body: `{ username, email }`

- `PUT /api/profile/password`
  - Change current user password
  - Request body: `{ oldPassword, newPassword }`

### API behavior

- Requests to protected endpoints require the `Authorization: Bearer <token>` header.
- The frontend automatically attaches the token from local storage to each request.
- Swagger/OpenAPI support is enabled for backend API documentation.

## UI Sidebar and Navigation

The frontend is designed around these core sections:

- Dashboard
- Organization
  - Departments
  - Categories
  - Employees
- Assets
  - Register Asset
  - Asset Directory
- Allocation & Transfer
- Resource Booking
- Maintenance
- Audit
- Reports & Analytics
- Notifications
- Activity Logs
- Profile

## Styling and Theme

The UI uses a professional enterprise palette:

- Primary: `#2563EB`
- Secondary: `#1E293B`
- Success: `#10B981`
- Warning: `#F59E0B`
- Danger: `#EF4444`
- Background: `#F8FAFC`
- Cards: `#FFFFFF`

## Running in Production

For production, set the backend to use MySQL and build the frontend for static deployment.

### Build frontend

```bash
cd frontend
npm run build
```

### Run backend

```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

### Serving static frontend assets

If you choose to serve the built frontend from the backend, copy the production `dist/` output into the backend static resource folder or configure an external web server.

## Contributor Notes

- Add new backend modules under `src/main/java/com/assetflow/` using feature packages.
- Keep frontend pages organized by route and feature for scalability.
- Use `src/services/api.js` for shared API client logic and request interceptors.
- Use the H2 console at `/h2-console` for local development troubleshooting.

## License

This repository is provided as a starter scaffold for AssetFlow ERP development.

---

For any additional help or improvements, review the project structure, build logs, and console output in your local workspace.
