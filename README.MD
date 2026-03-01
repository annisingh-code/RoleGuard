# RoleGuard - Fullstack RBAC System

A complete full-stack User Management System demonstrating Role-Based Access Control (RBAC). This application features secure JWT authentication, dynamic routing based on user roles (Admin vs. User), and protected CRUD operations for users and generic resources.

## 🚀 Features

- **User Authentication:** Secure registration and login using JSON Web Tokens (JWT).
- **Role-Based Access Control (RBAC):** Distinct permissions for `admin` and `user` roles.
- **Protected Routes:** Middleware to verify tokens and authorize specific roles before granting access to endpoints.
- **Admin Dashboard:** Admins can view and manage all registered users.
- **User Profile:** Users can view and update their own profile information.
- **Resource Management:** Full CRUD operations on a generic "resource" entity, protected by role requirements.
- **Modern UI:** Clean, responsive frontend built with Tailwind CSS.

---

## 🛠️ Tech Stack

**Frontend:**
- React (via Vite)
- Tailwind CSS
- Axios / Fetch API
- React Router DOM

**Backend:**
- Node.js
- Express.js
- MongoDB Atlas (Mongoose)
- JSON Web Token (JWT)
- bcryptjs (Password hashing)

**Deployment:**
- Frontend: Vercel / Netlify
- Backend: Render / Railway

---

## 📁 Folder Structure

This project is structured as a monorepo containing both the frontend client and the backend server.

```text
RoleGuard/
├── client/                 # React + Vite Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page views (Login, Dashboard, etc.)
│   │   └── services/       # API call configurations
│   └── package.json
├── server/                 # Node.js + Express Backend
│   ├── config/             # Database connection
│   ├── controllers/        # Route logic
│   ├── middlewares/        # JWT and RBAC verification
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API endpoints
│   └── package.json
└── README.md
```

---

## ⚙️ Local Setup & Installation

### Prerequisites
* Node.js installed
* A MongoDB Atlas cluster and connection URI

### 1. Clone the repository
```bash
git clone <your-github-repo-url>
cd RoleGuard
```

### 2. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```
Create a `.env` file inside the `server/` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
```
Start the backend development server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal, navigate to the client folder, and install dependencies:
```bash
cd client
npm install
```
Create a `.env` file inside the `client/` directory:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the frontend development server:
```bash
npm run dev
```

---

## 📖 API Documentation

| Endpoint | Method | Access | Description |
| :--- | :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Public | Register a new user |
| `/api/auth/login` | `POST` | Public | Authenticate user & get JWT |
| `/api/users` | `GET` | **Admin** | Get a list of all users |
| `/api/users/profile` | `GET` | Private (User/Admin) | Get logged-in user's profile |
| `/api/users/profile` | `PUT` | Private (User/Admin) | Update logged-in user's profile |
| `/api/resources` | `POST` | **Admin** | Create a new resource |
| `/api/resources` | `GET` | Private (User/Admin) | View all resources |
| `/api/resources/:id` | `PUT` | **Admin** | Update a specific resource |
| `/api/resources/:id` | `DELETE` | **Admin** | Delete a specific resource |

---

## 🔗 Live Links

* **Frontend Deployment:** #
* **Backend Deployment:** #
* **GitHub Repository:** #

### 🧪 Test Credentials
*(For evaluators to easily test the live application)*
* **Admin Login:** `admin@test.com` / `password123`
* **User Login:** `user@test.com` / `password123`