# Interior Design Service Management System

A complete full-stack web application for managing an interior design business. It allows customers to view services and submit inquiries, while admins can manage services, customers, projects, team members, and view reports through a protected dashboard.

## Features

- **Service Listing** – Add, edit, delete, and view interior design services.
- **Project Inquiry** – Customers can submit project requirements and contact details.
- **Customer Management** – Admin can view and manage customers and their projects.
- **Project Management** – Create projects and track status (Pending, In Progress, On Hold, Completed, Cancelled).
- **Team Assignment** – Assign designers/team members to projects.
- **Admin Dashboard** – Show total customers, projects, pending inquiries, completed projects, and team members.
- **Reports** – Project status, customer, team performance, and project statistics.
- **Responsive Design** – Fully responsive for desktop, tablet, and mobile.

## Tech Stack

**Frontend:** React + Vite + Tailwind CSS  
**Backend:** Node.js + Express.js  
**Database:** MongoDB + Mongoose  
**Authentication:** JWT + bcrypt  
**API:** REST API  
**Language:** JavaScript (ES Modules)

## Folder Structure

```
interior-design-system/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── hooks/
    │   ├── pages/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file by copying `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your MongoDB URI and JWT secret.

4. Run the development server:
   ```bash
   npm run dev
   ```
   The API will run at `http://localhost:5000`.

### Frontend Setup

1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
   The frontend will run at `http://localhost:3000`.

4. Open your browser and go to `http://localhost:3000`.

> **Note:** The frontend is configured to proxy API requests to `http://localhost:5000` via `vite.config.js`.

## Environment Variables

Create a `.env` file in the `backend` folder with the following:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/interior-design
JWT_SECRET=your_jwt_secret_here
```

## Database Seeding

A single seeder file (`backend/seed.js`) is included. It populates all collections with 10 records each (users, services, inquiries, customers, team members, projects).

To run the seeder:

```bash
cd backend
node seed.js
```

**Warning:** This will delete all existing data in the database.

### Default Admin Credentials

After seeding, you can log in with any of the following admin accounts:

- Email: `admin1@example.com`  
  Password: `password123`

- Email: `admin2@example.com`  
  Password: `password123`

... up to `admin10@example.com` with the same password.

## API Endpoints

### Auth
- `POST /api/auth/login` – Admin login
- `GET /api/auth/me` – Get current admin (protected)

### Services
- `GET /api/services` – List all services
- `GET /api/services/:id` – Get single service
- `POST /api/services` – Create service (admin)
- `PUT /api/services/:id` – Update service (admin)
- `DELETE /api/services/:id` – Delete service (admin)

### Inquiries
- `POST /api/inquiries` – Submit inquiry (public)
- `GET /api/inquiries` – List all inquiries (admin)
- `PUT /api/inquiries/:id` – Update inquiry status (admin)
- `DELETE /api/inquiries/:id` – Delete inquiry (admin)

### Customers
- `GET /api/customers` – List customers (admin)
- `POST /api/customers` – Create customer (admin)
- `PUT /api/customers/:id` – Update customer (admin)
- `DELETE /api/customers/:id` – Delete customer (admin)

### Projects
- `GET /api/projects` – List projects (admin)
- `GET /api/projects/:id` – Get project (admin)
- `POST /api/projects` – Create project (admin)
- `PUT /api/projects/:id` – Update project (admin)
- `PUT /api/projects/:id/status` – Update project status (admin)
- `DELETE /api/projects/:id` – Delete project (admin)

### Team
- `GET /api/team` – List team members (admin)
- `POST /api/team` – Create team member (admin)
- `PUT /api/team/:id` – Update team member (admin)
- `DELETE /api/team/:id` – Delete team member (admin)

### Dashboard
- `GET /api/dashboard` – Get dashboard statistics (admin)

### Reports
- `GET /api/reports/project-status` – Project status counts
- `GET /api/reports/customers` – Customer report
- `GET /api/reports/team-performance` – Team performance report
- `GET /api/reports/project-stats` – Project statistics

## User Flow

```
Customer → View Services → Submit Inquiry → Admin Reviews → Create Project → Assign Team → Update Project Status → Complete Project
```

## Admin Flow

```
Admin Login → Dashboard → Manage Services → Manage Inquiries → Manage Customers → Manage Projects → Assign Team → Update Status → View Reports
```

## License

MIT