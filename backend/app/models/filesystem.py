from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class FileRequest(BaseModel):
    name: str
    size_kb: int

class DiskBlock(BaseModel):
    block_id: int
    owner: Optional[str] = None
    next_block: Optional[int] = None # For linked
    index_pointers: Optional[List[int]] = None # For indexed
    is_index_block: bool = False

class FragmentationStats(BaseModel):
    internal_fragmentation_kb: int
    external_fragmentation_kb: int
    largest_contiguous_free_blocks: int
    total_free_blocks: int

class AllocationStep(BaseModel):
    step_id: int
    action: str # "allocate", "fail", "compact"
    file_name: Optional[str] = None
    blocks_allocated: List[int] = []
    description: str

class DiskState(BaseModel):
    blocks: List[DiskBlock]
    files: Dict[str, Any] # Map filename to metadata (start block, length, etc.)
    block_size_kb: int
    total_blocks: int

class AllocationInput(BaseModel):
    algorithm: str # "contiguous", "linked", "indexed"
    disk_size_kb: int
    block_size_kb: int
    files: List[FileRequest]
    options: Optional[Dict[str, Any]] = {}

class AllocationResult(BaseModel):
    steps: List[AllocationStep]
    final_disk_state: DiskState
    fragmentation: FragmentationStats
    failed_files: List[str]
