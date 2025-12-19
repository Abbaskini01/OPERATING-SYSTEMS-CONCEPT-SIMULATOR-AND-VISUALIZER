from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class PageReplacementInput(BaseModel):
    algorithm: str
    frames: int
    reference_string: List[int]
    options: Optional[Dict[str, Any]] = {}

class PageReplacementStep(BaseModel):
    step_id: int
    current_reference: int
    frames_state: List[Optional[int]]
    fault: bool
    replaced_page: Optional[int]
    pointer_index: Optional[int] = None # For Clock algorithm
    description: str

class ComparisonSummary(BaseModel):
    algorithm: str
    frames: int
    faults: int
    hit_ratio: float

class PageReplacementResult(BaseModel):
    steps: List[PageReplacementStep]
    total_faults: int
    fault_timeline: List[bool] # True if fault, False if hit
    comparison_summary: Optional[ComparisonSummary] = None

class ComparisonRequest(BaseModel):
    algorithms: List[str]
    frames: int
    reference_string: List[int]

class ComparisonResult(BaseModel):
    results: List[ComparisonSummary]
