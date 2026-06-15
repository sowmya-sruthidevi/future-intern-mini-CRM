<<<<<<< HEAD
# future-intern-mini-CRM
a mini CRM project as a task-3 in future intern internship
=======
# Mini CRM — Client Lead Management System (MERN)

A production-ready MERN stack CRM for managing website leads with JWT auth, Kanban board, analytics, public contact form, email notifications, and AI-powered lead scoring.

## Stack
- **Frontend:** React 18 + Vite + Tailwind CSS + Framer Motion + React Icons + Recharts + @dnd-kit
- **Backend:** Node.js + Express + Mongoose
- **DB:** MongoDB Atlas
- **Auth:** JWT (bcrypt-hashed passwords)
- **Email:** Nodemailer (SMTP)
- **Deploy:** Vercel (frontend) + Render (backend) + MongoDB Atlas (db)

## Quick start (local)

### 1. Backend
```bash
cd backend
cp .env.example .env   # fill MONGO_URI, JWT_SECRET, SMTP_*
npm install
npm run seed           # creates first admin: admin@crm.local / Admin123!
npm run dev            # http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev            # http://localhost:5173
```

Login at `/login` with the seeded admin. Public contact form lives at `/contact`.

## Project layout
See `docs/API.md` for endpoints and `docs/DEPLOYMENT.md` for deploying to Vercel + Render + Atlas.

## Theme
Cloud White palette — `#fafbfc / #e8ecf1 / #94a3b8 / #3b82f6`. Toggle dark mode from the topbar.
>>>>>>> master
