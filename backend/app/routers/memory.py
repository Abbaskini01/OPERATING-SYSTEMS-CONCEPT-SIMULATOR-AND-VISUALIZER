from fastapi import APIRouter, HTTPException
from ..algorithms import page_replacement
from ..models.memory import (
    PageReplacementInput, PageReplacementResult, 
    ComparisonRequest, ComparisonResult
)

router = APIRouter(
    prefix="/memory",
    tags=["Memory Management"]
)

@router.post("/page-replacement/run", response_model=PageReplacementResult)
async def run_page_replacement(data: PageReplacementInput):
    algo = data.algorithm.lower()
    if algo == "fifo":
        return page_replacement.solve_fifo(data.frames, data.reference_string)
    elif algo == "lru":
        return page_replacement.solve_lru(data.frames, data.reference_string)
    elif algo == "opt":
        return page_replacement.solve_opt(data.frames, data.reference_string)
    elif algo == "clock":
        return page_replacement.solve_clock(data.frames, data.reference_string)
    else:
        raise HTTPException(status_code=400, detail=f"Unknown algorithm: {algo}")

@router.post("/page-replacement/compare", response_model=ComparisonResult)
async def compare_page_replacement(data: ComparisonRequest):
    results = []
    for algo in data.algorithms:
        algo_lower = algo.lower()
        res = None
        if algo_lower == "fifo":
            res = page_replacement.solve_fifo(data.frames, data.reference_string)
        elif algo_lower == "lru":
            res = page_replacement.solve_lru(data.frames, data.reference_string)
        elif algo_lower == "opt":
            res = page_replacement.solve_opt(data.frames, data.reference_string)
        elif algo_lower == "clock":
            res = page_replacement.solve_clock(data.frames, data.reference_string)
            
        if res and res.comparison_summary:
            results.append(res.comparison_summary)
            
    return ComparisonResult(results=results)
