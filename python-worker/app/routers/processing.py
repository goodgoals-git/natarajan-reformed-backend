from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.core.path_resolver import PathResolver
from app.core.token_opt import TokenOptimizer

router = APIRouter(prefix="/internal", tags=["processing"])
resolver = PathResolver()

class PathPayload(BaseModel):
    raw_text_prompt: str
    existing_groups: List[str] = []

class OptimizePayload(BaseModel):
    messages: List[dict]
    max_characters: Optional[int] = 8000

@router.post("/parse-path")
async def parse_user_path(payload: PathPayload):
    try:
        analysis = resolver.analyze_intent(
            payload.raw_text_prompt, 
            payload.existing_groups
        )
        return analysis
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Regex parsing malfunction: {str(e)}")

@router.post("/optimize-payload")
async def optimize_payload(payload: OptimizePayload):
    try:
        optimized_text = TokenOptimizer.condense_history(
            payload.messages, 
            payload.max_characters
        )
        return {"optimized_context": optimized_text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Token compression failure: {str(e)}")