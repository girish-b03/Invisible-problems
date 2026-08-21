"""
Unit tests for deterministic scoring engine.
Ensures math bounds, confidence scaling, and transparent deduction rules.
"""

import pytest
from app.core.schemas import (
    Detection,
    SeverityLevel,
    ConfidenceLevel,
    IssueCategory,
    MeasurementReliability
)
from app.core.scoring import scoring_engine


def test_perfect_score_when_no_detections():
    score_obj = scoring_engine.calculate_observation_score([])
    assert score_obj.overall_score == 100
    assert score_obj.rating_tier == "High Observable Accessibility"
    assert len(score_obj.penalties_applied) == 0
    for cat in score_obj.category_scores:
        assert cat.score == 100
        assert cat.status == "Good"


def test_severity_and_confidence_penalty_math():
    # 1 High severity detection (24 deduction) with High confidence (1.0 mult) -> 24 deduction -> 76 score
    d1 = Detection(
        id="det_test_1",
        type="blocked_pathway",
        title="Blocked Sidewalk",
        category=IssueCategory.PATHWAY,
        confidence=0.92,
        confidence_level=ConfidenceLevel.HIGH,
        severity=SeverityLevel.HIGH,
        evidence="Obstacle blocks path",
        affected_accessibility_needs=["wheelchair"],
        recommendation="Clear corridor",
        uncertainty_explanation="Visual estimate only",
        requires_human_verification=True
    )
    score_obj = scoring_engine.calculate_observation_score([d1])
    assert score_obj.overall_score == 76
    assert len(score_obj.penalties_applied) == 1
    assert score_obj.penalties_applied[0].effective_penalty == 24.0


def test_medium_confidence_scaling():
    # 1 Medium severity detection (14 deduction) with Medium confidence (0.7 mult) -> 9.8 deduction -> 90 score
    d2 = Detection(
        id="det_test_2",
        type="steep_ramp",
        title="Steep Ramp",
        category=IssueCategory.MOBILITY,
        confidence=0.70,
        confidence_level=ConfidenceLevel.MEDIUM,
        severity=SeverityLevel.MEDIUM,
        evidence="Incline looks steep",
        affected_accessibility_needs=["wheelchair"],
        recommendation="Check slope",
        uncertainty_explanation="Perspective distortion",
        requires_human_verification=True
    )
    score_obj = scoring_engine.calculate_observation_score([d2])
    assert score_obj.overall_score == 90
    assert score_obj.penalties_applied[0].effective_penalty == 9.8


def test_score_bounded_to_zero():
    # Multiple critical issues should not result in negative score
    critical_detections = [
        Detection(
            id=f"det_{i}",
            type="stairs_no_ramp",
            title=f"Critical Barrier {i}",
            category=IssueCategory.MOBILITY,
            confidence=0.98,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.CRITICAL,
            evidence="Massive flight of stairs",
            affected_accessibility_needs=["wheelchair"],
            recommendation="Add ramp",
            uncertainty_explanation="None",
            requires_human_verification=True
        )
        for i in range(5)
    ]
    score_obj = scoring_engine.calculate_observation_score(critical_detections)
    assert score_obj.overall_score == 0
    assert score_obj.rating_tier == "Severe Observable Barriers"
