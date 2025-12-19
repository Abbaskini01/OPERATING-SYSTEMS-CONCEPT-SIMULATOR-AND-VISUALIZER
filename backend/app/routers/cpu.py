from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from ..models.cpu import Process, SchedulingResult
from ..algorithms import cpu_scheduling

router = APIRouter(
    prefix="/cpu",
    tags=["CPU Scheduling"]
)

class SolveRequest(BaseModel):
    algorithm: str
    processes: List[Process]
    quantum: Optional[int] = 2

@router.post("/solve", response_model=SchedulingResult)
async def solve_cpu_scheduling(request: SolveRequest):
    algo = request.algorithm.lower()
    processes = request.processes
    
    if not processes:
        raise HTTPException(status_code=400, detail="No processes provided")

    if algo == "fcfs":
        return cpu_scheduling.solve_fcfs(processes)
    elif algo == "sjf":
        return cpu_scheduling.solve_sjf(processes)
    elif algo == "srtf":
        return cpu_scheduling.solve_srtf(processes)
    elif algo == "rr":
        if request.quantum is None or request.quantum <= 0:
             raise HTTPException(status_code=400, detail="Quantum must be a positive integer for Round Robin")
        return cpu_scheduling.solve_rr(processes, request.quantum)
    elif algo == "priority":
        return cpu_scheduling.solve_priority(processes)
    else:
        raise HTTPException(status_code=400, detail=f"Unknown algorithm: {algo}")
