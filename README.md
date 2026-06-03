# Project 3 — Database Integration
## Full Stack Development | DecodeLabs Industrial Training | Batch 2026

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## Overview

A full-stack **User Management System** built as Project 3 of the DecodeLabs Full Stack Development Industrial Training. This project demonstrates database integration by connecting a Node.js/Express backend to a MySQL database, implementing all four CRUD operations through a RESTful API — with a live frontend dashboard to test every endpoint.

---

## Features

- Full CRUD API (Create, Read, Update, Delete)
- MySQL database with proper schema design
- Parameterized queries — SQL Injection protected
- Password hashing with bcryptjs
- RESTful HTTP methods mapped to SQL operations
- Interactive frontend dashboard to test all endpoints
- Environment-based configuration via .env

---

## Project Structure

```
user-management/
├── backend/
│   ├── routes/
│   │   └── users.js      ← All CRUD route handlers
│   ├── db.js             ← MySQL connection pool
│   ├── server.js         ← Express entry point
│   ├── schema.sql        ← Database schema + seed data
│   ├── package.json
│   └── .env.example
└── frontend/
    └── index.html        ← Dashboard UI
```

---

## Tech Stack

| Layer     | Technology          |
|-----------|---------------------|
| Runtime   | Node.js             |
| Framework | Express.js          |
| Database  | MySQL 8.0           |
| ORM/Driver| mysql2              |
| Security  | bcryptjs, parameterized queries |
| Frontend  | HTML, CSS, JavaScript (Vanilla) |

---

## Database Schema

```sql
CREATE TABLE users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100)         NOT NULL,
    email      VARCHAR(150)         NOT NULL UNIQUE,
    password   VARCHAR(255)         NOT NULL,
    role       ENUM('admin','user') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP            DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP            ON UPDATE CURRENT_TIMESTAMP
);
```

---

## API Endpoints

| Operation | Method   | Endpoint           | SQL            |
|-----------|----------|--------------------|----------------|
| Create    | POST     | /api/users         | INSERT         |
| Read All  | GET      | /api/users         | SELECT         |
| Read One  | GET      | /api/users/:id     | SELECT WHERE   |
| Update    | PUT      | /api/users/:id     | UPDATE         |
| Delete    | DELETE   | /api/users/:id     | DELETE         |

---

## Setup & Installation

### Prerequisites
- Node.js (v14+)
- MySQL 8.0

### 1. Clone the repository
```bash
git clone https://github.com/your-username/user-management.git
cd user-management
```

### 2. Setup the database
```bash
mysql -u root -p
source backend/schema.sql
exit
```

### 3. Configure environment
```bash
cd backend
cp .env.example .env
# Edit .env and add your MySQL password
```

### 4. Install dependencies & run
```bash
npm install
npm run dev
```

### 5. Open the frontend
Open `frontend/index.html` in your browser.

Server runs at: `http://localhost:5000`

---

## Security Implementation

- All database queries use **parameterized placeholders** (`?`) — prevents SQL Injection
- Passwords are hashed using **bcryptjs** with salt rounds of 10
- Passwords are **never returned** in API responses
- Schema-level constraints: `UNIQUE`, `NOT NULL`, `ENUM`

---

## What I Learned

- Designing relational database schemas
- Connecting Node.js to MySQL using mysql2
- Building RESTful APIs with Express.js
- Mapping CRUD to HTTP methods (POST/GET/PUT/DELETE)
- Preventing SQL Injection with parameterized queries
- Hashing passwords securely before storage

---

## Author

**Zain** — Software Engineering Student, 5th Semester
Industrial Training @ DecodeLabs | Batch 2026

---

## License

This project was built as part of the DecodeLabs Full Stack Development Industrial Training Program.
