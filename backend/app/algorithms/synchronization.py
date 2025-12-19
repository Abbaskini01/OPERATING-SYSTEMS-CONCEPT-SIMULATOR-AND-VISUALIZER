import random
from typing import List
from ..models.sync import (
    PCState, PCStep, PCSimulationResult,
    RWState, RWStep, RWSimulationResult,
    DPState, DPStep, DPSimulationResult, PhilosopherState
)

# --- Producer Consumer Logic ---
def simulate_producer_consumer(buffer_size: int, num_steps: int) -> PCSimulationResult:
    buffer = [None] * buffer_size
    count = 0
    in_index = 0
    out_index = 0
    
    # Semaphores
    mutex = 1
    empty = buffer_size
    full = 0
    
    steps = []
    
    # Initial state
    steps.append(PCStep(
        step_id=0,
        state=PCState(
            buffer=list(buffer), buffer_size=buffer_size, count=count,
            mutex=mutex, empty=empty, full=full,
            producer_state="idle", consumer_state="idle", last_action="Initial State"
        ),
        description="Simulation started."
    ))
    
    for i in range(1, num_steps + 1):
        # Randomly decide to produce or consume
        # Bias towards producing if empty, consuming if full
        action = random.choice(["produce", "consume"])
        
        if count == 0: action = "produce"
        if count == buffer_size: action = "consume"
        
        description = ""
        p_state = "idle"
        c_state = "idle"
        
        if action == "produce":
            if empty > 0:
                # Start producing
                p_state = "producing"
                empty -= 1 # wait(empty)
                mutex -= 1 # wait(mutex)
                
                # Critical Section
                item = random.randint(1, 99)
                buffer[in_index] = item
                in_index = (in_index + 1) % buffer_size
                count += 1
                description = f"Producer produced item {item}."
                
                mutex += 1 # signal(mutex)
                full += 1 # signal(full)
            else:
                p_state = "waiting"
                description = "Producer tried to produce but buffer is FULL."
                
        else: # consume
            if full > 0:
                # Start consuming
                c_state = "consuming"
                full -= 1 # wait(full)
                mutex -= 1 # wait(mutex)
                
                # Critical Section
                item = buffer[out_index]
                buffer[out_index] = None
                out_index = (out_index + 1) % buffer_size
                count -= 1
                description = f"Consumer consumed item {item}."
                
                mutex += 1 # signal(mutex)
                empty += 1 # signal(empty)
            else:
                c_state = "waiting"
                description = "Consumer tried to consume but buffer is EMPTY."
        
        steps.append(PCStep(
            step_id=i,
            state=PCState(
                buffer=list(buffer), buffer_size=buffer_size, count=count,
                mutex=mutex, empty=empty, full=full,
                producer_state=p_state, consumer_state=c_state, last_action=description
            ),
            description=description
        ))
        
    return PCSimulationResult(steps=steps)

# --- Readers Writers Logic ---
def simulate_readers_writers(num_steps: int) -> RWSimulationResult:
    read_count = 0
    mutex = 1      # Protects read_count
    rw_mutex = 1   # Protects shared resource
    
    active_readers = 0
    active_writers = 0
    
    steps = []
    
    steps.append(RWStep(
        step_id=0,
        state=RWState(
            read_count=read_count, mutex=mutex, rw_mutex=rw_mutex,
            active_readers=active_readers, active_writers=active_writers,
            waiting_readers=0, waiting_writers=0, resource_state="idle", last_action="Initial State"
        ),
        description="Simulation started."
    ))
    
    # We need to track who is currently in CS to simulate leaving
    # Simple simulation: Randomly arrive or leave
    
    for i in range(1, num_steps + 1):
        # Actions: reader_arrive, reader_leave, writer_arrive, writer_leave
        # Valid actions depend on current state
        
        possible_actions = []
        if active_writers == 0:
            possible_actions.append("reader_arrive")
            if active_readers == 0:
                possible_actions.append("writer_arrive")
        
        if active_readers > 0:
            possible_actions.append("reader_leave")
            
        if active_writers > 0:
            possible_actions.append("writer_leave")
            
        # If blocked (e.g. writer wants to enter but readers are there), we can simulate "try_enter"
        # But for visualization, let's stick to successful state transitions or blocking attempts
        
        # Let's simplify: Randomly pick an intent
        intent = random.choice(["reader", "writer"])
        is_entry = random.choice([True, False]) # True = Arrive, False = Leave
        
        # Force entry if no one is active
        if active_readers == 0 and active_writers == 0:
            is_entry = True
            
        description = ""
        res_state = "idle"
        
        if active_writers > 0: res_state = "writing"
        elif active_readers > 0: res_state = "reading"
        
        if intent == "reader":
            if is_entry:
                # Reader tries to enter
                if active_writers == 0:
                    # Success
                    mutex -= 1 # wait(mutex)
                    read_count += 1
                    if read_count == 1:
                        rw_mutex -= 1 # wait(rw_mutex)
                    mutex += 1 # signal(mutex)
                    
                    active_readers += 1
                    description = "Reader entered."
                    res_state = "reading"
                else:
                    description = "Reader waiting (Writer active)."
            else:
                # Reader tries to leave
                if active_readers > 0:
                    mutex -= 1
                    read_count -= 1
                    if read_count == 0:
                        rw_mutex += 1 # signal(rw_mutex)
                    mutex += 1
                    
                    active_readers -= 1
                    description = "Reader left."
                    if active_readers == 0: res_state = "idle"
                else:
                    description = "No readers to leave."
                    
        else: # writer
            if is_entry:
                if active_readers == 0 and active_writers == 0:
                    rw_mutex -= 1
                    active_writers = 1
                    description = "Writer entered."
                    res_state = "writing"
                else:
                    description = "Writer waiting."
            else:
                if active_writers > 0:
                    rw_mutex += 1
                    active_writers = 0
                    description = "Writer left."
                    res_state = "idle"
                else:
                    description = "No writer to leave."

        steps.append(RWStep(
            step_id=i,
            state=RWState(
                read_count=read_count, mutex=mutex, rw_mutex=rw_mutex,
                active_readers=active_readers, active_writers=active_writers,
                waiting_readers=0, waiting_writers=0, # Simplified
                resource_state=res_state, last_action=description
            ),
            description=description
        ))
        
    return RWSimulationResult(steps=steps)

# --- Dining Philosophers Logic ---
def simulate_dining_philosophers(num_philosophers: int, num_steps: int) -> DPSimulationResult:
    # 0: Thinking, 1: Hungry, 2: Eating
    philosophers = [{"id": i, "status": "thinking", "has_left": False, "has_right": False} for i in range(num_philosophers)]
    forks = [True] * num_philosophers # True = Available
    
    steps = []
    
    def get_p_states():
        return [PhilosopherState(
            id=p["id"], status=p["status"], 
            has_left_fork=p["has_left"], has_right_fork=p["has_right"]
        ) for p in philosophers]

    steps.append(DPStep(
        step_id=0,
        state=DPState(philosophers=get_p_states(), forks=list(forks), last_action="Initial State"),
        description="Simulation started."
    ))
    
    for i in range(1, num_steps + 1):
        # Pick a random philosopher
        pid = random.randint(0, num_philosophers - 1)
        p = philosophers[pid]
        
        left_fork_idx = pid
        right_fork_idx = (pid + 1) % num_philosophers
        
        description = ""
        
        if p["status"] == "thinking":
            # Become hungry
            p["status"] = "hungry"
            description = f"Philosopher {pid} is hungry."
            
        elif p["status"] == "hungry":
            # Try to eat
            # Need both forks
            if forks[left_fork_idx] and forks[right_fork_idx]:
                forks[left_fork_idx] = False
                forks[right_fork_idx] = False
                p["has_left"] = True
                p["has_right"] = True
                p["status"] = "eating"
                description = f"Philosopher {pid} picked up forks and started eating."
            else:
                description = f"Philosopher {pid} is waiting for forks."
                
        elif p["status"] == "eating":
            # Finish eating
            forks[left_fork_idx] = True
            forks[right_fork_idx] = True
            p["has_left"] = False
            p["has_right"] = False
            p["status"] = "thinking"
            description = f"Philosopher {pid} finished eating and put down forks."
            
        steps.append(DPStep(
            step_id=i,
            state=DPState(philosophers=get_p_states(), forks=list(forks), last_action=description),
            description=description
        ))
        
    return DPSimulationResult(steps=steps)
