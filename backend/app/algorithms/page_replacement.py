from typing import List, Optional, Dict
from ..models.memory import (
    PageReplacementResult, PageReplacementStep, ComparisonSummary
)

def solve_fifo(frames_count: int, ref_string: List[int]) -> PageReplacementResult:
    frames = [None] * frames_count
    queue = [] # To track order of arrival
    faults = 0
    steps = []
    timeline = []
    
    for i, page in enumerate(ref_string):
        fault = False
        replaced = None
        
        if page not in frames:
            fault = True
            faults += 1
            
            if None in frames:
                # Empty slot available
                idx = frames.index(None)
                frames[idx] = page
                queue.append(page)
            else:
                # Replace oldest
                victim = queue.pop(0)
                idx = frames.index(victim)
                replaced = victim
                frames[idx] = page
                queue.append(page)
        
        steps.append(PageReplacementStep(
            step_id=i,
            current_reference=page,
            frames_state=list(frames),
            fault=fault,
            replaced_page=replaced,
            description=f"Page {page} {'caused fault' if fault else 'was a hit'}."
        ))
        timeline.append(fault)
        
    return PageReplacementResult(
        steps=steps,
        total_faults=faults,
        fault_timeline=timeline,
        comparison_summary=ComparisonSummary(
            algorithm="FIFO", frames=frames_count, faults=faults, 
            hit_ratio=1 - (faults/len(ref_string)) if ref_string else 0
        )
    )

def solve_lru(frames_count: int, ref_string: List[int]) -> PageReplacementResult:
    frames = [None] * frames_count
    usage_history = [] # List of pages, most recently used at end
    faults = 0
    steps = []
    timeline = []
    
    for i, page in enumerate(ref_string):
        fault = False
        replaced = None
        
        if page in frames:
            # Hit - update usage
            usage_history.remove(page)
            usage_history.append(page)
        else:
            # Miss
            fault = True
            faults += 1
            
            if None in frames:
                idx = frames.index(None)
                frames[idx] = page
                usage_history.append(page)
            else:
                # Replace LRU (first in usage_history that is in frames)
                # Actually usage_history contains all pages in frames in order
                victim = usage_history.pop(0)
                idx = frames.index(victim)
                replaced = victim
                frames[idx] = page
                usage_history.append(page)
                
        steps.append(PageReplacementStep(
            step_id=i,
            current_reference=page,
            frames_state=list(frames),
            fault=fault,
            replaced_page=replaced,
            description=f"Page {page} {'caused fault' if fault else 'was a hit'}."
        ))
        timeline.append(fault)
        
    return PageReplacementResult(
        steps=steps,
        total_faults=faults,
        fault_timeline=timeline,
        comparison_summary=ComparisonSummary(
            algorithm="LRU", frames=frames_count, faults=faults, 
            hit_ratio=1 - (faults/len(ref_string)) if ref_string else 0
        )
    )

def solve_opt(frames_count: int, ref_string: List[int]) -> PageReplacementResult:
    frames = [None] * frames_count
    faults = 0
    steps = []
    timeline = []
    
    for i, page in enumerate(ref_string):
        fault = False
        replaced = None
        
        if page not in frames:
            fault = True
            faults += 1
            
            if None in frames:
                idx = frames.index(None)
                frames[idx] = page
            else:
                # Find page that will not be used for longest time
                farthest_idx = -1
                victim_idx = -1
                
                for f_idx, f_page in enumerate(frames):
                    try:
                        # Find next occurrence
                        next_use = ref_string[i+1:].index(f_page)
                    except ValueError:
                        # Not used again
                        next_use = float('inf')
                    
                    if next_use > farthest_idx:
                        farthest_idx = next_use
                        victim_idx = f_idx
                
                replaced = frames[victim_idx]
                frames[victim_idx] = page
                
        steps.append(PageReplacementStep(
            step_id=i,
            current_reference=page,
            frames_state=list(frames),
            fault=fault,
            replaced_page=replaced,
            description=f"Page {page} {'caused fault' if fault else 'was a hit'}."
        ))
        timeline.append(fault)
        
    return PageReplacementResult(
        steps=steps,
        total_faults=faults,
        fault_timeline=timeline,
        comparison_summary=ComparisonSummary(
            algorithm="OPT", frames=frames_count, faults=faults, 
            hit_ratio=1 - (faults/len(ref_string)) if ref_string else 0
        )
    )

def solve_clock(frames_count: int, ref_string: List[int]) -> PageReplacementResult:
    frames = [None] * frames_count
    use_bit = [0] * frames_count
    pointer = 0
    faults = 0
    steps = []
    timeline = []
    
    for i, page in enumerate(ref_string):
        fault = False
        replaced = None
        
        if page in frames:
            # Hit
            idx = frames.index(page)
            use_bit[idx] = 1
        else:
            # Miss
            fault = True
            faults += 1
            
            while True:
                if frames[pointer] is None:
                    # Found empty slot
                    frames[pointer] = page
                    use_bit[pointer] = 1
                    pointer = (pointer + 1) % frames_count
                    break
                
                if use_bit[pointer] == 1:
                    use_bit[pointer] = 0
                    pointer = (pointer + 1) % frames_count
                else:
                    # Found victim
                    replaced = frames[pointer]
                    frames[pointer] = page
                    use_bit[pointer] = 1
                    pointer = (pointer + 1) % frames_count
                    break
                    
        steps.append(PageReplacementStep(
            step_id=i,
            current_reference=page,
            frames_state=list(frames),
            fault=fault,
            replaced_page=replaced,
            pointer_index=pointer,
            description=f"Page {page} {'caused fault' if fault else 'was a hit'}."
        ))
        timeline.append(fault)
        
    return PageReplacementResult(
        steps=steps,
        total_faults=faults,
        fault_timeline=timeline,
        comparison_summary=ComparisonSummary(
            algorithm="Clock", frames=frames_count, faults=faults, 
            hit_ratio=1 - (faults/len(ref_string)) if ref_string else 0
        )
    )
