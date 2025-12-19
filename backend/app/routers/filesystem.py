from fastapi import APIRouter, HTTPException
from ..algorithms import file_allocation
from ..models.filesystem import (
    AllocationInput, AllocationResult
)

router = APIRouter(
    prefix="/filesystem",
    tags=["File Allocation"]
)

@router.post("/allocate/run", response_model=AllocationResult)
async def run_allocation(data: AllocationInput):
    algo = data.algorithm.lower()
    
    # Validation
    if data.disk_size_kb <= 0 or data.block_size_kb <= 0:
        raise HTTPException(status_code=400, detail="Invalid disk configuration")
    
    if algo == "contiguous":
        return file_allocation.solve_contiguous(data)
    elif algo == "linked":
        return file_allocation.solve_linked(data)
    elif algo == "indexed":
        return file_allocation.solve_indexed(data)
    else:
        raise HTTPException(status_code=400, detail=f"Unknown algorithm: {algo}")
