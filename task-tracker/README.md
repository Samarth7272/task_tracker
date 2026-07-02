# Task Tracker — MERN Stack Assignment

A full CRUD Task Tracker built with MongoDB, Express, React (Vite), and Node.js.

```
task-tracker/
├── backend/     Node.js + Express REST API + MongoDB (Mongoose)
└── frontend/    React (Vite) client
```

## Features implemented

- Create, View, Update, Delete tasks (full CRUD)
- Client-side + server-side form validation
- REST API (`GET / POST / PUT / DELETE /api/tasks`)
- MongoDB integration via Mongoose with schema validation
- Responsive UI (mobile → desktop)
- Dynamic updates with no page refresh (React state + fetch)
- Bonus: filtering by status, sorting by newest, status "stamp" to cycle
  pending → in-progress → completed, priority tagging, due dates,
  environment variables for both frontend and backend

---

## 1. Prerequisites

- Node.js v18+ and npm installed (`node -v`, `npm -v`)
- A MongoDB database — either:
  - **MongoDB Atlas** (free, recommended, no local install): https://www.mongodb.com/cloud/atlas/register
  - or a local MongoDB server (`mongod`) running on `mongodb://localhost:27017`

---

## 2. Get a MongoDB connection string (skip if using local MongoDB)

1. Sign in to MongoDB Atlas → **Build a Database** → choose the free M0 tier.
2. Under **Database Access**, create a user with a username/password.
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) so it works from your machine and later from your deployment host.
4. Click **Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/task-tracker?retryWrites=true&w=majority
   ```
   Replace `<username>` and `<password>` with your actual credentials.

---

## 3. Run the backend locally

```bash
cd task-tracker/backend
npm install
cp .env.example .env
```

Open `.env` and set:
```
MONGO_URI=<your connection string from step 2>
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

Start the server:
```bash
npm run dev
```
You should see:
```
MongoDB connected: cluster0-xxxxx.mongodb.net
Server running on port 5000
```
Visit `http://localhost:5000` in a browser — you should see `{"message":"Task Tracker API is running"}`.

---

## 4. Run the frontend locally

Open a **second terminal**:
```bash
cd task-tracker/frontend
npm install
cp .env.example .env
```

`.env` should contain:
```
VITE_API_URL=http://localhost:5000/api/tasks
```

Start the dev server:
```bash
npm run dev
```
Open the printed URL (usually `http://localhost:5173`) in your browser. You now have a working local Task Tracker — create, edit, delete, and filter tasks.

---

## 5. Test the API directly (optional but recommended)

```bash
# Create a task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write report","priority":"high"}'

# Get all tasks
curl http://localhost:5000/api/tasks

# Update a task (replace :id)
curl -X PUT http://localhost:5000/api/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

# Delete a task (replace :id)
curl -X DELETE http://localhost:5000/api/tasks/<id>
```

---

## 6. Deploy the backend (Render — free tier)

1. Push the `task-tracker` folder to a GitHub repository.
2. Go to https://render.com → **New → Web Service** → connect your GitHub repo.
3. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Under **Environment**, add:
   - `MONGO_URI` = your Atlas connection string
   - `PORT` = `5000` (Render overrides this automatically, but keep it for local parity)
   - `CLIENT_ORIGIN` = the frontend URL you'll get in step 7 (you can update this after step 7)
5. Deploy. Render gives you a public URL like `https://task-tracker-api.onrender.com`.

## 7. Deploy the frontend (Vercel or Netlify — free tier)

**Vercel:**
1. Go to https://vercel.com → **Add New → Project** → import the same GitHub repo.
2. Set **Root Directory** to `frontend`.
3. Framework preset: Vite (auto-detected). Build command `npm run build`, output directory `dist`.
4. Add environment variable: `VITE_API_URL` = `https://task-tracker-api.onrender.com/api/tasks` (your Render URL from step 6).
5. Deploy. Vercel gives you a public URL like `https://task-tracker.vercel.app`.

6. Go back to Render → update `CLIENT_ORIGIN` to your Vercel URL and redeploy the backend so CORS allows it.

**Netlify** works the same way: root directory `frontend`, build command `npm run build`, publish directory `dist`, same environment variable.

---

## 8. Submission checklist

- [ ] Backend deployed and publicly reachable (`GET /` returns JSON)
- [ ] Frontend deployed and publicly reachable
- [ ] `CLIENT_ORIGIN` on backend matches the deployed frontend URL (no CORS errors)
- [ ] `VITE_API_URL` on frontend points to the deployed backend `/api/tasks`
- [ ] Create, edit, delete, and filter all work on the live URL
- [ ] `.env` files are **not** committed (already covered by `.gitignore`)

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `MongoDB connection error` | Double-check `MONGO_URI`, and confirm your IP (or `0.0.0.0/0`) is whitelisted in Atlas Network Access |
| Frontend shows a network/CORS error | Confirm `CLIENT_ORIGIN` on the backend matches the frontend's exact URL, and `VITE_API_URL` on the frontend matches the backend's exact URL |
| `npm run dev` fails with missing module | Run `npm install` again in that folder |
| Changes to `.env` don't apply | Restart the dev server (Vite and Node don't hot-reload env files) |
