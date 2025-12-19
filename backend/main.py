from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="OS Concept Simulator API",
    description="Backend for OS Concept Simulator & Visualizer",
    version="1.0.0"
)

# Configure CORS
origins = [
    "http://localhost:5173",  # Vite default port
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from backend.app.routers import cpu, sync, deadlock, memory, disk, filesystem

app.include_router(cpu.router)
app.include_router(sync.router)
app.include_router(deadlock.router)
app.include_router(memory.router)
app.include_router(disk.router)
app.include_router(filesystem.router)

@app.get("/")
async def root():
    return {"message": "Welcome to the OS Concept Simulator API"}
