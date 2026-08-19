## Complete Workflow Analysis

### 1. Project Purpose

**Interior Design Service Management System** is a full-stack web application designed to manage an interior design business. It allows customers to browse services and submit project inquiries, while admins can manage services, customers, projects, team members, and generate reports. The system streamlines the workflow from customer inquiry to project completion.

---

### 2. All Features

**Public (Customer-facing)**
- View list of interior design services (e.g., Full Home Interior, Kitchen Remodeling).
- View details of a single service.
- Submit a project inquiry with contact details, budget, and message.

**Admin (Protected)**
- Login with JWT authentication.
- Dashboard with statistics: total customers, projects, pending inquiries, completed projects, team members.
- Manage services (CRUD).
- Manage inquiries (list, update status, delete).
- Manage customers (CRUD).
- Manage projects (CRUD, assign team, update status, progress).
- Manage team members (CRUD).
- Reports: project status distribution, customer report, team performance, project stats.
- Fully responsive design.

---

### 3. User Workflow

#### Customer Flow
1. Visit the homepage (`/`).
2. Navigate to **Services** (`/services`) to see all available services.
3. Click on a service to view its details (`/services/:id`).
4. Click **Request This Service** (or go to `/inquiry?service=...`).
5. Fill out the inquiry form (name, email, phone, service, budget, message) and submit.
6. The inquiry is saved in the database with status `Pending`.
7. Admin later reviews the inquiry and may convert it into a project.

#### Admin Flow
1. Navigate to `/login` and enter credentials.
2. On successful login, JWT token is stored in `localStorage`.
3. Admin is redirected to `/admin` (Dashboard).
4. From the sidebar, admin can access:
   - **Dashboard** – view key metrics and recent inquiries.
   - **Services** – add, edit, delete services.
   - **Inquiries** – view all inquiries, change status (`Pending`, `Reviewed`, `Converted`, `Closed`), or delete.
   - **Customers** – add, edit, delete customers.
   - **Projects** – create projects (select customer, service, team, budget, status, progress), edit, delete, update status.
   - **Team** – manage team members.
   - **Reports** – view project status, customer, team performance, and project statistics reports.

---

### 4. Frontend → Backend → Database Flow

Every data operation follows this pattern:

```
React Component → Axios API call → Express Route → Controller → Mongoose Model → MongoDB
```

**Example: Creating an Inquiry**

1. **Frontend** (`src/pages/Inquiry.jsx`): Form submission calls `API.post('/inquiries', formData)`.
2. **Axios** (`src/api/axios.js`): Sends POST request to `/api/inquiries` (baseURL `/api`).
3. **Backend Route** (`backend/routes/inquiryRoutes.js`): `router.post('/', createInquiry)`.
4. **Controller** (`backend/controllers/inquiryController.js`): `createInquiry` receives `req.body`, calls `Inquiry.create(req.body)`.
5. **Mongoose Model** (`backend/models/Inquiry.js`): Defines schema and saves document.
6. **MongoDB**: Document inserted into `inquiries` collection.

All other CRUD operations follow the same pattern.

---

### 5. API / AI Integrations

- **API Integration:** The frontend uses **Axios** to communicate with the backend REST API. No external third-party APIs are integrated.
- **AI Integrations:** None. The project does not use any AI services.

---

### 6. Authentication

**Authentication Flow:**
- Admin logs in at `/login` → Frontend sends `POST /api/auth/login` with email and password.
- Backend verifies credentials using `User.matchPassword()` (bcrypt compare).
- If valid, backend generates a JWT token (`jsonwebtoken`) with user ID and returns it with user data.
- Frontend stores the token in `localStorage` and sets `user` state in `AuthContext`.
- Subsequent API requests include the token in the `Authorization` header via Axios interceptor.
- Protected routes (admin pages) check `user` from `AuthContext`; if not logged in, redirect to `/login`.

**Backend Protection:**
- `protect` middleware verifies JWT and attaches `req.user`.
- `admin` middleware ensures the user has role `admin`.
- All admin routes (except login) are protected with `protect, admin`.

**Password Hashing:**
- Passwords are hashed with `bcryptjs` before saving (pre-save hook in `User` model).
- Login compares plain password with hashed password.

---

### 7. File / Data Flow

**Data Models (MongoDB Collections)**

| Model | Collection | Key Fields |
|-------|------------|------------|
| User | users | name, email, password (hashed), role |
| Service | services | title, description, category, price, duration, features |
| Inquiry | inquiries | customerName, email, phone, service, budget, message, status |
| Customer | customers | name, email, phone, address, notes |
| TeamMember | teammembers | name, email, phone, role, bio |
| Project | projects | title, customer (ref), service (ref), budget, startDate, endDate, status, team (ref array), progress |

**Relationships:**
- `Project.customer` → references `Customer._id`
- `Project.service` → references `Service._id`
- `Project.team` → array of `TeamMember._id`

---

### 8. Important Folders/Files

**Backend (`backend/`)**
- `server.js` – Entry point, sets up Express app and routes.
- `config/db.js` – MongoDB connection via Mongoose.
- `models/` – Mongoose schemas: `User.js`, `Service.js`, `Inquiry.js`, `Customer.js`, `Project.js`, `TeamMember.js`.
- `controllers/` – Business logic for each resource (e.g., `serviceController.js`).
- `routes/` – Express routers mapping HTTP endpoints to controllers.
- `middleware/auth.js` – JWT `protect` and `admin` middleware.
- `middleware/errorHandler.js` – 404 and error handler.
- `utils/generateToken.js` – Creates JWT.
- `seed.js` – One-file seeder to populate 10 records per collection.

**Frontend (`frontend/`)**
- `src/App.jsx` – Main React app with routing.
- `src/api/axios.js` – Axios instance with baseURL `/api` and auth header interceptor.
- `src/context/AuthContext.jsx` – Manages authentication state.
- `src/hooks/useFetch.js` – Custom hook for GET requests with loading/error states.
- `src/pages/` – Public pages: `Home.jsx`, `Services.jsx`, `ServiceDetail.jsx`, `Inquiry.jsx`, `Login.jsx`.
- `src/pages/admin/` – Admin pages: `Dashboard.jsx`, `Services.jsx`, `Inquiries.jsx`, `Customers.jsx`, `Projects.jsx`, `Team.jsx`, `Reports.jsx`.
- `src/components/` – Reusable components: `Layout/` (AdminLayout, Sidebar, Navbar, Footer), `UI/` (Button, Input, Modal, Loader, StatusBadge, etc.), `Dashboard/StatCard.jsx`.
- `vite.config.js` – Vite config with proxy to backend.
- `tailwind.config.js` – Tailwind CSS customization.

---

### 9. Deployment

#### Backend Deployment
1. Ensure `.env` is configured with production MongoDB URI and a strong JWT secret.
2. Run `npm install`.
3. Start the server with `node server.js` (or use process manager like PM2).
4. Deploy to hosting service (e.g., Heroku, Render, DigitalOcean). Ensure the port is set via environment variable.
5. If frontend is hosted separately, enable CORS (already enabled with `cors()`).

#### Frontend Deployment
1. Run `npm run build` to generate static files in `dist/`.
2. Deploy the `dist` folder to static hosting (Netlify, Vercel, AWS S3, etc.).
3. Set the API base URL in `src/api/axios.js` to the deployed backend URL (or use environment variables). Currently it uses `/api` (relative), so if backend and frontend are on same domain, no change is needed.

> **Note:** For production, you may need to configure CORS on the backend to allow the frontend's domain.

---

### 10. Complete End-to-End Workflow

1. **Initial Setup**
   - Backend and frontend installed and running.
   - Admin logs in using seeded credentials (e.g., `admin1@example.com` / `password123`).

2. **Customer Interaction**
   - Customer visits site → views services → selects a service → submits inquiry form.
   - Inquiry saved in MongoDB with status `Pending`.

3. **Admin Review**
   - Admin logs in → Dashboard shows `Pending Inquiries` count.
   - Admin navigates to **Inquiries** → sees new inquiry.
   - Admin can change status to `Reviewed`, `Converted`, or `Closed`.

4. **Customer Creation (if needed)**
   - If converting inquiry to project, admin may create a new Customer record or use existing one.

5. **Project Creation**
   - Admin goes to **Projects** → clicks **+ New Project**.
   - Fills form: title, customer, service, budget, dates, status, team members, progress, description.
   - Project saved with references to Customer, Service, and TeamMember IDs.

6. **Team Assignment**
   - During project creation/edit, admin selects one or more team members from the multi-select.
   - These members are stored in the `team` array of the project.

7. **Project Tracking**
   - Admin can update project status (`Pending`, `In Progress`, `On Hold`, `Completed`, `Cancelled`) and progress percentage.
   - Dashboard reflects updated counts (e.g., completed projects).

8. **Reporting**
   - Admin navigates to **Reports**.
   - Selects a report type:
     - *Project Status*: shows count of projects per status.
     - *Customer Report*: shows each customer with total projects and total budget.
     - *Team Performance*: shows each team member with total and completed projects.
     - *Project Statistics*: shows total projects, average budget, total budget.
   - Reports are generated by backend aggregation pipelines.

9. **Service Management**
   - Admin can add, edit, or delete services from the **Services** page.
   - Changes immediately appear on the public Services page.

10. **Team Management**
    - Admin can manage team members (CRUD) from the **Team** page.
    - These members are available for assignment in projects.

---

This complete workflow covers the entire lifecycle from customer inquiry to project completion and reporting, using the actual files and code provided.