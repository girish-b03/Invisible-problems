"""
Accessibility Map Data Endpoints for Invisible Problems.
Exposes pins and spatial query endpoints with privacy coordinate fuzzing.
"""

from fastapi import APIRouter, Query
from typing import List, Optional
from app.core.schemas import MapIssue
from app.data.storage import store

router = APIRouter(prefix="/api/map", tags=["Map Data"])


@router.get("/issues", response_model=List[MapIssue])
async def get_map_issues(
    status: Optional[str] = Query(None, description="Filter by AI_DETECTED, USER_CONFIRMED, RESOLVED")
):
    """
    Returns public accessibility issue markers.
    All coordinates are spatially fuzzed for contributor privacy protection.
    """
    return store.get_all_map_issues(status_filter=status)
