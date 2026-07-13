from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(
    title="OS Concept Simulator API",
    description="Backend for OS Concept Simulator & Visualizer",
    version="1.0.0"
)

# Configure CORS - Allow both localhost and production domains
origins = [
    "http://localhost:5173",  # Vite default port (local dev)
    "http://localhost:3000",  # Alternative local dev
    "http://localhost:8000",  # Local backend testing
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
]

# Add production origins from environment variable if provided
production_origins = os.getenv("ALLOWED_ORIGINS", "").split(",")
origins.extend([o.strip() for o in production_origins if o.strip()])

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routers - using relative imports
from app.routers import cpu, sync, deadlock, memory, disk, filesystem

app.include_router(cpu.router)
app.include_router(sync.router)
app.include_router(deadlock.router)
app.include_router(memory.router)
app.include_router(disk.router)
app.include_router(filesystem.router)

@app.get("/")
async def root():
    return {
        "message": "Welcome to the OS Concept Simulator API",
        "version": "1.0.0",
        "docs": "/docs",
        "openapi": "/openapi.json"
    }

@app.get("/health")
async def health():
    return {"status": "healthy"}
