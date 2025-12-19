# FINAL GUIDE: HOW TO RUN THE PROJECT MANUALLY

### 🛑 Prerequisite
**Close all existing terminals** to start fresh.

---

### 1️⃣ Run the Backend (Python)
**Open Terminal #1** (Command Prompt or PowerShell)

1.  Navigate to the **ROOT** folder (not inside `backend`):
    ```powershell
    cd "c:\Users\hp\Desktop\OS PROJECT"
    ```
2.  Activate the virtual environment:
    ```powershell
    .\backend\venv\Scripts\activate
    ```
3.  Start the server (Run from root so imports work):
    ```powershell
    uvicorn backend.main:app --reload --port 8000
    ```
    *Success if you see:* `Uvicorn running on http://127.0.0.1:8000`

---

### 2️⃣ Run the Frontend (React)
**Open Terminal #2**

1.  Navigate to the **frontend** folder:
    ```powershell
    cd "c:\Users\hp\Desktop\OS PROJECT\frontend"
    ```
2.  Start the dev server:
    ```powershell
    npm run dev
    ```
    *Success if you see:* `Local: http://localhost:5173/`

---

### 3️⃣ Open in Browser
Go to **[http://localhost:5173](http://localhost:5173)**

*That's it! You are fully up and running.* 🚀
