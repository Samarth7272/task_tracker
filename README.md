<div align="center">

# ✅ Task Tracker

### A Full-Stack MERN Task Management Application

*Create, organise and track daily tasks through a fast, responsive React interface backed by a RESTful Node.js + Express API and MongoDB.*



![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)




![Express](https://img.shields.io/badge/Express.js-Backend-000000?logo=express&logoColor=white)




![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)




![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs&logoColor=white)




![REST API](https://img.shields.io/badge/REST-API-orange)



[📧 Hire Me](mailto:samarthworldwide@gmail.com) · [💼 LinkedIn](https://www.linkedin.com/in/samarth-shukla-b72003293) · [🐙 GitHub](https://github.com/Samarth7272)

</div>

---

## 📌 TL;DR (for recruiters)

- **What:** End-to-end full-stack app (React UI → REST API → MongoDB) with full CRUD.
- **Why it matters:** Shows I can design an API, model data, build a responsive UI and connect all three layers.
- **Stack:** React · Node.js · Express · MongoDB · JavaScript · CSS
- **Run it in minutes:** see [Getting Started](#-getting-started)

---

## 🎯 The Problem

Managing tasks through notes, chats or memory is messy. Things get lost, and progress is hard to see.

**Task Tracker** gives users one organised place to create, view, update and delete tasks, built as a complete full-stack application rather than a front-end-only demo.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| ➕ **Create tasks** | Add new tasks quickly |
| 📋 **View tasks** | See all tasks in one place |
| ✏️ **Update tasks** | Edit task details any time |
| 🗑️ **Delete tasks** | Remove completed or unneeded tasks |
| 🔌 **REST API** | Clean separation between frontend and backend |
| 🗄️ **MongoDB persistence** | Tasks are stored permanently in a database |
| 📱 **Responsive design** | Works on desktop and mobile screens |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React.js** | Component-based frontend UI |
| **Node.js** | Backend runtime |
| **Express.js** | REST API development |
| **MongoDB** | NoSQL database |
| **JavaScript** | Application logic (frontend and backend) |
| **CSS** | Responsive styling |
| **Git & GitHub** | Version control |

**Why MERN?** One language across the whole stack means faster development and shared logic. MongoDB's flexible documents suit evolving task data well.

---

## 🏗️ Architecture

```
        USER
         │
         ▼
  REACT FRONTEND  (components, state, UI)
         │  HTTP / JSON
         ▼
     REST API     (routes)
         │
         ▼
 NODE.JS + EXPRESS (controllers, validation)
         │
         ▼
      MONGODB     (task documents)
```

---

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks` | Get all tasks |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

---

## 📁 Project Structure

```
task_tracker/
└── task-tracker/
    ├── client/        # React frontend
    ├── server/        # Node.js + Express backend
    ├── package.json
    └── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v16+
- MongoDB (local install or MongoDB Atlas)

### Installation

```bash
# 1. Clone
git clone https://github.com/Samarth7272/task_tracker.git
cd task_tracker/task-tracker

# 2. Backend dependencies
cd server && npm install

# 3. Frontend dependencies
cd ../client && npm install
```

### Environment variables

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

> 🔒 Never commit your `.env` file. Make sure it is listed in `.gitignore`.

### Run

```bash
# Terminal 1: backend
cd server && npm start

# Terminal 2: frontend
cd client && npm start
```

Open `http://localhost:3000`.

---

## 🧠 Engineering Decisions

- **Separated client and server** so each can be developed, tested and deployed independently.
- **RESTful route design** with clear resource-based endpoints and HTTP verbs.
- **Environment-based configuration** so secrets never live in source code.
- **State sync:** the React UI is updated from API responses so the screen always matches the database after create, update and delete.

---

## 🎓 Skills Demonstrated

- Building a **full-stack application** end to end
- Designing **RESTful APIs** with Express.js
- Connecting a **React frontend** to a backend service
- **Data modelling and CRUD** with MongoDB
- Managing **application state** and user interaction
- **Debugging** and maintaining a codebase
- Professional **Git/GitHub** workflow

---

## 🔮 Roadmap

- [ ] 🔐 Authentication and authorisation (JWT)
- [ ] 👤 Personal dashboards per user
- [ ] ⏰ Priorities, deadlines and reminders
- [ ] 🔍 Search and filtering
- [ ] 🎨 Dark mode and UI polish
- [ ] 🧪 Automated tests (Jest, React Testing Library)
- [ ] 🐳 Docker setup and CI with GitHub Actions
- [ ] ☁️ Cloud deployment

---

## 👨‍💻 About the Author

**Samarth Shukla** is a final-year B.Tech Computer Science student and Software Engineer Intern at LV8 Tech, working on REST API design, OAuth 2.0 and backend architecture for fintech integrations (Next.js, TypeScript, PostgreSQL).

**Skills:** JavaScript/TypeScript · React/Next.js · Node.js/Express · Python (FastAPI, Flask) · MongoDB · PostgreSQL · SQL · Docker · AWS · Git

### 💼 Open to Opportunities

I'm actively looking for **Software Engineer, Backend and Full-Stack** roles (full-time and internships). If this project caught your eye, I'd love to talk.

[

![Email](https://img.shields.io/badge/Email-samarthworldwide%40gmail.com-D14836?logo=gmail&logoColor=white)

](mailto:samarthworldwide@gmail.com)
[

![LinkedIn](https://img.shields.io/badge/LinkedIn-Samarth%20Shukla-0A66C2?logo=linkedin&logoColor=white)

](https://www.linkedin.com/in/samarth-shukla-b72003293)
[

![GitHub](https://img.shields.io/badge/GitHub-Samarth7272-181717?logo=github&logoColor=white)

](https://github.com/Samarth7272)

---

<div align="center">

⭐ If you found this project useful, please give it a star!

</div>
