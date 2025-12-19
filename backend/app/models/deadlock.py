from pydantic import BaseModel
from typing import List, Optional, Dict, Any

# --- Banker's Algorithm Models ---
class BankerInput(BaseModel):
    allocation: List[List[int]]
    max_matrix: List[List[int]]
    available: List[int]

class BankerStep(BaseModel):
    step_id: int
    process_id: Optional[int]
    work: List[int]
    finish: List[bool]
    safe_sequence: List[int]
    description: str
    is_safe: bool

class BankerResult(BaseModel):
    steps: List[BankerStep]
    is_safe: bool
    safe_sequence: List[int]

# --- Deadlock Detection Models ---
class DetectionInput(BaseModel):
    allocation: List[List[int]]
    request_matrix: List[List[int]]
    available: List[int]

class DetectionStep(BaseModel):
    step_id: int
    process_id: Optional[int]
    work: List[int]
    finish: List[bool]
    deadlocked_processes: List[int]
    description: str

class DetectionResult(BaseModel):
    steps: List[DetectionStep]
    is_deadlocked: bool
    deadlocked_processes: List[int]

# --- RAG Models ---
class RAGNode(BaseModel):
    id: str
    type: str # "process" or "resource"
    
class RAGEdge(BaseModel):
    source: str
    target: str
    
class RAGInput(BaseModel):
    nodes: List[RAGNode]
    edges: List[RAGEdge]

class RAGStep(BaseModel):
    step_id: int
    highlighted_nodes: List[str]
    highlighted_edges: List[Dict[str, str]] # List of {source, target}
    description: str
    has_cycle: bool

class RAGResult(BaseModel):
    steps: List[RAGStep]
    has_cycle: bool
    cycle_nodes: List[str]
