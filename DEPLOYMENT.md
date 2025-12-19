# Deployment Guide

This guide covers how to deploy the OS Concept Simulator to production using **Render** (for Backend) and **Vercel** (for Frontend).

---

## 1. Backend Deployment (FastAPI on Render)

Render is a cloud platform that makes it easy to deploy Python applications.

### Steps:
1.  **Push Code to GitHub**: Ensure your project is pushed to a GitHub repository.
2.  **Create Web Service**:
    *   Go to [Render Dashboard](https://dashboard.render.com/).
    *   Click **New +** -> **Web Service**.
    *   Connect your GitHub repository.
3.  **Configure Settings**:
    *   **Root Directory**: `backend` (Important! This tells Render where your python app is).
    *   **Runtime**: Python 3.
    *   **Build Command**: `pip install -r requirements.txt`
    *   **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4.  **Deploy**: Click **Create Web Service**. Render will build and deploy your API.
5.  **Copy URL**: Once deployed, copy your backend URL (e.g., `https://os-project-backend.onrender.com`).

---

## 2. Frontend Deployment (React on Vercel)

Vercel is optimized for frontend frameworks like React and Vite.

### Steps:
1.  **Push Code to GitHub**: (Same repo as above).
2.  **Import Project**:
    *   Go to [Vercel Dashboard](https://vercel.com/dashboard).
    *   Click **Add New...** -> **Project**.
    *   Import your repository.
3.  **Configure Settings**:
    *   **Framework Preset**: Vite.
    *   **Root Directory**: `frontend` (Important! Click "Edit" next to Root Directory and select `frontend`).
    *   **Environment Variables**:
        *   Add a new variable named `VITE_API_URL`.
        *   Value: Your Render Backend URL (e.g., `https://os-project-backend.onrender.com`).
        *   *Note: You need to update your `api.js` to use this env var if it's hardcoded to localhost.*
4.  **Deploy**: Click **Deploy**. Vercel will build your React app.

### Important: Updating `api.js` for Production
Ensure your `frontend/src/services/api.js` uses the environment variable:

```javascript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
```

---

## 3. CORS Configuration

For the frontend to talk to the backend, you must allow the frontend's domain in the backend's CORS settings.

1.  Open `backend/main.py`.
2.  Update the `origins` list:

```python
origins = [
    "http://localhost:5173",
    "https://your-vercel-app-name.vercel.app", # Add your Vercel domain here
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    # ...
)
```
3.  Commit and push changes. Render will auto-redeploy.

---

## Summary
- **Backend** runs on Render.
- **Frontend** runs on Vercel.
- **Communication** happens via HTTP requests using the URL defined in `VITE_API_URL`.
