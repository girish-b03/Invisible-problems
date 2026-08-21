"""
Human-in-the-Loop Community Verification API.
Allows auditors to Confirm, Reject, Edit, and Resolve AI-observed barriers.
"""

from fastapi import APIRouter, HTTPException, Body
from typing import Dict, Any, Optional
from app.core.schemas import VerificationRequest, VerificationResponse, MapIssue
from app.data.storage import store

router = APIRouter(prefix="/api/verify", tags=["Verification"])


@router.post("", response_model=VerificationResponse)
async def submit_verification(req: VerificationRequest):
    """
    Submits user verification feedback for an AI detection.
    Transitions status to USER_CONFIRMED, USER_REJECTED, UNDER_REVIEW, or RESOLVED.
    """
    if req.action not in ["confirm", "reject", "edit", "report", "resolve"]:
        raise HTTPException(status_code=400, detail="Invalid verification action.")
    
    response = store.process_verification(req)
    return response


@router.post("/add-to-map", response_model=MapIssue)
async def add_detection_to_map(
    detection_payload: Dict[str, Any] = Body(...),
    latitude: Optional[float] = Body(None),
    longitude: Optional[float] = Body(None),
    address: Optional[str] = Body(None)
):
    """
    Adds a confirmed or AI-detected barrier to the community accessibility map.
    """
    issue = store.register_new_issue_from_detection(
        detection_data=detection_payload,
        latitude=latitude,
        longitude=longitude,
        address_label=address
    )
    return issue
