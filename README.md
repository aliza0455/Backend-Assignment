

# 📚 Backend Assignment - Student API

A simple RESTful API built with **Node.js, Express, and MongoDB** for managing student records. This project supports full CRUD operations and is tested using Thunder Client / Postman.

---

## 🚀 Features

* Create a new student
* Get all students
* Get student by ID
* Update student details
* Delete student
* MongoDB database integration
* REST API structure (MVC pattern)

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Dotenv
* Thunder Client / Postman (for testing)

---

## 📁 Project Structure

```
Backend-Assignment/
│
├── server.js
├── package.json
├── .gitignore
├── .env
│
├── config/
│   └── db.js
│
├── models/
│   └── studentModel.js
│
├── controllers/
│   └── studentController.js
│
├── routes/
│   └── studentRoutes.js
│
└── node_modules/ (ignored)
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/Backend-Assignment.git
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/universityDB
```

### 4. Run the server

```bash
npm run dev
```

---

## 🔌 API Endpoints

### Create Student

```
POST /api/students
```

### Get All Students

```
GET /api/students
```

### Get Student by ID

```
GET /api/students/:id
```

### Update Student

```
PUT /api/students/:id
```

### Delete Student

```
DELETE /api/students/:id
```

---

## 🧪 Testing

You can test all APIs using:

* Thunder Client (VS Code)
* Postman



## 👩‍💻 Author

Aliza
Backend Assignment Project

---

=
