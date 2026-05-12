# ☕ JavaTrack — Java Revision Tracker

A full-stack web application to track your Java learning progress from basics to advanced topics.

## 📁 Project Structure

```
java-tracker/
├── frontend/          # React + Vite + Tailwind CSS (Claymorphism UI)
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # Auth context (React Context API)
│   │   ├── pages/         # AuthPage, Dashboard
│   │   └── utils/         # Axios API instance
│   └── package.json
│
└── backend/           # Express.js + JWT + NeonDB
    ├── src/
    │   ├── controllers/   # authController, progressController
    │   ├── db/            # NeonDB connection + schema
    │   ├── middleware/     # JWT auth middleware
    │   ├── routes/        # auth, progress routes
    │   └── index.js       # Express server entry
    └── package.json
```

## 🛠️ Tech Stack

| Layer     | Technology                              |
|-----------|------------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS, Lucide     |
| Auth      | JWT (jsonwebtoken), bcryptjs             |
| Backend   | Express.js, Node.js                      |
| Database  | NeonDB (Serverless PostgreSQL)           |
| Styling   | Claymorphism design system               |

---

## 🚀 Setup & Run

### 1. Database — NeonDB

1. Go to [neon.tech](https://neon.tech) → Create a free project
2. Copy the **Connection String** (starts with `postgresql://...`)
3. The app auto-creates all tables on first run ✅

---

### 2. Backend Setup

```bash
cd backend
npm install

# Create environment file
cp .env.example .env
# Edit .env and add your DATABASE_URL and JWT_SECRET

npm run dev   # Development (with nodemon)
npm start     # Production
```

**`.env` file:**
```env
DATABASE_URL=postgresql://user:pass@host/dbname?sslmode=require
JWT_SECRET=your_random_secret_key_at_least_32_chars
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install

# Create environment file
cp .env.example .env
# Edit .env:
# VITE_API_URL=http://localhost:5000

npm run dev     # Development
npm run build   # Production build
```

---

## 📡 API Endpoints

### Auth
| Method | Endpoint             | Description     | Auth Required |
|--------|----------------------|-----------------|---------------|
| POST   | `/api/auth/register` | Create account  | No            |
| POST   | `/api/auth/login`    | Sign in         | No            |
| GET    | `/api/auth/me`       | Get current user| Yes           |

### Progress
| Method | Endpoint                  | Description             | Auth Required |
|--------|---------------------------|-------------------------|---------------|
| GET    | `/api/progress`           | Get all topics + progress| Yes          |
| PUT    | `/api/progress/:topicId`  | Update topic status     | Yes           |
| GET    | `/api/progress/stats`     | Get category stats      | Yes           |

---

## 📚 Java Topics Covered (20 Topics)

| Category      | Topics                                           |
|---------------|--------------------------------------------------|
| Fundamentals  | Basics, Control Flow, Arrays, Methods            |
| OOP           | Classes, Inheritance, Interfaces, Encapsulation  |
| Core Java     | Exceptions, Collections, Generics                |
| Modern Java   | Java 8 Features, Functional Interfaces           |
| Advanced      | Multithreading, File I/O, Memory Model, Patterns |
| Backend       | JDBC, Spring Boot                                |
| Testing       | JUnit                                            |

**Status options:** `not_started` → `in_progress` → `reviewing` → `completed`

---

## ☁️ Deployment

### Backend → Render / Railway

1. Push `backend/` folder to GitHub
2. On Render: New Web Service → select repo → set root directory to `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables in dashboard

### Frontend → Vercel / Netlify

1. Push `frontend/` folder to GitHub
2. On Vercel: New Project → select repo → set root directory to `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Set `VITE_API_URL` to your backend URL

---

## 🎨 Design

The UI uses **Claymorphism** — a design style with:
- Soft, rounded cards with solid color shadows
- Semi-transparent backgrounds with blur
- Playful typography (Fredoka One + Nunito)
- Warm orange/amber color palette
- Smooth animations and transitions
