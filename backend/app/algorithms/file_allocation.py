import math
from typing import List, Dict, Any
from ..models.filesystem import (
    AllocationResult, AllocationStep, DiskState, 
    DiskBlock, FragmentationStats, FileRequest
)

def init_disk(total_blocks: int, block_size_kb: int) -> DiskState:
    blocks = [DiskBlock(block_id=i) for i in range(total_blocks)]
    return DiskState(
        blocks=blocks,
        files={},
        block_size_kb=block_size_kb,
        total_blocks=total_blocks
    )

def calculate_fragmentation(disk: DiskState) -> FragmentationStats:
    total_free = 0
    max_contiguous = 0
    current_contiguous = 0
    internal_frag = 0
    
    for block in disk.blocks:
        if block.owner is None:
            total_free += 1
            current_contiguous += 1
        else:
            max_contiguous = max(max_contiguous, current_contiguous)
            current_contiguous = 0
            
    max_contiguous = max(max_contiguous, current_contiguous)
    
    # Internal fragmentation calculation requires file metadata
    # Assuming we store actual size in file metadata
    for fname, meta in disk.files.items():
        if 'internal_frag' in meta:
            internal_frag += meta['internal_frag']
            
    return FragmentationStats(
        internal_fragmentation_kb=internal_frag,
        external_fragmentation_kb=total_free * disk.block_size_kb if total_free > 0 else 0, # Simplified definition
        largest_contiguous_free_blocks=max_contiguous,
        total_free_blocks=total_free
    )

def solve_contiguous(input_data) -> AllocationResult:
    block_size = input_data.block_size_kb
    total_blocks = input_data.disk_size_kb // block_size
    disk = init_disk(total_blocks, block_size)
    steps = []
    failed = []
    strategy = input_data.options.get("allocationPolicy", "firstFit")
    
    for file in input_data.files:
        needed_blocks = math.ceil(file.size_kb / block_size)
        internal_frag = (needed_blocks * block_size) - file.size_kb
        
        # Find holes
        holes = []
        current_hole_start = -1
        current_hole_len = 0
        
        for i, block in enumerate(disk.blocks):
            if block.owner is None:
                if current_hole_start == -1:
                    current_hole_start = i
                current_hole_len += 1
            else:
                if current_hole_start != -1:
                    holes.append((current_hole_start, current_hole_len))
                    current_hole_start = -1
                    current_hole_len = 0
        if current_hole_start != -1:
            holes.append((current_hole_start, current_hole_len))
            
        # Select hole based on strategy
        selected_hole = None
        valid_holes = [h for h in holes if h[1] >= needed_blocks]
        
        if valid_holes:
            if strategy == "bestFit":
                selected_hole = min(valid_holes, key=lambda x: x[1])
            elif strategy == "worstFit":
                selected_hole = max(valid_holes, key=lambda x: x[1])
            else: # firstFit
                selected_hole = valid_holes[0]
                
        if selected_hole:
            start_block = selected_hole[0]
            allocated_indices = []
            for i in range(needed_blocks):
                idx = start_block + i
                disk.blocks[idx].owner = file.name
                allocated_indices.append(idx)
                
            disk.files[file.name] = {
                "start": start_block,
                "length": needed_blocks,
                "internal_frag": internal_frag
            }
            
            steps.append(AllocationStep(
                step_id=len(steps),
                action="allocate",
                file_name=file.name,
                blocks_allocated=allocated_indices,
                description=f"Allocated {file.name} ({file.size_kb}KB) at block {start_block} using {strategy}."
            ))
        else:
            failed.append(file.name)
            steps.append(AllocationStep(
                step_id=len(steps),
                action="fail",
                file_name=file.name,
                description=f"Failed to allocate {file.name}. Not enough contiguous space."
            ))
            
    return AllocationResult(
        steps=steps,
        final_disk_state=disk,
        fragmentation=calculate_fragmentation(disk),
        failed_files=failed
    )

def solve_linked(input_data) -> AllocationResult:
    block_size = input_data.block_size_kb
    total_blocks = input_data.disk_size_kb // block_size
    disk = init_disk(total_blocks, block_size)
    steps = []
    failed = []
    
    # Simple free list management (just linear scan for now)
    for file in input_data.files:
        needed_blocks = math.ceil(file.size_kb / block_size)
        internal_frag = (needed_blocks * block_size) - file.size_kb
        
        free_blocks = [b.block_id for b in disk.blocks if b.owner is None]
        
        if len(free_blocks) >= needed_blocks:
            allocated = []
            prev_block = None
            
            # Randomly pick blocks to simulate scattered allocation? 
            # Or just take first available. Let's take scattered to show linked nature.
            # For simulation, linear is fine, but let's skip every other if possible to show linking?
            # No, let's just take first available for simplicity, but linked doesn't require contiguous.
            
            indices = free_blocks[:needed_blocks]
            
            for i, idx in enumerate(indices):
                disk.blocks[idx].owner = file.name
                if prev_block is not None:
                    disk.blocks[prev_block].next_block = idx
                prev_block = idx
                allocated.append(idx)
                
            disk.blocks[indices[-1]].next_block = -1 # End of chain
            
            disk.files[file.name] = {
                "start": indices[0],
                "length": needed_blocks,
                "internal_frag": internal_frag,
                "blocks": indices
            }
            
            steps.append(AllocationStep(
                step_id=len(steps),
                action="allocate",
                file_name=file.name,
                blocks_allocated=allocated,
                description=f"Allocated {file.name} ({file.size_kb}KB) in linked blocks: {allocated}."
            ))
        else:
            failed.append(file.name)
            steps.append(AllocationStep(
                step_id=len(steps),
                action="fail",
                file_name=file.name,
                description=f"Failed to allocate {file.name}. Not enough free blocks."
            ))
            
    return AllocationResult(
        steps=steps,
        final_disk_state=disk,
        fragmentation=calculate_fragmentation(disk),
        failed_files=failed
    )

def solve_indexed(input_data) -> AllocationResult:
    block_size = input_data.block_size_kb
    total_blocks = input_data.disk_size_kb // block_size
    disk = init_disk(total_blocks, block_size)
    steps = []
    failed = []
    
    for file in input_data.files:
        needed_blocks = math.ceil(file.size_kb / block_size)
        internal_frag = (needed_blocks * block_size) - file.size_kb
        
        # Need 1 index block + data blocks
        total_needed = 1 + needed_blocks
        
        free_blocks = [b.block_id for b in disk.blocks if b.owner is None]
        
        if len(free_blocks) >= total_needed:
            # Pick index block (randomly or first)
            index_block_idx = free_blocks[0]
            data_block_indices = free_blocks[1:total_needed]
            
            # Setup index block
            disk.blocks[index_block_idx].owner = file.name
            disk.blocks[index_block_idx].is_index_block = True
            disk.blocks[index_block_idx].index_pointers = data_block_indices
            
            # Setup data blocks
            for idx in data_block_indices:
                disk.blocks[idx].owner = file.name
                
            disk.files[file.name] = {
                "index_block": index_block_idx,
                "length": needed_blocks,
                "internal_frag": internal_frag,
                "blocks": data_block_indices
            }
            
            steps.append(AllocationStep(
                step_id=len(steps),
                action="allocate",
                file_name=file.name,
                blocks_allocated=[index_block_idx] + data_block_indices,
                description=f"Allocated {file.name}. Index block: {index_block_idx}. Data blocks: {data_block_indices}."
            ))
        else:
            failed.append(file.name)
            steps.append(AllocationStep(
                step_id=len(steps),
                action="fail",
                file_name=file.name,
                description=f"Failed to allocate {file.name}. Not enough free blocks (need {total_needed})."
            ))
            
    return AllocationResult(
        steps=steps,
        final_disk_state=disk,
        fragmentation=calculate_fragmentation(disk),
        failed_files=failed
    )
