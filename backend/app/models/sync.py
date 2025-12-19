from pydantic import BaseModel
from typing import List, Optional, Dict, Any

# --- Producer Consumer Models ---
class PCState(BaseModel):
    buffer: List[Optional[int]]
    buffer_size: int
    count: int
    mutex: int
    empty: int
    full: int
    producer_state: str  # "producing", "waiting", "idle"
    consumer_state: str  # "consuming", "waiting", "idle"
    last_action: str

class PCStep(BaseModel):
    step_id: int
    state: PCState
    description: str

class PCSimulationResult(BaseModel):
    steps: List[PCStep]

# --- Readers Writers Models ---
class RWState(BaseModel):
    read_count: int
    mutex: int  # Protects read_count
    rw_mutex: int  # Protects shared resource
    active_readers: int
    active_writers: int
    waiting_readers: int
    waiting_writers: int
    resource_state: str # "idle", "reading", "writing"
    last_action: str

class RWStep(BaseModel):
    step_id: int
    state: RWState
    description: str

class RWSimulationResult(BaseModel):
    steps: List[RWStep]

# --- Dining Philosophers Models ---
class PhilosopherState(BaseModel):
    id: int
    status: str  # "thinking", "hungry", "eating"
    has_left_fork: bool
    has_right_fork: bool

class DPState(BaseModel):
    philosophers: List[PhilosopherState]
    forks: List[bool]  # True if available, False if taken
    last_action: str

class DPStep(BaseModel):
    step_id: int
    state: DPState
    description: str

class DPSimulationResult(BaseModel):
    steps: List[DPStep]
