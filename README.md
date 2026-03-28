# Kanban Board (Real-Time Task Management)

## 🚀 Overview

This project is a real-time Kanban board where multiple users can manage tasks collaboratively. It supports drag-and-drop functionality, real-time updates, persistent ordering, and audit tracking.

---

## 🛠️ Tech Stack

### Frontend

* Next.js (App Router)
* Tailwind CSS
* @hello-pangea/dnd (Drag & Drop)

### Backend

* Node.js (ESM)
* Express.js
* MongoDB (Mongoose)
* Socket.io (Real-time updates)

---

## ✨ Features

* Create, update, and delete tasks
* Drag and drop tasks between columns (To Do, In Progress, Done)
* Persistent task ordering within columns
* Real-time synchronization using WebSockets
* Audit trail for task movements (who moved, from where, to where, timestamp)
* Conflict resolution using version control strategy

---

## ⚙️ Architecture

The application follows a clean separation of concerns:

* **Client (Next.js)** handles UI and user interactions
* **Server (Express)** handles API logic and real-time communication
* **Database (MongoDB)** stores tasks and audit logs

---

## 🔄 Conflict Resolution Strategy

To handle concurrent updates:

* Each task includes a version/timestamp
* Updates are processed using a "last-write-wins" approach
* Real-time updates ensure UI consistency across clients
* Backend validates updates before saving to prevent corruption

---

## 🧪 How to Run Locally

### 1. Clone Repository

```bash
git clone https://github.com/vishnu30jun-cyber/kanban-board.git
cd kanban-board
```

---

### 2. Setup Backend

```bash
cd server
npm install
```

Create `.env` file:

```env
MONGO_URI=your_mongodb_url
PORT=5000
```

Run server:

```bash
npm run dev
```

---

### 3. Setup Frontend

```bash
cd ../client
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_BACKEND_API_URL=http://localhost:5000/api
```

Run frontend:

```bash
npm run dev
```

---

## 🌐 Live Demo

Frontend: https://kanban-board-lake-five.vercel.app
Backend: https://kanban-board-t1wp.onrender.com

---

## 📌 Conclusion

This project demonstrates real-time system design, scalable architecture, and robust state management. It focuses on performance, data consistency, and user experience.

---
