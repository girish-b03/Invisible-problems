"""
Deterministic Accessibility Rules Engine for Invisible Problems.
Maps environmental visual patterns to standardized barrier types, affected personas,
uncertainty explanations, and remediation recommendations.
"""

from typing import Dict, Any, List, Optional
from app.core.schemas import (
    Detection,
    SeverityLevel,
    ConfidenceLevel,
    MeasurementReliability,
    IssueCategory
)

# Standardized Barrier Taxonomy
BARRIER_RULES: Dict[str, Dict[str, Any]] = {
    "stairs_no_ramp": {
        "title": "Staircase Without Visible Accessible Route",
        "category": IssueCategory.MOBILITY,
        "default_severity": SeverityLevel.HIGH,
        "affected_needs": ["wheelchair", "mobility_limitations", "elderly", "temporary_mobility"],
        "evidence_template": "Visible outdoor/indoor staircase with {step_count_desc} without an adjacent ramp or elevator visible in frame.",
        "recommendation": "Provide an accessible alternative ramp (gradient ≤1:12) or vertical platform lift alongside stairs.",
        "uncertainty_template": "An alternative accessible entrance may exist outside the field of view. Physical site inspection needed.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.APPROXIMATE,
    },
    "blocked_pathway": {
        "title": "Sidewalk / Pathway Obstruction",
        "category": IssueCategory.PATHWAY,
        "default_severity": SeverityLevel.HIGH,
        "affected_needs": ["wheelchair", "mobility_limitations", "blind_low_vision", "elderly"],
        "evidence_template": "Obstacle ({obstacle_desc}) occupies pedestrian travel corridor, restricting clear passage.",
        "recommendation": "Maintain a continuous, unobstructed pedestrian clear width of at least 36–48 inches (915–1220 mm).",
        "uncertainty_template": "Exact remaining clearance width cannot be verified from 2D image without reference calibration.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.APPROXIMATE,
    },
    "missing_curb_ramp": {
        "title": "Missing Curb Ramp / Abrupt Curb Transition",
        "category": IssueCategory.PATHWAY,
        "default_severity": SeverityLevel.HIGH,
        "affected_needs": ["wheelchair", "mobility_limitations", "elderly", "temporary_mobility"],
        "evidence_template": "Vertical curb edge without a flush transition or detectable curb cut at pedestrian crossing point.",
        "recommendation": "Install a curb ramp with flared sides and tactile ground surface indicators.",
        "uncertainty_template": "Curb height appears ~15–20cm; physical height measurement and slope gauge required.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.APPROXIMATE,
    },
    "steep_ramp": {
        "title": "Potentially Excessive Ramp Incline",
        "category": IssueCategory.MOBILITY,
        "default_severity": SeverityLevel.MEDIUM,
        "affected_needs": ["wheelchair", "mobility_limitations", "elderly"],
        "evidence_template": "Ramp incline visually appears steeper than standard 1:12 (8.33%) slope guidelines.",
        "recommendation": "Verify slope with digital inclinometer and install intermediate resting landings if necessary.",
        "uncertainty_template": "Camera perspective distortion prevents precise slope measurement without LiDAR or level tool.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.NOT_AVAILABLE,
    },
    "narrow_doorway": {
        "title": "Narrow Entrance / Doorway Clearance",
        "category": IssueCategory.ENTRANCE,
        "default_severity": SeverityLevel.HIGH,
        "affected_needs": ["wheelchair", "mobility_limitations", "temporary_mobility"],
        "evidence_template": "Door opening appears narrower than standard 32-inch (815 mm) clear opening width.",
        "recommendation": "Ensure minimum clear door opening width of 32 inches with automated or low-effort push openers.",
        "uncertainty_template": "Exact clear opening dimension requires direct tape measurement with door open 90 degrees.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.APPROXIMATE,
    },
    "no_tactile_paving": {
        "title": "Absence of Tactile Ground Surface Indicators",
        "category": IssueCategory.VISUAL,
        "default_severity": SeverityLevel.MEDIUM,
        "affected_needs": ["blind_low_vision", "elderly"],
        "evidence_template": "Platform/curb hazard transition lacks truncated dome tactile warning paving.",
        "recommendation": "Install high-contrast tactile warning surface indicators at sidewalk edges and transition zones.",
        "uncertainty_template": "Tactile paving may be covered by debris or surface contrast may appear low in current lighting.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.APPROXIMATE,
    },
    "obstructed_tactile_path": {
        "title": "Obstruction Over Tactile Guidance Path",
        "category": IssueCategory.VISUAL,
        "default_severity": SeverityLevel.HIGH,
        "affected_needs": ["blind_low_vision"],
        "evidence_template": "Object placed directly on or adjacent to directional tactile paving strip.",
        "recommendation": "Immediately relocate objects to maintain clear tactile guidance line.",
        "uncertainty_template": "Obstruction may be transient (e.g. temporary delivery or moving cart).",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.APPROXIMATE,
    },
    "low_contrast_signage": {
        "title": "Low Visual Contrast / Poorly Legible Signage",
        "category": IssueCategory.SIGNAGE,
        "default_severity": SeverityLevel.LOW,
        "affected_needs": ["blind_low_vision", "elderly"],
        "evidence_template": "Signage text displays low luminance contrast against background or glare.",
        "recommendation": "Upgrade signage to high-contrast sans-serif lettering (≥70% contrast ratio) with braille/raised characters.",
        "uncertainty_template": "Color contrast perception varies depending on ambient illumination and camera white balance.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.NOT_AVAILABLE,
    },
    "head_level_obstacle": {
        "title": "Protruding Head-Level / Cane-Undetectable Hazard",
        "category": IssueCategory.VISUAL,
        "default_severity": SeverityLevel.CRITICAL,
        "affected_needs": ["blind_low_vision"],
        "evidence_template": "Overhanging signboard/architectural element protruding into circulation path below 80 inches (2030 mm) height.",
        "recommendation": "Install cane-detectable barrier underneath or raise element to minimum 80-inch vertical clearance.",
        "uncertainty_template": "Vertical clearance height is estimated visually; tape measure verification required.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.APPROXIMATE,
    },
    "poor_lighting": {
        "title": "Low Illumination in Pedestrian Corridor",
        "category": IssueCategory.VISUAL,
        "default_severity": SeverityLevel.LOW,
        "affected_needs": ["blind_low_vision", "elderly"],
        "evidence_template": "Pedestrian pathway has low ambient lux levels with dark shadow zones.",
        "recommendation": "Install uniform LED pathway lighting (minimum 50–100 lux at ground surface).",
        "uncertainty_template": "Camera auto-exposure may alter apparent scene brightness. Lux meter measurement required.",
        "is_observable_concern_only": True,
        "reliability": MeasurementReliability.NOT_AVAILABLE,
    },
    "missing_visual_alarm_indicator": {
        "title": "Missing Visible Emergency Information Indicator",
        "category": IssueCategory.EMERGENCY_AUDITORY,
        "default_severity": SeverityLevel.MEDIUM,
        "affected_needs": ["deaf_hard_of_hearing"],
        "evidence_template": "Audible-only annunciator or lack of visible strobe / synchronized visual display near exit.",
        "recommendation": "Provide synchronized visual strobe alarms and electronic visual display messaging.",
        "uncertainty_template": "Visual emergency beacons may be present on unseen ceilings or walls. Human inspection required.",
        "is_observable_concern_only": True,
        "reliability": MeasurementReliability.NOT_AVAILABLE,
    },
    "uneven_pavement": {
        "title": "Uneven Surface / Tripping & Caster Hazard",
        "category": IssueCategory.PATHWAY,
        "default_severity": SeverityLevel.MEDIUM,
        "affected_needs": ["wheelchair", "mobility_limitations", "blind_low_vision", "elderly"],
        "evidence_template": "Cracked, buckled paving with vertical displacement >0.5 inches (13 mm).",
        "recommendation": "Grind down surface displacement or repave section flush with smooth slip-resistant finish.",
        "uncertainty_template": "Vertical lip height cannot be accurately measured from 2D photo.",
        "is_observable_concern_only": False,
        "reliability": MeasurementReliability.APPROXIMATE,
    }
}


class AccessibilityRulesEngine:
    @staticmethod
    def build_detection(
        rule_key: str,
        detection_id: str,
        confidence: float,
        box_2d: Optional[List[float]] = None,
        custom_evidence: Optional[str] = None,
        custom_severity: Optional[SeverityLevel] = None,
        measurement: Optional[str] = None
    ) -> Optional[Detection]:
        """Constructs a validated Detection object adhering to all safety rules."""
        if rule_key not in BARRIER_RULES:
            return None

        rule = BARRIER_RULES[rule_key]
        
        # Determine confidence level
        if confidence >= 0.80:
            conf_level = ConfidenceLevel.HIGH
        elif confidence >= 0.60:
            conf_level = ConfidenceLevel.MEDIUM
        else:
            conf_level = ConfidenceLevel.LOW

        severity = custom_severity or rule["default_severity"]
        evidence = custom_evidence or rule["evidence_template"].format(
            step_count_desc="multiple steps",
            obstacle_desc="unidentified physical item"
        )

        return Detection(
            id=detection_id,
            type=rule_key,
            title=rule["title"],
            category=rule["category"],
            confidence=round(confidence, 2),
            confidence_level=conf_level,
            severity=severity,
            box_2d=box_2d,
            evidence=evidence,
            affected_accessibility_needs=rule["affected_needs"],
            estimated_measurement=measurement,
            measurement_reliability=rule["reliability"],
            recommendation=rule["recommendation"],
            uncertainty_explanation=rule["uncertainty_template"],
            requires_human_verification=True,
            is_observable_concern_only=rule["is_observable_concern_only"]
        )


rules_engine = AccessibilityRulesEngine()
