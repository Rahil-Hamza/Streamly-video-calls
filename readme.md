# ✨ Streamly – Fullstack Chat & Video Calling App

A full-stack real-time chat and video calling application built with the MERN stack.
Streamly supports messaging, video calls, authentication, and modern UI features.

---

## 🚀 Highlights

- 🌐 Real-time messaging with typing indicators
- 📹 1‑on‑1 and group video calling (via Stream)
- 🖥️ Screen sharing + recording
- 🔐 JWT auth with protected routes
- 🎨 Multiple UI theme support
- 🧠 Modern stack (React, Express, MongoDB)

---

## 🛠 Tech Stack

**Frontend**

- React
- Vite
- TailwindCSS
- TanStack Query
- Zustand

**Backend**

- Node.js
- Express
- MongoDB (Mongoose)

**Realtime / Video**

- Stream API

---

## 📦 Project Structure

```
streamly
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── models
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   └── store
│
└── README.md
```

---

## ⚙️ Environment Setup

### Backend (./backend)

```
PORT=5001
MONGO_URI=your_mongo_uri
STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret
JWT_SECRET_KEY=your_jwt_secret
NODE_ENV=development
```

### Frontend (./frontend)

```
VITE_STREAM_API_KEY=your_stream_api_key
```

> ✅ Tip: Keep secrets (API keys, JWT secret, DB URI) out of version control.

---

## 🚀 Running the App

### 1) Start the backend

```bash
cd backend
npm install
npm run dev
```

---

### 2) Start the frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🧪 Notes

- Make sure MongoDB is running (locally or via cloud) before starting the backend.
- If you change the backend port, update the frontend API base URL accordingly.
- Keep your `.env` files out of version control (add them to `.gitignore`).

---

## 📄 License

This project is open source and available under the MIT License.
