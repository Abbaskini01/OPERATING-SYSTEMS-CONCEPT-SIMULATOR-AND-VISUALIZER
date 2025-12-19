from fastapi import APIRouter, HTTPException
from ..algorithms import disk_scheduling
from ..models.disk import (
    DiskSchedulingInput, DiskSchedulingResult,
    ComparisonRequest, ComparisonSummary
)

router = APIRouter(
    prefix="/disk",
    tags=["Disk Scheduling"]
)

@router.post("/schedule/run", response_model=DiskSchedulingResult)
async def run_disk_scheduling(data: DiskSchedulingInput):
    algo = data.algorithm.lower()
    requests = data.requests
    head = data.head_start
    max_cyl = data.max_cylinder
    direction = data.direction
    
    # Validation
    if any(r < 0 or r > max_cyl for r in requests):
        raise HTTPException(status_code=400, detail=f"Requests must be between 0 and {max_cyl}")
    if head < 0 or head > max_cyl:
        raise HTTPException(status_code=400, detail=f"Head position must be between 0 and {max_cyl}")

    if algo == "fcfs":
        return disk_scheduling.solve_fcfs(head, requests)
    elif algo == "sstf":
        return disk_scheduling.solve_sstf(head, requests)
    elif algo == "scan":
        return disk_scheduling.solve_scan(head, requests, max_cyl, direction)
    elif algo == "c-scan" or algo == "cscan":
        return disk_scheduling.solve_cscan(head, requests, max_cyl, direction)
    else:
        raise HTTPException(status_code=400, detail=f"Unknown algorithm: {algo}")

@router.post("/schedule/compare", response_model=list[ComparisonSummary])
async def compare_disk_scheduling(data: ComparisonRequest):
    results = []
    for algo in data.algorithms:
        algo_lower = algo.lower()
        res = None
        
        # Reuse logic
        if algo_lower == "fcfs":
            res = disk_scheduling.solve_fcfs(data.head_start, data.requests)
        elif algo_lower == "sstf":
            res = disk_scheduling.solve_sstf(data.head_start, data.requests)
        elif algo_lower == "scan":
            res = disk_scheduling.solve_scan(data.head_start, data.requests, data.max_cylinder, data.direction)
        elif algo_lower == "c-scan" or algo_lower == "cscan":
            res = disk_scheduling.solve_cscan(data.head_start, data.requests, data.max_cylinder, data.direction)
            
        if res and res.comparison_summary:
            results.append(res.comparison_summary)
            
    return results
