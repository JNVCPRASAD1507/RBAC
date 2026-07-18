# RBAC Project Management System

A full-stack **Project Management System** built with **Role-Based Access Control (RBAC)**.

The application allows users to create and manage projects, assign members, manage tasks, and control access based on user roles.

---

# 🚀 Tech Stack

## Frontend

- React.js (Vite)
- React Router DOM
- Axios
- CSS
- JWT Authentication


## Backend

- FastAPI
- Python
- SQLAlchemy ORM
- Alembic Migration
- JWT Authentication
- Passlib + bcrypt


## Database Layer

- SQLAlchemy ORM
- Database models and relationships managed using SQLAlchemy

---

# 📂 Project Structure

```
RBAC/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── database.py
│   │   ├── oauth2.py
│   │   └── main.py
│   │
│   ├── alembic/
│   ├── requirements.txt
│   └── .env
│
├── .gitignore
└── README.md
```

---

# ✨ Features

## Authentication

- User Registration
- User Login
- JWT Token Authentication
- Protected Routes
- Password Hashing


---

# Role Based Access Control

User roles:

- Admin
- Project Owner
- Member


Permissions:

| Feature | Admin | Owner | Member |
|---|---|---|---|
| Create Project | ✅ | ✅ | ❌ |
| Update Project | ✅ | ✅ | ❌ |
| Delete Project | ✅ | ✅ | ❌ |
| Add Members | ✅ | ✅ | ❌ |
| View Projects | ✅ | ✅ | ✅ |
| Manage Tasks | ✅ | ✅ | Limited |

---

# Project Management

Users can:

- Create projects
- View projects
- Update projects
- Delete projects
- Assign project members
- Manage member roles

---

# Task Management

Features:

- Create tasks
- Assign tasks
- Update task status
- Delete tasks
- Track project progress

---

# Backend Setup

## 1. Navigate to backend folder

```bash
cd backend
```

---

## 2. Create Virtual Environment

```bash
python -m venv venv
```

Activate environment:

### Windows

```bash
venv\Scripts\activate
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 4. Configure Environment Variables

Create:

```
.env
```

Example:

```env
DATABASE_URL=your_database_connection_string

SECRET_KEY=your_secret_key

ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=30
```

---

## 5. Run Database Migration

Create tables:

```bash
alembic upgrade head
```

---

## 6. Start FastAPI Server

```bash
uvicorn app.main:app --reload
```

Backend runs:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

## 1. Navigate to frontend folder

```bash
cd frontend
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Configure API URL

Create:

```
.env
```

Example:

```env
VITE_API_URL=http://localhost:8000
```

---

## 4. Start React Application

```bash
npm run dev
```

Frontend runs:

```
http://localhost:5173
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register User |
| POST | /auth/login | Login User |

---

## Projects

| Method | Endpoint | Description |
|---|---|---|
| GET | /projects | Get Projects |
| POST | /projects | Create Project |
| PUT | /projects/{id} | Update Project |
| DELETE | /projects/{id} | Delete Project |

---

## Project Members

| Method | Endpoint | Description |
|---|---|---|
| POST | /project-members | Add Member |
| GET | /project-members/{project_id} | Get Members |
| PUT | /project-members/{id} | Update Member Role |
| DELETE | /project-members/{id} | Remove Member |

---

## Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks | Get Tasks |
| POST | /tasks | Create Task |
| PUT | /tasks/{id} | Update Task |
| DELETE | /tasks/{id} | Delete Task |

---

# Security

Implemented security features:

- JWT Authentication
- Password Hashing
- Protected API Routes
- Role-Based Authorization
- User Permission Validation

---

# Development Commands

## Backend

Start server:

```bash
uvicorn app.main:app --reload
```

Create migration:

```bash
alembic revision --autogenerate -m "migration message"
```

Apply migration:

```bash
alembic upgrade head
```

---

## Frontend

Run development server:

```bash
npm run dev
```

Production build:

```bash
npm run build
```

---

# Future Improvements

- Refresh Token Authentication
- Email Notifications
- File Upload Support
- Real-time Updates using WebSockets
- Docker Deployment

---

# Author
JNVC Prasad Kolli
Developed as a Full Stack RBAC Project.

Technology Stack:

**React + FastAPI + SQLAlchemy + JWT**