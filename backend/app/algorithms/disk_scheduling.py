from typing import List, Optional
from ..models.disk import (
    DiskSchedulingResult, DiskSchedulingStep, ComparisonSummary
)

def create_result(algo_name: str, head_start: int, steps_data: List[tuple], requests_count: int) -> DiskSchedulingResult:
    steps = []
    timeline = [head_start]
    total_seek = 0
    service_order = []
    
    current_seek = 0
    for i, (to_cyl, serviced) in enumerate(steps_data):
        from_cyl = timeline[-1]
        dist = abs(to_cyl - from_cyl)
        current_seek += dist
        
        steps.append(DiskSchedulingStep(
            step_id=i,
            from_cylinder=from_cyl,
            to_cylinder=to_cyl,
            movement_distance=dist,
            serviced_request=serviced,
            head_position_after=to_cyl,
            cumulative_seek=current_seek,
            description=f"Moved from {from_cyl} to {to_cyl} (dist: {dist})" + (f", serviced {serviced}" if serviced is not None else "")
        ))
        timeline.append(to_cyl)
        if serviced is not None:
            service_order.append(serviced)
            
    total_seek = current_seek
    avg_seek = total_seek / requests_count if requests_count > 0 else 0
    
    return DiskSchedulingResult(
        steps=steps,
        head_timeline=timeline,
        total_seek_distance=total_seek,
        average_seek_per_request=avg_seek,
        service_order=service_order,
        comparison_summary=ComparisonSummary(
            algorithm=algo_name, total_seek=total_seek, avg_seek=avg_seek
        )
    )

def solve_fcfs(head: int, requests: List[int]) -> DiskSchedulingResult:
    steps_data = []
    for req in requests:
        steps_data.append((req, req))
    return create_result("FCFS", head, steps_data, len(requests))

def solve_sstf(head: int, requests: List[int]) -> DiskSchedulingResult:
    pending = list(requests)
    current_head = head
    steps_data = []
    
    while pending:
        # Find nearest request
        nearest = min(pending, key=lambda x: abs(x - current_head))
        steps_data.append((nearest, nearest))
        current_head = nearest
        pending.remove(nearest)
        
    return create_result("SSTF", head, steps_data, len(requests))

def solve_scan(head: int, requests: List[int], max_cyl: int, direction: str) -> DiskSchedulingResult:
    left = sorted([r for r in requests if r < head])
    right = sorted([r for r in requests if r >= head])
    
    steps_data = []
    
    if direction == "left":
        # Move left: head -> ... -> min(left) -> 0 -> min(right) -> ...
        # Actually standard SCAN goes to 0 if needed
        
        # Service left requests in descending order
        for r in reversed(left):
            steps_data.append((r, r))
            
        # If there are requests on the right, we must hit 0 then reverse
        if right:
            if steps_data and steps_data[-1][0] != 0:
                 steps_data.append((0, None)) # Go to 0, no service
            elif not steps_data and head != 0:
                 steps_data.append((0, None))
                 
            for r in right:
                steps_data.append((r, r))
    else:
        # Move right: head -> ... -> max(right) -> max_cyl -> max(left) -> ...
        for r in right:
            steps_data.append((r, r))
            
        if left:
            if steps_data and steps_data[-1][0] != max_cyl:
                steps_data.append((max_cyl, None)) # Go to end
            elif not steps_data and head != max_cyl:
                steps_data.append((max_cyl, None))
                
            for r in reversed(left):
                steps_data.append((r, r))
                
    return create_result("SCAN", head, steps_data, len(requests))

def solve_cscan(head: int, requests: List[int], max_cyl: int, direction: str) -> DiskSchedulingResult:
    left = sorted([r for r in requests if r < head])
    right = sorted([r for r in requests if r >= head])
    
    steps_data = []
    
    if direction == "left":
        # C-SCAN Left: head -> 0 -> max_cyl -> rightmost
        # Service left in descending
        for r in reversed(left):
            steps_data.append((r, r))
            
        if right:
            # Go to 0
            if steps_data and steps_data[-1][0] != 0:
                steps_data.append((0, None))
            elif not steps_data and head != 0:
                steps_data.append((0, None))
                
            # Jump to max_cyl
            steps_data.append((max_cyl, None))
            
            # Service right in descending
            for r in reversed(right):
                steps_data.append((r, r))
    else:
        # C-SCAN Right: head -> max_cyl -> 0 -> leftmost
        # Service right in ascending
        for r in right:
            steps_data.append((r, r))
            
        if left:
            # Go to max_cyl
            if steps_data and steps_data[-1][0] != max_cyl:
                steps_data.append((max_cyl, None))
            elif not steps_data and head != max_cyl:
                steps_data.append((max_cyl, None))
                
            # Jump to 0
            steps_data.append((0, None))
            
            # Service left in ascending
            for r in left:
                steps_data.append((r, r))
                
    return create_result("C-SCAN", head, steps_data, len(requests))
