# OS Concept Simulator & Visualizer

An interactive educational platform designed to visualize complex Operating System algorithms and concepts. Built with a modern **React** frontend and a robust **FastAPI** backend, this tool provides step-by-step animations and real-time simulations for students and developers.

![Project Status](https://img.shields.io/badge/status-complete-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🚀 Features & Modules

The application covers six core areas of Operating Systems:

### 1. CPU Scheduling
Visualize how processes are scheduled on the CPU.
- **Algorithms**: FCFS, SJF (Preemptive/Non-preemptive), Round Robin, Priority.
- **Features**: Gantt Chart visualization, Turnaround/Waiting time calculation.

### 2. Process Synchronization
Understand concurrency and synchronization primitives.
- **Problems**: Producer-Consumer, Readers-Writers, Dining Philosophers.
- **Features**: Step-by-step state tracking, Semaphore visualization, Buffer animation.

### 3. Deadlock Handling
Simulate deadlock avoidance and detection mechanisms.
- **Algorithms**: Banker's Algorithm, Deadlock Detection, Resource Allocation Graph (RAG).
- **Features**: Safety sequence generation, Cycle detection in RAG, Matrix state visualization.

### 4. Page Replacement
Explore memory management and paging techniques.
- **Algorithms**: FIFO, LRU, Optimal (OPT), Clock (Second Chance).
- **Features**: Frame state animation, Hit/Miss heatmap, Comparative analysis chart.

### 5. Disk Scheduling
Visualize disk head movements and seek time optimization.
- **Algorithms**: FCFS, SSTF, SCAN, C-SCAN.
- **Features**: Cylinder axis animation, Seek time stats, Service order timeline.

### 6. File Allocation
Simulate file storage strategies on a disk.
- **Methods**: Contiguous, Linked, Indexed Allocation.
- **Features**: Disk map grid, Fragmentation analysis (Internal/External), Compaction simulation.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Framework**: FastAPI (Python)
- **Validation**: Pydantic
- **Server**: Uvicorn
- **Math**: NumPy

---

## 📂 Project Structure

```
OS-PROJECT/
├── backend/                  # FastAPI Backend
│   ├── app/
│   │   ├── algorithms/       # Core logic for OS algorithms
│   │   ├── models/           # Pydantic data models
│   │   └── routers/          # API endpoints (cpu, sync, deadlock, etc.)
│   ├── main.py               # App entry point & CORS config
│   └── requirements.txt      # Python dependencies
│
├── frontend/                 # React Frontend
│   ├── src/
│   │   ├── components/       # Shared UI components (Navbar, etc.)
│   │   ├── modules/          # Feature modules (cpu, sync, deadlock, etc.)
│   │   ├── services/         # API integration (api.js)
│   │   └── App.jsx           # Main routing
│   ├── package.json          # Node dependencies
│   └── tailwind.config.js    # Styling config
│
├── DEPLOYMENT.md             # Deployment guide
├── DEBUGGING.md              # Troubleshooting guide
└── README.md                 # This file
```

---

## ⚡ Getting Started (Run Locally)

Follow these steps to run the full stack application on your local machine.

### Prerequisites
- **Node.js** (v16+)
- **Python** (v3.8+)

### 1. Backend Setup
Open a terminal in the root directory:

```bash
# Navigate to backend
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload --port 8000
```
*The backend will start at `http://localhost:8000`.*

### 2. Frontend Setup
Open a **new** terminal in the root directory:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```
*The frontend will start at `http://localhost:5173` (or similar).*

### 3. Usage
Open your browser and go to `http://localhost:5173`. You can now navigate through the sidebar to access different modules.

---

## 🔌 API Endpoints Summary

| Module | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| **CPU** | POST | `/cpu/solve` | Solve scheduling algorithms |
| **Sync** | POST | `/sync/{problem}` | Simulate sync problems (producer-consumer, etc.) |
| **Deadlock** | POST | `/deadlock/banker` | Run Banker's algorithm |
| **Deadlock** | POST | `/deadlock/detection` | Detect deadlocks |
| **Deadlock** | POST | `/deadlock/rag` | Analyze Resource Allocation Graph |
| **Memory** | POST | `/memory/page-replacement/run` | Run page replacement simulation |
| **Disk** | POST | `/disk/schedule/run` | Run disk scheduling simulation |
| **Filesystem** | POST | `/filesystem/allocate/run` | Run file allocation simulation |

---

## 📄 Documentation
- [Deployment Guide](./DEPLOYMENT.md) - How to deploy to Render, Vercel, etc.
- [Debugging Guide](./DEBUGGING.md) - Common issues and fixes.

---

## 👥 Credits
Developed for the OS Concept Simulator project.
