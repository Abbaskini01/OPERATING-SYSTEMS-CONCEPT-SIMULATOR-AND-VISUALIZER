from typing import List, Dict, Set
from ..models.deadlock import (
    BankerInput, BankerResult, BankerStep,
    DetectionInput, DetectionResult, DetectionStep,
    RAGInput, RAGResult, RAGStep
)
import copy

# --- Banker's Algorithm ---
def solve_banker(data: BankerInput) -> BankerResult:
    allocation = data.allocation
    max_matrix = data.max_matrix
    available = data.available
    
    num_p = len(allocation)
    num_r = len(available)
    
    # Calculate Need
    need = [[max_matrix[i][j] - allocation[i][j] for j in range(num_r)] for i in range(num_p)]
    
    work = list(available)
    finish = [False] * num_p
    safe_sequence = []
    steps = []
    
    steps.append(BankerStep(
        step_id=0, process_id=None, work=list(work), finish=list(finish),
        safe_sequence=[], description="Initial State", is_safe=True
    ))
    
    count = 0
    while count < num_p:
        found = False
        for p in range(num_p):
            if not finish[p]:
                # Check if Need <= Work
                if all(need[p][j] <= work[j] for j in range(num_r)):
                    # Process can finish
                    work = [work[j] + allocation[p][j] for j in range(num_r)]
                    finish[p] = True
                    safe_sequence.append(p)
                    found = True
                    count += 1
                    
                    steps.append(BankerStep(
                        step_id=len(steps), process_id=p, work=list(work), finish=list(finish),
                        safe_sequence=list(safe_sequence), 
                        description=f"Process P{p} resources met. New Work: {work}",
                        is_safe=True
                    ))
                    break
        
        if not found:
            break
            
    is_safe = count == num_p
    
    if not is_safe:
        steps.append(BankerStep(
            step_id=len(steps), process_id=None, work=list(work), finish=list(finish),
            safe_sequence=list(safe_sequence), 
            description="System is in UNSAFE state. Deadlock possible.",
            is_safe=False
        ))
    else:
         steps.append(BankerStep(
            step_id=len(steps), process_id=None, work=list(work), finish=list(finish),
            safe_sequence=list(safe_sequence), 
            description="System is in SAFE state.",
            is_safe=True
        ))
        
    return BankerResult(steps=steps, is_safe=is_safe, safe_sequence=safe_sequence)

# --- Deadlock Detection ---
def detect_deadlock(data: DetectionInput) -> DetectionResult:
    allocation = data.allocation
    request = data.request_matrix
    available = data.available
    
    num_p = len(allocation)
    num_r = len(available)
    
    work = list(available)
    finish = [False] * num_p
    
    # Processes with 0 allocation are not deadlocked initially, but usually we treat them as finish=False unless they have no requests?
    # Standard algo: finish[i] = false if allocation[i] != 0, else true.
    # But here we assume all active processes are candidates.
    # Let's stick to: try to satisfy request <= work.
    
    # Actually, standard detection algo:
    # 1. Work = Available
    # 2. For i = 1..n, if Allocation[i] != 0, Finish[i] = False, else True.
    # 3. Find i such that Finish[i] == False and Request[i] <= Work.
    # 4. If found, Work += Allocation[i], Finish[i] = True, Go to 3.
    # 5. If not found, check Finish. If Finish[i] == False, then Deadlocked.
    
    for i in range(num_p):
        if all(allocation[i][j] == 0 for j in range(num_r)):
            finish[i] = True
        else:
            finish[i] = False
            
    steps = []
    steps.append(DetectionStep(
        step_id=0, process_id=None, work=list(work), finish=list(finish),
        deadlocked_processes=[], description="Initial State"
    ))
    
    while True:
        found = False
        for p in range(num_p):
            if not finish[p]:
                if all(request[p][j] <= work[j] for j in range(num_r)):
                    # Can proceed
                    work = [work[j] + allocation[p][j] for j in range(num_r)]
                    finish[p] = True
                    found = True
                    
                    steps.append(DetectionStep(
                        step_id=len(steps), process_id=p, work=list(work), finish=list(finish),
                        deadlocked_processes=[], 
                        description=f"Process P{p} request satisfied. Resources reclaimed."
                    ))
                    break
        if not found:
            break
            
    deadlocked = [i for i, f in enumerate(finish) if not f]
    is_deadlocked = len(deadlocked) > 0
    
    steps.append(DetectionStep(
        step_id=len(steps), process_id=None, work=list(work), finish=list(finish),
        deadlocked_processes=deadlocked, 
        description=f"Detection complete. Deadlocked: {deadlocked}" if is_deadlocked else "No deadlock detected."
    ))
    
    return DetectionResult(steps=steps, is_deadlocked=is_deadlocked, deadlocked_processes=deadlocked)

# --- RAG Cycle Detection ---
def analyze_rag(data: RAGInput) -> RAGResult:
    # Build adjacency list
    adj = {node.id: [] for node in data.nodes}
    for edge in data.edges:
        if edge.source in adj:
            adj[edge.source].append(edge.target)
            
    visited = set()
    recursion_stack = set()
    cycle_nodes = set()
    steps = []
    
    steps.append(RAGStep(
        step_id=0, highlighted_nodes=[], highlighted_edges=[],
        description="Graph built.", has_cycle=False
    ))
    
    def dfs(node, path_nodes, path_edges):
        visited.add(node)
        recursion_stack.add(node)
        path_nodes.append(node)
        
        steps.append(RAGStep(
            step_id=len(steps), 
            highlighted_nodes=list(path_nodes), 
            highlighted_edges=list(path_edges),
            description=f"Visiting {node}", has_cycle=False
        ))
        
        if node in adj:
            for neighbor in adj[node]:
                new_edge = {"source": node, "target": neighbor}
                if neighbor not in visited:
                    if dfs(neighbor, path_nodes, path_edges + [new_edge]):
                        return True
                elif neighbor in recursion_stack:
                    # Cycle found
                    cycle_nodes.add(neighbor) # Start of cycle
                    # Backtrack to find full cycle in path
                    steps.append(RAGStep(
                        step_id=len(steps), 
                        highlighted_nodes=list(path_nodes) + [neighbor], 
                        highlighted_edges=list(path_edges) + [new_edge],
                        description=f"Cycle detected involving {neighbor}!", has_cycle=True
                    ))
                    return True
                    
        recursion_stack.remove(node)
        path_nodes.pop()
        return False

    has_cycle = False
    for node in data.nodes:
        if node.id not in visited:
            if dfs(node.id, [], []):
                has_cycle = True
                break
                
    return RAGResult(steps=steps, has_cycle=has_cycle, cycle_nodes=list(cycle_nodes))
