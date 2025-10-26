
# HeartBox MVP — Render-ready

This is a **React (Vite) + Node/Express** monorepo designed for **one-click deploy on Render** and simple use with **GitHub**.

## What’s inside
- **client/** — React + Vite frontend (builds to `client/dist`)
- **server/** — Node/Express server that serves API routes and the built frontend
- **render.yaml** — Render config for a single **Web Service**
- **package.json** — root scripts for install/build/start

---

## Quick Start (Local)
```bash
# 1) Install deps (root + client)
npm install

# 2) Build the frontend
npm run build

# 3) Run the server
npm start
# -> http://localhost:3000
```

---

## Deploy to GitHub → Render
1. **Unzip** this project.
2. Create a **new GitHub repo** (e.g., `heartbox-mvp`).
3. In the project directory:
   ```bash
   git init
   git add .
   git commit -m "Initial commit — HeartBox MVP"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
4. Go to **Render** → **New +** → **Web Service** → **Connect your repo**.
5. Render will detect `render.yaml`. Confirm settings, then **Create Web Service**.
6. When build finishes, open the URL. You should see the HeartBox MVP landing with **Upload** stub and **Get Started**.

> If Render doesn’t auto-detect `render.yaml`, pick:
> - **Build Command**: `npm install && npm run build`
> - **Start Command**: `npm start`
> - **Node version**: `18`

---

## Customizing
- Update the UI in `client/src/App.jsx`.
- Add API routes in `server/index.js` (look for `// TODO` comments).

---

## Environment Variables (optional)
If you later add cloud storage or a database, set env vars in Render:
- `PORT` (Render provides automatically)
- Add your own like `STORAGE_BUCKET`, `DATABASE_URL`, etc.

---

## Health Check
- `GET /api/health` returns `{ "status": "ok" }`.
