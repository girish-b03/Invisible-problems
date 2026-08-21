"""
Demo Scenarios and Offline Sample Provider API.
Ensures zero-latency, fail-safe presentations during hackathon demos.
"""

from fastapi import APIRouter, HTTPException, Response
from typing import List
from app.core.schemas import DemoScenario
from app.data.demo_data import DEMO_SCENARIOS, DEMO_IMAGES_SVG

router = APIRouter(prefix="/api/demo", tags=["Demo Scenarios"])


@router.get("/scenarios", response_model=List[DemoScenario])
async def get_all_demo_scenarios():
    """Returns all 5 deterministic public accessibility demo environments."""
    return DEMO_SCENARIOS


@router.get("/scenarios/{scenario_id}", response_model=DemoScenario)
async def get_demo_scenario(scenario_id: str):
    """Returns a specific demo scenario by ID."""
    for s in DEMO_SCENARIOS:
        if s.id == scenario_id:
            return s
    raise HTTPException(status_code=404, detail="Demo scenario not found.")


@router.get("/image/{image_key}")
async def get_demo_image_svg(image_key: str):
    """Returns SVG vector markup for offline rendering of sample environments."""
    # Strip extension if passed
    key = image_key.replace(".svg", "").replace(".jpg", "").replace(".png", "")
    if key in DEMO_IMAGES_SVG:
        return Response(content=DEMO_IMAGES_SVG[key], media_type="image/svg+xml")
    raise HTTPException(status_code=404, detail="Demo image asset not found.")
