# Deployment

## 1. MongoDB Atlas
1. Create a free M0 cluster at https://cloud.mongodb.com
2. Database user → username + password
3. Network Access → add `0.0.0.0/0` (or Render's IPs for prod)
4. Connect → "Drivers" → copy the URI, e.g.
   `mongodb+srv://user:pass@cluster.xxxx.mongodb.net/mini_crm`

## 2. Backend → Render
1. Push the repo to GitHub.
2. Render → New + Web Service → connect repo → root dir `backend`.
3. Build: `npm install` · Start: `npm start`
4. Add env vars (copy from `.env.example`):
   - `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`
   - `CLIENT_URL` = your Vercel URL (comma-separate multiple)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ADMIN_EMAIL`
5. Deploy. Note the URL (e.g. `https://mini-crm-api.onrender.com`).
6. Seed first admin once: from Render Shell run `npm run seed`.

## 3. Frontend → Vercel
1. Vercel → New Project → import repo → root dir `frontend`.
2. Framework: Vite. Build: `npm run build`. Output: `dist`.
3. Env var: `VITE_API_URL` = `https://mini-crm-api.onrender.com/api`
4. Deploy. Add the resulting URL to backend's `CLIENT_URL`.

## 4. Public contact form embed
The public form is at `/contact`. Embed via iframe or copy `ContactPublic.jsx` into any marketing site and point it at `${VITE_API_URL}/contact`.

## 5. Seed admin manually
```
cd backend && npm run seed
# admin@crm.local / Admin123!
```
Change the password by inserting a new user via the admin-only `POST /api/auth/register` route, then delete the seed account from MongoDB.
