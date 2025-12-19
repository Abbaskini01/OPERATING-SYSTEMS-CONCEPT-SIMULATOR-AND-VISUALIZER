from pydantic import BaseModel
from typing import List, Optional

class Process(BaseModel):
    id: str
    arrival_time: int
    burst_time: int
    priority: int = 0  # Lower number means higher priority usually, but we'll define convention.

class GanttSlice(BaseModel):
    process_id: str
    start: int
    end: int

class ProcessResult(Process):
    start_time: int = 0
    completion_time: int = 0
    waiting_time: int = 0
    turnaround_time: int = 0

class SchedulingResult(BaseModel):
    processes: List[ProcessResult]
    gantt_chart: List[GanttSlice]
    avg_waiting_time: float
    avg_turnaround_time: float
