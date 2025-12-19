from fastapi import APIRouter, HTTPException
from ..algorithms import deadlock
from ..models.deadlock import (
    BankerInput, BankerResult,
    DetectionInput, DetectionResult,
    RAGInput, RAGResult
)

router = APIRouter(
    prefix="/deadlock",
    tags=["Deadlock Handling"]
)

@router.post("/banker", response_model=BankerResult)
async def solve_banker(data: BankerInput):
    return deadlock.solve_banker(data)

@router.post("/detection", response_model=DetectionResult)
async def detect_deadlock(data: DetectionInput):
    return deadlock.detect_deadlock(data)

@router.post("/rag", response_model=RAGResult)
async def analyze_rag(data: RAGInput):
    return deadlock.analyze_rag(data)
