# Debugging Guide

Common issues and solutions when running or developing the OS Concept Simulator.

---

## 🐍 Backend Issues (FastAPI)

### 1. `ModuleNotFoundError: No module named '...'`
*   **Cause**: Dependencies are not installed or virtual environment is not activated.
*   **Fix**:
    *   Ensure venv is active (`source venv/bin/activate` or `.\venv\Scripts\activate`).
    *   Run `pip install -r requirements.txt`.

### 2. `422 Unprocessable Entity`
*   **Cause**: The data sent from frontend does not match the Pydantic model in backend.
*   **Fix**:
    *   Check the browser console Network tab. Look at the request payload.
    *   Compare it with the Pydantic model in `backend/app/models/`.
    *   Ensure types match (e.g., sending a string "3" instead of integer 3).

### 3. `500 Internal Server Error`
*   **Cause**: A crash in the python code logic.
*   **Fix**:
    *   Check the terminal running `uvicorn`. It will show the full Python traceback.
    *   Debug the specific algorithm function in `backend/app/algorithms/`.

### 4. CORS Errors (`Access to XMLHttpRequest has been blocked...`)
*   **Cause**: Frontend origin is not allowed by Backend.
*   **Fix**:
    *   Check `backend/main.py`.
    *   Ensure `http://localhost:5173` (or your current frontend port) is in the `origins` list.

---

## ⚛️ Frontend Issues (React/Vite)

### 1. `ERR_CONNECTION_REFUSED` (Network Error)
*   **Cause**: Backend is not running or running on a different port.
*   **Fix**:
    *   Ensure `uvicorn` is running and says `Uvicorn running on http://127.0.0.1:8000`.
    *   Check `api.js` to ensure base URL matches.

### 2. "Vite is not recognized..."
*   **Cause**: `npm install` was not run or node_modules is missing.
*   **Fix**: Run `npm install` in the `frontend` directory.

### 3. Visualizations look broken / Animations not working
*   **Cause**: Framer Motion state or CSS issues.
*   **Fix**:
    *   Check console for React errors (unique key props, etc.).
    *   Ensure Tailwind classes are correct.
    *   Refresh the page to reset internal state.

---

## 🔍 General Tips
- **Restart Servers**: Sometimes stopping (Ctrl+C) and restarting the servers fixes weird caching issues.
- **Browser Console**: Always keep the F12 Developer Tools open to see Console errors and Network requests.
- **Clean Cache**: If frontend acts strangely, try `npm run dev -- --force`.
