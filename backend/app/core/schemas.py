"""
Data models and strict Pydantic schemas for Invisible Problems.
Ensures explainability, structured outputs, human-in-the-loop tracking,
and transparent uncertainty reporting.
"""

from enum import Enum
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field


class SeverityLevel(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class ConfidenceLevel(str, Enum):
    HIGH = "high"       # >= 0.80
    MEDIUM = "medium"   # 0.60 - 0.79
    LOW = "low"         # 0.40 - 0.59


class MeasurementReliability(str, Enum):
    VISUALLY_MEASURABLE = "visually_measurable"
    APPROXIMATE = "approximate"
    NOT_AVAILABLE = "not_available"


class IssueCategory(str, Enum):
    PATHWAY = "pathway"
    ENTRANCE = "entrance"
    SIGNAGE = "signage"
    MOBILITY = "mobility"
    VISUAL = "visual"
    EMERGENCY_AUDITORY = "emergency_auditory"


class VerificationStatus(str, Enum):
    AI_DETECTED = "AI_DETECTED"
    USER_CONFIRMED = "USER_CONFIRMED"
    USER_REJECTED = "USER_REJECTED"
    UNDER_REVIEW = "UNDER_REVIEW"
    RESOLVED = "RESOLVED"


class Detection(BaseModel):
    id: str = Field(..., description="Unique detection identifier")
    type: str = Field(..., description="Machine-readable barrier type code")
    title: str = Field(..., description="Human-readable barrier title")
    category: IssueCategory = Field(..., description="Category for score breakdown")
    confidence: float = Field(..., ge=0.0, le=1.0, description="Model confidence score")
    confidence_level: ConfidenceLevel = Field(..., description="Confidence tier: high, medium, low")
    severity: SeverityLevel = Field(..., description="Impact severity: low, medium, high, critical")
    box_2d: Optional[List[float]] = Field(
        None,
        description="Normalized bounding box [ymin, xmin, ymax, xmax] in 0-1000 scale"
    )
    evidence: str = Field(..., description="Observable factual evidence seen in the image")
    affected_accessibility_needs: List[str] = Field(
        ...,
        description="Affected persona groups (e.g. wheelchair, low vision, elderly)"
    )
    estimated_measurement: Optional[str] = Field(
        None,
        description="Optional visual estimate (e.g. '~3 steps (~50cm rise) without ramp')"
    )
    measurement_reliability: MeasurementReliability = Field(
        MeasurementReliability.NOT_AVAILABLE,
        description="Reliability of measurement"
    )
    recommendation: str = Field(..., description="Observable improvement suggestion")
    uncertainty_explanation: str = Field(
        ...,
        description="Explicit explanation of what cannot be determined without physical audit"
    )
    requires_human_verification: bool = Field(
        True,
        description="Flags that finding requires on-site human confirmation"
    )
    is_observable_concern_only: bool = Field(
        False,
        description="Set to true for auditory/lighting cues where visual analysis alone is speculative"
    )


class CategoryScore(BaseModel):
    category_id: str
    category_name: str
    score: int = Field(..., ge=0, le=100)
    status: str
    issues_found: int


class PenaltyRecord(BaseModel):
    detection_id: str
    issue_title: str
    severity: str
    confidence: float
    raw_deduction: float
    effective_penalty: float


class ObservationScore(BaseModel):
    overall_score: int = Field(..., ge=0, le=100, description="Overall 0-100 observation score")
    score_label: str = Field(
        "AI Accessibility Observation Score",
        description="Mandatory disclaimer label"
    )
    rating_tier: str = Field(..., description="Accessible Observation Tier (e.g. Highly Accessible, Moderate Barriers, Significant Barriers)")
    disclaimer: str = Field(
        "Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        description="Mandatory legal disclaimer"
    )
    category_scores: List[CategoryScore] = Field(default_factory=list)
    penalties_applied: List[PenaltyRecord] = Field(default_factory=list)
    formula_explanation: str = Field(
        ...,
        description="Transparent documentation of how the score was calculated"
    )


class ImageQualityReport(BaseModel):
    is_sufficient: bool = True
    blur_score: float = 100.0
    brightness_level: str = "optimal"  # optimal, too_dark, too_bright
    resolution: str = "1280x720"
    quality_notes: Optional[str] = None


class AnalysisResponse(BaseModel):
    scan_id: str
    timestamp: str
    image_quality: ImageQualityReport
    privacy_applied: bool = True
    exif_stripped: bool = True
    faces_anonymized_count: int = 0
    plates_anonymized_count: int = 0
    detections: List[Detection] = Field(default_factory=list)
    observation_score: ObservationScore
    model_provenance: Optional[Dict[str, Any]] = None
    privacy_notice: str = (
        "Faces and license plates have been automatically anonymized. EXIF metadata was removed. "
        "Images are processed in memory and never used to infer personal health or identity."
    )
    anonymized_image_data_uri: Optional[str] = None


class VerificationRequest(BaseModel):
    detection_id: str
    action: str = Field(..., description="'confirm', 'reject', 'edit', or 'report'")
    user_notes: Optional[str] = None
    edited_severity: Optional[SeverityLevel] = None
    edited_title: Optional[str] = None
    edited_measurement: Optional[str] = None
    is_resolved: Optional[bool] = False


class VerificationResponse(BaseModel):
    status: str
    detection_id: str
    verification_status: VerificationStatus
    confirmations_count: int
    rejections_count: int
    message: str


class MapLocation(BaseModel):
    latitude: float
    longitude: float
    is_approximate: bool = True
    fuzzed_precision: str = "~50m precision"


class MapIssue(BaseModel):
    issue_id: str
    title: str
    issue_type: str
    category: IssueCategory
    severity: SeverityLevel
    confidence: float
    status: VerificationStatus
    location: MapLocation
    address_label: str
    evidence: str
    recommendation: str
    affected_personas: List[str]
    timestamp: str
    confirmations: int = 0
    rejections: int = 0
    thumbnail_placeholder: Optional[str] = None


class DemoScenario(BaseModel):
    id: str
    title: str
    subtitle: str
    environment_type: str
    image_filename: str
    description: str
    key_features: List[str]
    response: AnalysisResponse
