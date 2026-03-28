# Kanban Board (Real-Time Task Management)

## 🚀 Overview

This project is a real-time Kanban board where multiple users can manage tasks collaboratively. It supports drag-and-drop, real-time updates, persistent ordering, and audit tracking.

---

## 🧠 Features

* Create tasks
* Drag & Drop between columns (To Do, In Progress, Done)
* Persistent task reordering within columns
* Real-time synchronization using Socket.io
* Audit trail for task movements
* Conflict handling using version control

---

## ⚙️ Tech Stack

* Frontend: Next.js (TypeScript, App Router, Tailwind CSS)
* Backend: Node.js, Express
* Database: MongoDB
* Real-time: Socket.io

---

## 🔄 Real-Time Sync

Implemented using Socket.io. Any update made by one user is instantly reflected for all users without refreshing.

---

## 🧾 Audit Trail

Each task update is logged with:

* Previous status
* New status
* User
* Timestamp

---

## ⚔️ Conflict Resolution

Used optimistic concurrency control:

* Each task contains a version field
* If versions mismatch, update is rejected
* Prevents data overwrite and UI flickering

---

## 🏗️ Architecture

* Clean separation between frontend and backend
* Backend follows MVC structure
* Frontend uses modular structure (components, hooks, services)

---

## 🧪 Run Locally

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

---

## 🌐 Environment Variables

### Backend (.env)

```
MONGO_URI=your_mongodb_connection
```

### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 🌐 Deployment

* Frontend: Vercel
* Backend: Render / Railway
* Database: MongoDB Atlas

---

## 📌 Conclusion

This project demonstrates real-time collaboration, efficient state management, and scalable architecture.

---
