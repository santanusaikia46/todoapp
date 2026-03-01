# 🧠 AI Todo App (Fullstack)

A fullstack Todo application built with **Next.js, Express.js, MongoDB, and JWT authentication**.

---

## 🚀 Features

* User authentication (Register / Login / Logout)
* JWT authentication using httpOnly cookies
* Create, update, delete todos
* Mark todos as completed
* MongoDB cloud database support
* REST API with Express.js
* Next.js frontend (App Router)
* Tailwind CSS styling ready
* Secure environment variables
* Scalable backend structure

---

## 🏗️ Tech Stack

### Frontend

* Next.js 14
* React
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB (Cloud or Local)
* Mongoose
* JWT Authentication
* bcrypt password hashing

---

## 📁 Project Structure

```
todo-app/
│
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
└── frontend/
    ├── app/
    ├── lib/api.js
    ├── package.json
```

---

## ⚙️ Installation

### 1. Clone the repository

```
git clone https://github.com/yourusername/ai-todo-app.git
cd ai-todo-app
```

---

## 🔧 Backend Setup

Go to backend folder:

```
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## 🎨 Frontend Setup

Go to frontend folder:

```
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:3000
```

---

## 🔐 Authentication Flow

* User registers
* Password is hashed using bcrypt
* JWT token stored in httpOnly cookie
* Protected routes require valid JWT

---

## 📡 API Endpoints

### Auth

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
```

### Todos

```
GET /api/todos
POST /api/todos
PUT /api/todos/:id
DELETE /api/todos/:id
```

---

## 🧪 Example Todo Object

```
{
  "_id": "123",
  "title": "Learn Node.js",
  "completed": false,
}
```

---

## 🔒 Security

* Password hashing with bcrypt
* JWT authentication
* httpOnly cookies
* Environment variables protection

---

## 🌐 Environment Variables

Backend `.env`:

```
PORT=5000
MONGO_URI=your_connection_string
JWT_SECRET=your_secret
```

---

## 👨‍💻 Author

SANTANU SAIKIA

---

## 📄 License

MIT License
