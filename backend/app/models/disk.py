from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class DiskSchedulingInput(BaseModel):
    algorithm: str
    head_start: int
    requests: List[int]
    max_cylinder: Optional[int] = 199
    direction: Optional[str] = "right" # "left" or "right"
    options: Optional[Dict[str, Any]] = {}

class DiskSchedulingStep(BaseModel):
    step_id: int
    from_cylinder: int
    to_cylinder: int
    movement_distance: int
    serviced_request: Optional[int]
    head_position_after: int
    cumulative_seek: int
    description: str

class ComparisonSummary(BaseModel):
    algorithm: str
    total_seek: int
    avg_seek: float

class DiskSchedulingResult(BaseModel):
    steps: List[DiskSchedulingStep]
    head_timeline: List[int]
    total_seek_distance: int
    average_seek_per_request: float
    service_order: List[int]
    comparison_summary: Optional[ComparisonSummary] = None

class ComparisonRequest(BaseModel):
    algorithms: List[str]
    head_start: int
    requests: List[int]
    max_cylinder: Optional[int] = 199
    direction: Optional[str] = "right"
