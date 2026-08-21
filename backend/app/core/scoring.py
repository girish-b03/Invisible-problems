"""
Deterministic Scoring Engine for Invisible Problems.

Guarantees:
1. Purely mathematical calculation (LLMs do NOT arbitrarily decide scores).
2. Transparent deduction formula with confidence scaling.
3. Category-level breakdowns across 6 environmental domains.
4. Mandatory legal & observational disclaimers.
"""

from typing import List, Dict, Tuple
from app.core.schemas import (
    Detection,
    ObservationScore,
    CategoryScore,
    PenaltyRecord,
    SeverityLevel,
    ConfidenceLevel,
    IssueCategory
)

# Deterministic deduction points per severity level
SEVERITY_DEDUCTIONS: Dict[SeverityLevel, float] = {
    SeverityLevel.LOW: 6.0,
    SeverityLevel.MEDIUM: 14.0,
    SeverityLevel.HIGH: 24.0,
    SeverityLevel.CRITICAL: 38.0,
}

# Confidence multipliers
CONFIDENCE_MULTIPLIERS: Dict[ConfidenceLevel, float] = {
    ConfidenceLevel.HIGH: 1.0,     # >= 0.80
    ConfidenceLevel.MEDIUM: 0.7,   # 0.60 - 0.79
    ConfidenceLevel.LOW: 0.4,      # 0.40 - 0.59
}

CATEGORY_CONFIG = [
    {"id": "pathway", "name": "Pathway & Sidewalks", "enum": IssueCategory.PATHWAY},
    {"id": "entrance", "name": "Entrance & Thresholds", "enum": IssueCategory.ENTRANCE},
    {"id": "signage", "name": "Signage & Wayfinding", "enum": IssueCategory.SIGNAGE},
    {"id": "mobility", "name": "Mobility & Level Changes", "enum": IssueCategory.MOBILITY},
    {"id": "visual", "name": "Visual & Tactile Guidance", "enum": IssueCategory.VISUAL},
    {"id": "emergency_auditory", "name": "Emergency & Observable Indicators", "enum": IssueCategory.EMERGENCY_AUDITORY},
]


class AccessibilityScoringEngine:
    @staticmethod
    def get_confidence_multiplier(confidence: float) -> Tuple[ConfidenceLevel, float]:
        if confidence >= 0.80:
            return ConfidenceLevel.HIGH, CONFIDENCE_MULTIPLIERS[ConfidenceLevel.HIGH]
        elif confidence >= 0.60:
            return ConfidenceLevel.MEDIUM, CONFIDENCE_MULTIPLIERS[ConfidenceLevel.MEDIUM]
        else:
            return ConfidenceLevel.LOW, CONFIDENCE_MULTIPLIERS[ConfidenceLevel.LOW]

    @staticmethod
    def calculate_observation_score(detections: List[Detection]) -> ObservationScore:
        """
        Calculates the AI Accessibility Observation Score from detected barriers.
        Formula:
            Final Score = 100 - SUM( Severity_Weight * Confidence_Multiplier )
            Bounded strictly within [0, 100].
        """
        penalties_applied: List[PenaltyRecord] = []
        total_deduction = 0.0

        # Track deductions per category
        category_deductions: Dict[str, float] = {c["id"]: 0.0 for c in CATEGORY_CONFIG}
        category_issues_count: Dict[str, int] = {c["id"]: 0 for c in CATEGORY_CONFIG}

        for d in detections:
            base_deduction = SEVERITY_DEDUCTIONS.get(d.severity, 10.0)
            _, mult = AccessibilityScoringEngine.get_confidence_multiplier(d.confidence)
            effective_penalty = round(base_deduction * mult, 1)

            total_deduction += effective_penalty
            
            cat_id = d.category.value if hasattr(d.category, 'value') else str(d.category)
            if cat_id in category_deductions:
                category_deductions[cat_id] += effective_penalty * 1.5
                category_issues_count[cat_id] += 1

            penalties_applied.append(
                PenaltyRecord(
                    detection_id=d.id,
                    issue_title=d.title,
                    severity=d.severity.value if hasattr(d.severity, 'value') else str(d.severity),
                    confidence=round(d.confidence, 2),
                    raw_deduction=base_deduction,
                    effective_penalty=effective_penalty
                )
            )

        # Compute overall score bounded to 0-100
        overall_score = max(0, min(100, int(round(100.0 - total_deduction))))

        # Determine Tier
        if overall_score >= 88:
            rating_tier = "High Observable Accessibility"
        elif overall_score >= 68:
            rating_tier = "Moderate Observable Barriers"
        elif overall_score >= 45:
            rating_tier = "Significant Observable Barriers"
        else:
            rating_tier = "Severe Observable Barriers"

        # Build category score breakdown
        category_scores: List[CategoryScore] = []
        for cat in CATEGORY_CONFIG:
            cat_id = cat["id"]
            cat_ded = category_deductions[cat_id]
            cat_score = max(0, min(100, int(round(100.0 - cat_ded))))
            
            if cat_score >= 85:
                status = "Good"
            elif cat_score >= 60:
                status = "Noticeable Barriers"
            else:
                status = "Requires Verification"

            category_scores.append(
                CategoryScore(
                    category_id=cat_id,
                    category_name=cat["name"],
                    score=cat_score,
                    status=status,
                    issues_found=category_issues_count[cat_id]
                )
            )

        formula_text = (
            "Observation Score = 100 - Σ(BaseSeverityWeight × ConfidenceMultiplier). "
            "Severity Weights: Low=-6, Medium=-14, High=-24, Critical=-38. "
            "Confidence Multipliers: High(≥80%)=1.0, Med(60-79%)=0.7, Low(<60%)=0.4."
        )

        return ObservationScore(
            overall_score=overall_score,
            score_label="AI Accessibility Observation Score",
            rating_tier=rating_tier,
            disclaimer="Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
            category_scores=category_scores,
            penalties_applied=penalties_applied,
            formula_explanation=formula_text
        )


scoring_engine = AccessibilityScoringEngine()
