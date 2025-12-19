from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from ..algorithms import synchronization
from ..models.sync import PCSimulationResult, RWSimulationResult, DPSimulationResult

router = APIRouter(
    prefix="/sync",
    tags=["Process Synchronization"]
)

class PCRequest(BaseModel):
    buffer_size: int = 5
    steps: int = 20

class RWRequest(BaseModel):
    steps: int = 20

class DPRequest(BaseModel):
    philosophers: int = 5
    steps: int = 20

@router.post("/producer-consumer", response_model=PCSimulationResult)
async def solve_producer_consumer(request: PCRequest):
    return synchronization.simulate_producer_consumer(request.buffer_size, request.steps)

@router.post("/readers-writers", response_model=RWSimulationResult)
async def solve_readers_writers(request: RWRequest):
    return synchronization.simulate_readers_writers(request.steps)

@router.post("/dining-philosophers", response_model=DPSimulationResult)
async def solve_dining_philosophers(request: DPRequest):
    return synchronization.simulate_dining_philosophers(request.philosophers, request.steps)
