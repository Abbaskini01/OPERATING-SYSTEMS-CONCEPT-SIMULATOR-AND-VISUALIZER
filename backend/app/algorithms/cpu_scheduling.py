from typing import List
from ..models.cpu import Process, SchedulingResult, ProcessResult, GanttSlice

def solve_fcfs(processes: List[Process]) -> SchedulingResult:
    # Sort by arrival time
    sorted_processes = sorted(processes, key=lambda x: x.arrival_time)
    
    current_time = 0
    results = []
    gantt = []
    
    for p in sorted_processes:
        if current_time < p.arrival_time:
            current_time = p.arrival_time
            
        start = current_time
        end = start + p.burst_time
        
        gantt.append(GanttSlice(process_id=p.id, start=start, end=end))
        
        completion = end
        turnaround = completion - p.arrival_time
        waiting = turnaround - p.burst_time
        
        results.append(ProcessResult(
            **p.dict(),
            start_time=start,
            completion_time=completion,
            turnaround_time=turnaround,
            waiting_time=waiting
        ))
        
        current_time = end
        
    avg_wt = sum(r.waiting_time for r in results) / len(results) if results else 0
    avg_tat = sum(r.turnaround_time for r in results) / len(results) if results else 0
    
    return SchedulingResult(
        processes=results,
        gantt_chart=gantt,
        avg_waiting_time=avg_wt,
        avg_turnaround_time=avg_tat
    )

def solve_sjf(processes: List[Process]) -> SchedulingResult:
    # Non-preemptive SJF
    n = len(processes)
    completed = 0
    current_time = 0
    results = []
    gantt = []
    
    # Working copy
    pending = [p for p in processes]
    # To store results in order, we might need a map or just append
    
    # We need to track completion status
    is_completed = {p.id: False for p in processes}
    
    while completed < n:
        # Find available processes
        available = [p for p in pending if p.arrival_time <= current_time and not is_completed[p.id]]
        
        if not available:
            current_time += 1
            continue
            
        # Select process with shortest burst time
        shortest = min(available, key=lambda x: x.burst_time)
        
        start = current_time
        end = start + shortest.burst_time
        
        gantt.append(GanttSlice(process_id=shortest.id, start=start, end=end))
        
        completion = end
        turnaround = completion - shortest.arrival_time
        waiting = turnaround - shortest.burst_time
        
        results.append(ProcessResult(
            **shortest.dict(),
            start_time=start,
            completion_time=completion,
            turnaround_time=turnaround,
            waiting_time=waiting
        ))
        
        is_completed[shortest.id] = True
        completed += 1
        current_time = end
        
    avg_wt = sum(r.waiting_time for r in results) / len(results) if results else 0
    avg_tat = sum(r.turnaround_time for r in results) / len(results) if results else 0
    
    return SchedulingResult(
        processes=results,
        gantt_chart=gantt,
        avg_waiting_time=avg_wt,
        avg_turnaround_time=avg_tat
    )

def solve_srtf(processes: List[Process]) -> SchedulingResult:
    # Preemptive SJF
    n = len(processes)
    remaining_time = {p.id: p.burst_time for p in processes}
    current_time = 0
    completed = 0
    
    gantt = []
    last_process_id = None
    
    # Map to store final results
    final_results = {}
    
    while completed < n:
        # Get available processes
        available = [p for p in processes if p.arrival_time <= current_time and remaining_time[p.id] > 0]
        
        if not available:
            current_time += 1
            if last_process_id is not None:
                # Close previous gantt slice if gap
                pass 
            last_process_id = None
            continue
            
        # Select process with shortest remaining time
        shortest = min(available, key=lambda x: remaining_time[x.id])
        
        # Gantt chart logic: if process changes, record it
        if shortest.id != last_process_id:
            if last_process_id is not None:
                # Update end time of previous slice
                gantt[-1].end = current_time
            
            gantt.append(GanttSlice(process_id=shortest.id, start=current_time, end=current_time + 1))
            last_process_id = shortest.id
        else:
            # Extend current slice
            gantt[-1].end = current_time + 1
            
        remaining_time[shortest.id] -= 1
        current_time += 1
        
        if remaining_time[shortest.id] == 0:
            completed += 1
            completion = current_time
            turnaround = completion - shortest.arrival_time
            waiting = turnaround - shortest.burst_time
            
            final_results[shortest.id] = ProcessResult(
                **shortest.dict(),
                start_time=0, # Placeholder, complicated in preemptive
                completion_time=completion,
                turnaround_time=turnaround,
                waiting_time=waiting
            )
            
    # Convert map to list
    results = list(final_results.values())
    
    avg_wt = sum(r.waiting_time for r in results) / len(results) if results else 0
    avg_tat = sum(r.turnaround_time for r in results) / len(results) if results else 0
    
    return SchedulingResult(
        processes=results,
        gantt_chart=gantt,
        avg_waiting_time=avg_wt,
        avg_turnaround_time=avg_tat
    )

def solve_rr(processes: List[Process], quantum: int) -> SchedulingResult:
    # Round Robin
    # Sort by arrival
    queue = sorted(processes, key=lambda x: x.arrival_time)
    # But we need a ready queue that respects arrival
    # Let's use a simulation approach
    
    n = len(processes)
    remaining_time = {p.id: p.burst_time for p in processes}
    current_time = 0
    completed = 0
    
    ready_queue = []
    # Add initial processes
    # We need to manage arrival carefully
    
    # Sort processes by arrival to push them into ready queue
    arrivals = sorted(processes, key=lambda x: x.arrival_time)
    arrival_idx = 0
    
    gantt = []
    final_results = {}
    
    # Push processes arriving at time 0
    while arrival_idx < n and arrivals[arrival_idx].arrival_time <= current_time:
        ready_queue.append(arrivals[arrival_idx])
        arrival_idx += 1
        
    while completed < n:
        if not ready_queue:
            # Jump to next arrival
            if arrival_idx < n:
                current_time = arrivals[arrival_idx].arrival_time
                while arrival_idx < n and arrivals[arrival_idx].arrival_time <= current_time:
                    ready_queue.append(arrivals[arrival_idx])
                    arrival_idx += 1
            else:
                break # Should not happen if completed < n
                
        current_p = ready_queue.pop(0)
        
        exec_time = min(quantum, remaining_time[current_p.id])
        
        start = current_time
        end = start + exec_time
        
        gantt.append(GanttSlice(process_id=current_p.id, start=start, end=end))
        
        remaining_time[current_p.id] -= exec_time
        current_time = end
        
        # Check for new arrivals during this execution
        while arrival_idx < n and arrivals[arrival_idx].arrival_time <= current_time:
            ready_queue.append(arrivals[arrival_idx])
            arrival_idx += 1
            
        if remaining_time[current_p.id] > 0:
            ready_queue.append(current_p)
        else:
            completed += 1
            completion = current_time
            turnaround = completion - current_p.arrival_time
            waiting = turnaround - current_p.burst_time
            
            final_results[current_p.id] = ProcessResult(
                **current_p.dict(),
                start_time=0, # Placeholder
                completion_time=completion,
                turnaround_time=turnaround,
                waiting_time=waiting
            )
            
    results = list(final_results.values())
    avg_wt = sum(r.waiting_time for r in results) / len(results) if results else 0
    avg_tat = sum(r.turnaround_time for r in results) / len(results) if results else 0
    
    return SchedulingResult(
        processes=results,
        gantt_chart=gantt,
        avg_waiting_time=avg_wt,
        avg_turnaround_time=avg_tat
    )

def solve_priority(processes: List[Process]) -> SchedulingResult:
    # Non-preemptive Priority (Lower number = Higher priority)
    n = len(processes)
    completed = 0
    current_time = 0
    results = []
    gantt = []
    
    pending = [p for p in processes]
    is_completed = {p.id: False for p in processes}
    
    while completed < n:
        available = [p for p in pending if p.arrival_time <= current_time and not is_completed[p.id]]
        
        if not available:
            current_time += 1
            continue
            
        # Select process with highest priority (lowest value)
        highest_p = min(available, key=lambda x: x.priority)
        
        start = current_time
        end = start + highest_p.burst_time
        
        gantt.append(GanttSlice(process_id=highest_p.id, start=start, end=end))
        
        completion = end
        turnaround = completion - highest_p.arrival_time
        waiting = turnaround - highest_p.burst_time
        
        results.append(ProcessResult(
            **highest_p.dict(),
            start_time=start,
            completion_time=completion,
            turnaround_time=turnaround,
            waiting_time=waiting
        ))
        
        is_completed[highest_p.id] = True
        completed += 1
        current_time = end
        
    avg_wt = sum(r.waiting_time for r in results) / len(results) if results else 0
    avg_tat = sum(r.turnaround_time for r in results) / len(results) if results else 0
    
    return SchedulingResult(
        processes=results,
        gantt_chart=gantt,
        avg_waiting_time=avg_wt,
        avg_turnaround_time=avg_tat
    )
