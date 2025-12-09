# Webisdom

 a small full-stack CRUD and analytics demo application that helps manage users, display simple insights (like city-wise distribution), and send email notifications to all users. The project is divided into two parts: a backend built with Express + MySQL, and a frontend built using React + Vite + MUI.


**Tech stack**
- **Backend:** Node.js, Express, MySQL (mysql2), Nodemailer
- **Frontend:** React, Vite, Material UI, Recharts / Chart.js

**Ports**
- Backend: `5000` (hard-coded in `backend/server.js`) — changeable via code or environment variable.
- Frontend (Vite): `5173` (default) — launched with `npm run dev` from `frontend`.

**High-level features**
- CRUD operations for users (create, read, update, delete).
- City-wise analytics displayed as bar & line charts.
- Send email notifications to all users via a single form.

**Security note**
The repository currently contains a plain-text DB password in `backend/config/db.js`.
---

**Quick Start — Local Development**

Prerequisites
- Node.js 
- MySQL server

1) Backend

```powershell
cd backend
npm install
node server.js
```

2) Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the frontend dev URL ( `http://localhost:5173`). The frontend talks to the backend API at `http://localhost:5000/api` by  (`frontend/src/services/api.jsx`).

Environment variables (.env)
Create a `.env` file in `backend` to store secrets. Example:

## EMAIL_USER=your.email@gmail.com                              ---use your own email---
## EMAIL_PASS=your_email_app_password_or_app_specific_pass      ---use apppassword for security---

```

Make sure to enable less-secure app access or use an app password for Gmail if using Gmail as the SMTP provider. Better: use a transactional email provider and store credentials in the `.env`.

Database

- Database name expected by the app: `crud_app` (see `backend/config/db.js`).
- Minimal SQL to create the `users` table used by the app:

```sql
CREATE DATABASE IF NOT EXISTS crud_app;
USE crud_app;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100)
);
```

API Reference (backend)

- Base URL: `http://localhost:5000/api`

- Users
    - `GET /api/users` — List all users
    - `GET /api/users/:id` — Get user by id
    - `POST /api/users` — Create a new user (JSON body)
    - `PUT /api/users/:id` — Update user by id (JSON body)
    - `DELETE /api/users/:id` — Delete user by id
    - `POST /api/users/notifications` — Send notification (subject + message) to all users (this route delegates to the notification controller)

- Notifications
    - `POST /api/notifications` — Send notification (subject + message) to all users

- Analytics
    - `GET /api/analytics` — Currently mapped to the same user endpoints (returns users) and the frontend aggregates city-wise counts.

Frontend notes

- API client: `frontend/src/services/api.jsx` uses base URL `http://localhost:5000/api`.
- UI components of interest:
    - `frontend/src/components/UserList.jsx` — lists users and provides edit/delete
    - `frontend/src/components/UserForm.jsx` — (create/edit user form)
    - `frontend/src/components/NotificationForm.jsx` — send notifications
    - `frontend/src/components/Analytics.jsx` — charts for city-wise distribution

*** Project structure ***

```bash
Images/
database.sql
Readme.md
Structure.ini
backend/
├── controllers/
│   ├── userController.js
│   ├── notificationController.js
│   └── analyticsController.js
├── models/
│   └── userModel.js
├── routes/
│   ├── userRoutes.js
│   ├── notificationRoutes.js
│   └── analyticsRoutes.js
├── config/
│   └── db.js
├── node_modules/
├── package.json
├── package-lock.json
└── server.js

frontend/
├── src/
│   ├── components/
│   │   ├── UserList.jsx
│   │   ├── UserForm.jsx
│   │   ├── NotificationForm.jsx
│   │   └── Analytics.jsx
│   ├── services/
│   │   └── api.jsx
│   ├── App.jsx
│   ├── index.jsx
│   └── main.jsx
├── public/
├── node_modules/
├── package.json
└── package-lock.json
```