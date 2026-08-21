"""
Image and Video Analysis API Endpoints for Invisible Problems.
Enforces security, rate limits, size checks, and structured JSON output.
"""

from fastapi import APIRouter, UploadFile, File, Form, HTTPException, status
from typing import Optional
import io
from PIL import Image

from app.core.schemas import AnalysisResponse
from app.core.vision_engine import vision_engine
from app.core.prompt_shield import prompt_shield
from app.core.anonymizer import anonymizer

router = APIRouter(prefix="/api/analyze", tags=["Analysis"])

MAX_IMAGE_SIZE_BYTES = 15 * 1024 * 1024  # 15MB upload limit
ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic"]


@router.post("/image", response_model=AnalysisResponse)
async def analyze_image_upload(
    file: UploadFile = File(...),
    notes: Optional[str] = Form(None)
):
    """
    Analyzes an uploaded image for potential accessibility barriers.
    - Strips EXIF metadata.
    - Anonymizes faces and license plates.
    - Computes mathematical AI Accessibility Observation Score (0-100).
    - Protects against visual prompt injection.
    """
    # 1. Validate file size and content type
    if file.content_type and file.content_type.lower() not in ALLOWED_MIME_TYPES and "image" not in file.content_type.lower():
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail="Unsupported file format. Please upload JPEG, PNG, or WebP images."
        )

    raw_bytes = await file.read()
    if len(raw_bytes) > MAX_IMAGE_SIZE_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="File size exceeds maximum allowed 15MB limit."
        )

    if len(raw_bytes) < 100:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Corrupted or empty image file uploaded."
        )

    # 2. Sanitize filename and user input
    safe_filename = prompt_shield.sanitize_filename(file.filename or "upload.jpg")
    sanitized_notes, was_adversarial, _ = prompt_shield.inspect_visual_text_payload(notes or "")

    try:
        # Validate that image can be opened by PIL
        img_check = Image.open(io.BytesIO(raw_bytes))
        img_check.verify()
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or corrupted image format."
        )

    # 3. Execute vision analysis pipeline
    try:
        response = vision_engine.analyze_image_bytes(raw_bytes, simulated_context=sanitized_notes)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred during vision processing: {str(e)}"
        )


@router.post("/video-frame", response_model=AnalysisResponse)
async def analyze_video_frame(
    file: UploadFile = File(...),
    frame_index: Optional[int] = Form(0)
):
    """
    Analyzes a keyframe extracted from a short video recording.
    """
    raw_bytes = await file.read()
    if len(raw_bytes) > MAX_IMAGE_SIZE_BYTES:
        raise HTTPException(status_code=413, detail="Frame exceeds 15MB limit.")
    
    response = vision_engine.analyze_image_bytes(raw_bytes, simulated_context=f"video_frame_{frame_index}")
    return response


@router.post("/anonymize-preview")
async def preview_anonymization(file: UploadFile = File(...)):
    """
    Returns an instant privacy preview showing detected face & plate blurs.
    """
    raw_bytes = await file.read()
    clean_img, _ = anonymizer.strip_exif_and_sanitize(raw_bytes)
    anon_img, f_count, p_count = anonymizer.anonymize_image(clean_img)
    data_uri = anonymizer.image_to_base64_data_uri(anon_img)
    
    return {
        "faces_detected": f_count,
        "plates_detected": p_count,
        "anonymized_image_uri": data_uri,
        "privacy_status": "EXIF stripped, PII blurred"
    }
