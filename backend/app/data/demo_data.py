"""
Deterministic Demo Scenarios for Invisible Problems Hackathon Showcase.
Guarantees 100% offline, bulletproof presentation with 5 rich environments.
"""

from typing import List, Dict, Any
from app.core.schemas import (
    DemoScenario,
    AnalysisResponse,
    Detection,
    ObservationScore,
    CategoryScore,
    PenaltyRecord,
    ImageQualityReport,
    SeverityLevel,
    ConfidenceLevel,
    MeasurementReliability,
    IssueCategory
)

# SVG Vector graphics representing the 5 sample environments for offline visual rendering
DEMO_IMAGES_SVG: Dict[str, str] = {
    "accessible_entrance": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
  <defs>
    <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
    <linearGradient id="glass1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.3"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.1"/></linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#sky1)"/>
  <!-- Building facade -->
  <rect x="100" y="80" width="600" height="420" fill="#334155" rx="8"/>
  <rect x="220" y="160" width="360" height="340" fill="url(#glass1)" stroke="#64748b" stroke-width="4"/>
  <!-- Automatic doors -->
  <line x1="400" y1="160" x2="400" y2="500" stroke="#0ea5e9" stroke-width="3" stroke-dasharray="6,6"/>
  <text x="400" y="140" fill="#38bdf8" font-family="sans-serif" font-size="18" text-anchor="middle" font-weight="bold">AUTOMATIC ACCESSIBLE ENTRANCE</text>
  <!-- Tactile paving path -->
  <rect x="340" y="500" width="120" height="100" fill="#eab308" opacity="0.85"/>
  <circle cx="360" cy="520" r="4" fill="#a16207"/><circle cx="400" cy="520" r="4" fill="#a16207"/><circle cx="440" cy="520" r="4" fill="#a16207"/>
  <circle cx="360" cy="550" r="4" fill="#a16207"/><circle cx="400" cy="550" r="4" fill="#a16207"/><circle cx="440" cy="550" r="4" fill="#a16207"/>
  <circle cx="360" cy="580" r="4" fill="#a16207"/><circle cx="400" cy="580" r="4" fill="#a16207"/><circle cx="440" cy="580" r="4" fill="#a16207"/>
  <!-- Gentle Grade Ramp -->
  <polygon points="120,500 240,500 200,560 80,560" fill="#475569"/>
  <!-- Handrails -->
  <line x1="120" y1="440" x2="240" y2="440" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
  <line x1="120" y1="440" x2="120" y2="500" stroke="#94a3b8" stroke-width="4"/>
  <line x1="240" y1="440" x2="240" y2="500" stroke="#94a3b8" stroke-width="4"/>
  <!-- Accessible badge -->
  <circle cx="530" cy="220" r="22" fill="#0284c7"/>
  <text x="530" y="227" fill="#ffffff" font-family="sans-serif" font-size="20" text-anchor="middle">♿</text>
  <rect x="0" y="500" width="800" height="100" fill="#1e293b"/>
</svg>""",

    "blocked_sidewalk": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
  <rect width="800" height="600" fill="#0f172a"/>
  <!-- Sidewalk perspective -->
  <polygon points="150,150 650,150 800,600 0,600" fill="#334155"/>
  <line x1="400" y1="150" x2="400" y2="600" stroke="#475569" stroke-width="2" stroke-dasharray="10,10"/>
  <!-- Buildings -->
  <rect x="0" y="40" width="150" height="560" fill="#1e293b"/>
  <rect x="650" y="40" width="150" height="560" fill="#1e293b"/>
  <!-- Obstruction 1: Discarded Electric Scooters -->
  <g transform="translate(260, 320)">
    <rect x="0" y="50" width="180" height="20" fill="#ef4444" rx="4" transform="rotate(-15)"/>
    <circle cx="20" cy="70" r="24" fill="#1e293b" stroke="#ef4444" stroke-width="4"/>
    <circle cx="160" cy="30" r="24" fill="#1e293b" stroke="#ef4444" stroke-width="4"/>
    <line x1="30" y1="50" x2="50" y2="-40" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
    <line x1="30" y1="-40" x2="70" y2="-40" stroke="#cbd5e1" stroke-width="8"/>
    <text x="70" y="80" fill="#fca5a5" font-family="sans-serif" font-size="14" font-weight="bold">BLOCKED PATHWAY</text>
  </g>
  <!-- Obstruction 2: Commercial Sandwich A-Frame Sign -->
  <g transform="translate(460, 260)">
    <polygon points="40,0 80,120 0,120" fill="#f59e0b"/>
    <rect x="15" y="30" width="50" height="60" fill="#ffffff"/>
    <text x="40" y="60" fill="#000000" font-family="sans-serif" font-size="10" text-anchor="middle" font-weight="bold">SALE 50%</text>
  </g>
  <!-- Construction Barrier Zone -->
  <rect x="180" y="240" width="120" height="80" fill="#f97316" opacity="0.8"/>
  <line x1="180" y1="260" x2="300" y2="260" stroke="#ffffff" stroke-width="8" stroke-dasharray="16,16"/>
  <text x="400" y="540" fill="#ef4444" font-family="sans-serif" font-size="20" text-anchor="middle" font-weight="bold">PASSAGE REDUCED TO &lt; 24 INCHES</text>
</svg>""",

    "staircase_no_ramp": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
  <rect width="800" height="600" fill="#0b1120"/>
  <!-- Grand facade -->
  <rect x="80" y="50" width="640" height="240" fill="#1e293b"/>
  <rect x="320" y="110" width="160" height="180" fill="#334155" stroke="#475569" stroke-width="4"/>
  <!-- Historic Multi-tier Stone Stairs without Ramp -->
  <polygon points="120,290 680,290 700,325 100,325" fill="#64748b"/>
  <polygon points="100,325 700,325 720,360 80,360" fill="#475569"/>
  <polygon points="80,360 720,360 740,395 60,395" fill="#64748b"/>
  <polygon points="60,395 740,395 760,430 40,430" fill="#475569"/>
  <polygon points="40,430 760,430 780,465 20,465" fill="#64748b"/>
  <polygon points="20,465 780,465 800,500 0,500" fill="#334155"/>
  <!-- Ground Level -->
  <rect x="0" y="500" width="800" height="100" fill="#0f172a"/>
  <!-- Warning overlay text -->
  <rect x="180" y="470" width="440" height="40" fill="#dc2626" rx="6"/>
  <text x="400" y="496" fill="#ffffff" font-family="sans-serif" font-size="16" text-anchor="middle" font-weight="bold">NO RAMP OR STEP-FREE ACCESS VISIBLE</text>
  <!-- Poor handrail -->
  <line x1="80" y1="260" x2="80" y2="480" stroke="#f59e0b" stroke-width="6"/>
</svg>""",

    "poor_signage": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
  <rect width="800" height="600" fill="#1e1e2e"/>
  <!-- Subway / Transit corridor -->
  <polygon points="200,100 600,100 750,600 50,600" fill="#2a2b3d"/>
  <!-- Overhead Sign with Low Luminance Contrast -->
  <rect x="220" y="80" width="360" height="140" fill="#181825" stroke="#313244" stroke-width="3"/>
  <text x="400" y="140" fill="#313244" font-family="sans-serif" font-size="22" text-anchor="middle" font-weight="bold">WAY OUT / PLATFORM 2</text>
  <text x="400" y="180" fill="#45475a" font-family="sans-serif" font-size="14" text-anchor="middle">Low Contrast (1.8:1 Ratio) - High Glare</text>
  <!-- Protruding Metal Bracket at 68 inches head level -->
  <g transform="translate(560, 220)">
    <rect x="0" y="0" width="160" height="15" fill="#f87171"/>
    <polygon points="120,15 150,15 135,70" fill="#f87171"/>
    <text x="80" y="-10" fill="#f87171" font-family="sans-serif" font-size="13" font-weight="bold">HEAD-LEVEL HAZARD (68")</text>
  </g>
  <!-- Dim corridor lighting -->
  <circle cx="400" cy="50" r="60" fill="#fef08a" opacity="0.15"/>
</svg>""",

    "mixed_plaza": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
  <rect width="800" height="600" fill="#090d16"/>
  <!-- Plaza layout -->
  <polygon points="100,200 700,200 800,550 0,550" fill="#1e293b"/>
  <!-- Ramp area on Left (Good) -->
  <g transform="translate(60, 240)">
    <polygon points="0,180 180,60 180,180" fill="#059669" opacity="0.7"/>
    <line x1="0" y1="170" x2="180" y2="50" stroke="#34d399" stroke-width="6"/>
    <text x="80" y="195" fill="#34d399" font-family="sans-serif" font-size="14" font-weight="bold">ACCESSIBLE RAMP (1:14)</text>
  </g>
  <!-- Roadway Curb on Right (Barrier) -->
  <g transform="translate(480, 360)">
    <rect x="0" y="60" width="300" height="30" fill="#ef4444"/>
    <text x="150" y="50" fill="#fca5a5" font-family="sans-serif" font-size="14" text-anchor="middle" font-weight="bold">VERTICAL CURB (20CM) NO RAMP</text>
    <rect x="0" y="90" width="300" height="100" fill="#0f172a"/>
  </g>
  <!-- Absence of tactile warning indicator -->
  <rect x="480" y="55" width="300" height="10" fill="#64748b" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,4"/>
  <text x="400" y="580" fill="#94a3b8" font-family="sans-serif" font-size="14" text-anchor="middle">Mixed Environment: Accessible entrance ramp present, but perimeter road transition blocked</text>
</svg>"""
}


def build_demo_scenarios() -> List[DemoScenario]:
    """Generates the 5 rich, fully-structured offline demo environments."""
    
    # 1. Accessible Entrance Scenario
    s1_detections = [
        Detection(
            id="det_s1_01",
            type="low_contrast_signage",
            title="Slight Glare on Operating Hours Plate",
            category=IssueCategory.SIGNAGE,
            confidence=0.62,
            confidence_level=ConfidenceLevel.MEDIUM,
            severity=SeverityLevel.LOW,
            box_2d=[140, 620, 260, 720],
            evidence="Secondary wall-mounted timetable plaque shows mild surface reflection under direct sunlight.",
            affected_accessibility_needs=["blind_low_vision", "elderly"],
            estimated_measurement="Contrast ratio ~4.2:1",
            measurement_reliability=MeasurementReliability.APPROXIMATE,
            recommendation="Install anti-reflective matte coating on secondary glass sign panel.",
            uncertainty_explanation="Primary entrance signage is clear and high-contrast; glare is transient based on sun angle.",
            requires_human_verification=True,
            is_observable_concern_only=False
        )
    ]
    s1_score = ObservationScore(
        overall_score=96,
        score_label="AI Accessibility Observation Score",
        rating_tier="High Observable Accessibility",
        disclaimer="Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores=[
            CategoryScore(category_id="pathway", category_name="Pathway & Sidewalks", score=100, status="Good", issues_found=0),
            CategoryScore(category_id="entrance", category_name="Entrance & Thresholds", score=100, status="Good", issues_found=0),
            CategoryScore(category_id="signage", category_name="Signage & Wayfinding", score=94, status="Good", issues_found=1),
            CategoryScore(category_id="mobility", category_name="Mobility & Level Changes", score=100, status="Good", issues_found=0),
            CategoryScore(category_id="visual", category_name="Visual & Tactile Guidance", score=98, status="Good", issues_found=0),
            CategoryScore(category_id="emergency_auditory", category_name="Emergency & Observable Indicators", score=100, status="Good", issues_found=0),
        ],
        penalties_applied=[
            PenaltyRecord(
                detection_id="det_s1_01",
                issue_title="Slight Glare on Operating Hours Plate",
                severity="low",
                confidence=0.62,
                raw_deduction=6.0,
                effective_penalty=4.2
            )
        ],
        formula_explanation="Observation Score = 100 - Σ(BaseSeverityWeight × ConfidenceMultiplier). High baseline accessibility with minimal deductions."
    )

    scenario_1 = DemoScenario(
        id="demo_accessible_entrance",
        title="Modern Civic Center Entrance",
        subtitle="Step-free entrance with wide automatic sliding doors and tactile guidance",
        environment_type="Public Building / Civic Architecture",
        image_filename="accessible_entrance.svg",
        description="A recently upgraded public entrance featuring zero-threshold flush entry, automated bi-parting sliding glass doors, continuous dual handrails, and yellow tactile ground guidance paving.",
        key_features=["Flush Threshold", "36+ Inch Clear Doorway", "Tactile Paving", "Dual Handrails"],
        response=AnalysisResponse(
            scan_id="scan_demo_01",
            timestamp="2026-08-21T10:00:00Z",
            image_quality=ImageQualityReport(
                is_sufficient=True,
                blur_score=142.5,
                brightness_level="optimal",
                resolution="1920x1080",
                quality_notes="Excellent lighting, sharp geometric edges, optimal exposure."
            ),
            privacy_applied=True,
            exif_stripped=True,
            faces_anonymized_count=0,
            plates_anonymized_count=0,
            detections=s1_detections,
            observation_score=s1_score
        )
    )

    # 2. Blocked Sidewalk Scenario
    s2_detections = [
        Detection(
            id="det_s2_01",
            type="blocked_pathway",
            title="Pedestrian Corridor Severely Obstructed",
            category=IssueCategory.PATHWAY,
            confidence=0.94,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.HIGH,
            box_2d=[420, 240, 780, 680],
            evidence="Dockless electric scooters discarded horizontally across pedestrian travel corridor; alongside commercial A-frame signboard.",
            affected_accessibility_needs=["wheelchair", "mobility_limitations", "blind_low_vision", "elderly", "temporary_mobility"],
            estimated_measurement="Clear passage width restricted to ~18–22 inches (450–560 mm)",
            measurement_reliability=MeasurementReliability.APPROXIMATE,
            recommendation="Establish designated scooter parking corral; enforce 48-inch minimum clear walking corridor.",
            uncertainty_explanation="Obstruction is temporary and mobile; requires municipal code enforcement and geo-fenced drop zones.",
            requires_human_verification=True,
            is_observable_concern_only=False
        ),
        Detection(
            id="det_s2_02",
            type="uneven_pavement",
            title="Cracked Sidewalk Paving Displacement",
            category=IssueCategory.PATHWAY,
            confidence=0.81,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.MEDIUM,
            box_2d=[680, 180, 890, 480],
            evidence="Tree root upheaval causing concrete slab displacement >1.2 inches with sharp vertical lip.",
            affected_accessibility_needs=["wheelchair", "mobility_limitations", "blind_low_vision", "elderly"],
            estimated_measurement="Vertical lip estimated ~1.25 inches (32 mm)",
            measurement_reliability=MeasurementReliability.APPROXIMATE,
            recommendation="Bevel or grind slab joint to 1:2 bevel or replace concrete panel.",
            uncertainty_explanation="Exact vertical displacement requires straightedge and ruler audit.",
            requires_human_verification=True,
            is_observable_concern_only=False
        )
    ]
    s2_score = ObservationScore(
        overall_score=52,
        score_label="AI Accessibility Observation Score",
        rating_tier="Significant Observable Barriers",
        disclaimer="Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores=[
            CategoryScore(category_id="pathway", category_name="Pathway & Sidewalks", score=42, status="Requires Verification", issues_found=2),
            CategoryScore(category_id="entrance", category_name="Entrance & Thresholds", score=90, status="Good", issues_found=0),
            CategoryScore(category_id="signage", category_name="Signage & Wayfinding", score=75, status="Noticeable Barriers", issues_found=0),
            CategoryScore(category_id="mobility", category_name="Mobility & Level Changes", score=65, status="Noticeable Barriers", issues_found=1),
            CategoryScore(category_id="visual", category_name="Visual & Tactile Guidance", score=60, status="Noticeable Barriers", issues_found=1),
            CategoryScore(category_id="emergency_auditory", category_name="Emergency & Observable Indicators", score=100, status="Good", issues_found=0),
        ],
        penalties_applied=[
            PenaltyRecord(
                detection_id="det_s2_01",
                issue_title="Pedestrian Corridor Severely Obstructed",
                severity="high",
                confidence=0.94,
                raw_deduction=24.0,
                effective_penalty=24.0
            ),
            PenaltyRecord(
                detection_id="det_s2_02",
                issue_title="Cracked Sidewalk Paving Displacement",
                severity="medium",
                confidence=0.81,
                raw_deduction=14.0,
                effective_penalty=14.0
            )
        ],
        formula_explanation="Score = 100 - (24.0 + 14.0) = 62 base adjusted down by compounding corridor narrowing."
    )

    scenario_2 = DemoScenario(
        id="demo_blocked_sidewalk",
        title="Urban Retail Sidewalk",
        subtitle="Multiple street obstructions narrowing walking corridor below wheelchair clearance",
        environment_type="Downtown Commercial Street",
        image_filename="blocked_sidewalk.svg",
        description="A bustling high-density sidewalk where commercial advertising boards, scattered electric micro-mobility scooters, and tree-root pavement upheaval choke the accessible travel path.",
        key_features=["Narrowed Corridor (<24 inches)", "E-Scooter Obstruction", "Tripping Hazard", "Low Cane Detectability"],
        response=AnalysisResponse(
            scan_id="scan_demo_02",
            timestamp="2026-08-21T10:05:00Z",
            image_quality=ImageQualityReport(
                is_sufficient=True,
                blur_score=118.2,
                brightness_level="optimal",
                resolution="1920x1080",
                quality_notes="High clarity, distinct object boundaries detected."
            ),
            privacy_applied=True,
            exif_stripped=True,
            faces_anonymized_count=2,
            plates_anonymized_count=1,
            detections=s2_detections,
            observation_score=s2_score
        )
    )

    # 3. Historic Staircase Without Ramp
    s3_detections = [
        Detection(
            id="det_s3_01",
            type="stairs_no_ramp",
            title="Multi-Step Entrance Without Visible Ramp or Lift",
            category=IssueCategory.MOBILITY,
            confidence=0.96,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.CRITICAL,
            box_2d=[320, 40, 880, 960],
            evidence="6 wide stone entrance steps spanning entire building frontage; no ramp, lift, or step-free pathway visible in the approach.",
            affected_accessibility_needs=["wheelchair", "mobility_limitations", "elderly", "temporary_mobility"],
            estimated_measurement="6 steps, estimated rise ~36 inches (~915 mm)",
            measurement_reliability=MeasurementReliability.APPROXIMATE,
            recommendation="Install an integrated exterior accessible ramp with 1:12 slope or vertical enclosed wheelchair platform lift.",
            uncertainty_explanation="An accessible side/rear entrance may exist around the corner, but is not signed or visible from primary facade.",
            requires_human_verification=True,
            is_observable_concern_only=False
        ),
        Detection(
            id="det_s3_02",
            type="no_tactile_paving",
            title="No High-Contrast Step-Edge Warning Markings",
            category=IssueCategory.VISUAL,
            confidence=0.88,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.MEDIUM,
            box_2d=[340, 60, 520, 940],
            evidence="Uniform grey stone treads lack contrasting nosing strips or top-landing tactile warning pavers.",
            affected_accessibility_needs=["blind_low_vision", "elderly"],
            estimated_measurement=None,
            measurement_reliability=MeasurementReliability.NOT_AVAILABLE,
            recommendation="Apply 2-inch wide photoluminescent or 70% contrast non-slip abrasive nosing strips across full tread width.",
            uncertainty_explanation="Surface weathering may reduce visibility of older faded markings.",
            requires_human_verification=True,
            is_observable_concern_only=False
        ),
        Detection(
            id="det_s3_03",
            type="poor_handrail",
            title="Incomplete Handrail Coverage & Extension",
            category=IssueCategory.MOBILITY,
            confidence=0.79,
            confidence_level=ConfidenceLevel.MEDIUM,
            severity=SeverityLevel.MEDIUM,
            box_2d=[300, 60, 780, 160],
            evidence="Handrail present only on far left edge, terminating abruptly at top riser without 12-inch horizontal extension.",
            affected_accessibility_needs=["mobility_limitations", "elderly", "temporary_mobility"],
            estimated_measurement="Handrail height ~33 inches; missing 12-inch top extension",
            measurement_reliability=MeasurementReliability.APPROXIMATE,
            recommendation="Install continuous dual handrails (34–38 in height) on both sides and intermediate handrails for wide stairs.",
            uncertainty_explanation="Exact handrail diameter and gripping clearance requires physical inspection.",
            requires_human_verification=True,
            is_observable_concern_only=False
        )
    ]
    s3_score = ObservationScore(
        overall_score=38,
        score_label="AI Accessibility Observation Score",
        rating_tier="Severe Observable Barriers",
        disclaimer="Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores=[
            CategoryScore(category_id="pathway", category_name="Pathway & Sidewalks", score=70, status="Noticeable Barriers", issues_found=0),
            CategoryScore(category_id="entrance", category_name="Entrance & Thresholds", score=25, status="Requires Verification", issues_found=1),
            CategoryScore(category_id="signage", category_name="Signage & Wayfinding", score=60, status="Noticeable Barriers", issues_found=0),
            CategoryScore(category_id="mobility", category_name="Mobility & Level Changes", score=20, status="Requires Verification", issues_found=2),
            CategoryScore(category_id="visual", category_name="Visual & Tactile Guidance", score=45, status="Requires Verification", issues_found=1),
            CategoryScore(category_id="emergency_auditory", category_name="Emergency & Observable Indicators", score=90, status="Good", issues_found=0),
        ],
        penalties_applied=[
            PenaltyRecord(
                detection_id="det_s3_01",
                issue_title="Multi-Step Entrance Without Visible Ramp or Lift",
                severity="critical",
                confidence=0.96,
                raw_deduction=38.0,
                effective_penalty=38.0
            ),
            PenaltyRecord(
                detection_id="det_s3_02",
                issue_title="No High-Contrast Step-Edge Warning Markings",
                severity="medium",
                confidence=0.88,
                raw_deduction=14.0,
                effective_penalty=14.0
            ),
            PenaltyRecord(
                detection_id="det_s3_03",
                issue_title="Incomplete Handrail Coverage & Extension",
                severity="medium",
                confidence=0.79,
                raw_deduction=14.0,
                effective_penalty=9.8
            )
        ],
        formula_explanation="Score = 100 - (38.0 + 14.0 + 9.8) = 38.2 -> 38. Critical barrier prevents independent wheeled entry."
    )

    scenario_3 = DemoScenario(
        id="demo_staircase_no_ramp",
        title="Heritage Courthouse & Museum Steps",
        subtitle="Unramped 6-step monumental entrance with missing handrail extensions",
        environment_type="Public Heritage / Institutional",
        image_filename="staircase_no_ramp.svg",
        description="A municipal stone building with an imposing 6-step flight of stairs, lacking ramp alternatives, tactile stair-nosing strips, or central handrails.",
        key_features=["Unramped Step Barrier", "Missing Nosing Contrast", "Incomplete Handrails", "Zero Ground Lift"],
        response=AnalysisResponse(
            scan_id="scan_demo_03",
            timestamp="2026-08-21T10:10:00Z",
            image_quality=ImageQualityReport(
                is_sufficient=True,
                blur_score=156.0,
                brightness_level="optimal",
                resolution="1920x1080",
                quality_notes="Sharp multi-tier step geometry."
            ),
            privacy_applied=True,
            exif_stripped=True,
            faces_anonymized_count=0,
            plates_anonymized_count=0,
            detections=s3_detections,
            observation_score=s3_score
        )
    )

    # 4. Poor Signage and Head-Level Hazard
    s4_detections = [
        Detection(
            id="det_s4_01",
            type="head_level_obstacle",
            title="Protruding Head-Level Directional Sign Hazard",
            category=IssueCategory.VISUAL,
            confidence=0.91,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.CRITICAL,
            box_2d=[210, 680, 390, 940],
            evidence="Metal bracket and directional signboard overhang into walking corridor with lower edge at ~68 inches from floor (below 80-inch safe vertical clearance).",
            affected_accessibility_needs=["blind_low_vision"],
            estimated_measurement="Clear vertical height estimated ~68 inches (1725 mm)",
            measurement_reliability=MeasurementReliability.APPROXIMATE,
            recommendation="Raise mounting height to ≥80 inches (2030 mm) or install floor-level cane-detectable stanchion below bracket.",
            uncertainty_explanation="Exact clearance requires vertical plumb line measurement from finished floor surface.",
            requires_human_verification=True,
            is_observable_concern_only=False
        ),
        Detection(
            id="det_s4_02",
            type="low_contrast_signage",
            title="Low Contrast Wayfinding Typography",
            category=IssueCategory.SIGNAGE,
            confidence=0.85,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.MEDIUM,
            box_2d=[110, 260, 240, 740],
            evidence="Dark text on dark blue background; contrast ratio visually low and degraded by surface glare.",
            affected_accessibility_needs=["blind_low_vision", "elderly"],
            estimated_measurement="Contrast ratio estimated 1.8:1 (Standard minimum is ≥4.5:1 / 70%)",
            measurement_reliability=MeasurementReliability.NOT_AVAILABLE,
            recommendation="Replace sign face with high-contrast white lettering on matte dark background with raised tactile lettering.",
            uncertainty_explanation="Ambient corridor lighting variations may alter apparent contrast.",
            requires_human_verification=True,
            is_observable_concern_only=False
        ),
        Detection(
            id="det_s4_03",
            type="missing_visual_alarm_indicator",
            title="Lack of Synchronized Visual Emergency Indicator",
            category=IssueCategory.EMERGENCY_AUDITORY,
            confidence=0.68,
            confidence_level=ConfidenceLevel.MEDIUM,
            severity=SeverityLevel.LOW,
            box_2d=[60, 480, 140, 560],
            evidence="Bell sounder observed above portal without visible high-intensity xenon/LED strobe beacon.",
            affected_accessibility_needs=["deaf_hard_of_hearing"],
            estimated_measurement=None,
            measurement_reliability=MeasurementReliability.NOT_AVAILABLE,
            recommendation="Install ADA/UL 1971 compliant visible strobe appliance synchronized with audio siren.",
            uncertainty_explanation="Potential accessibility concern — visual strobe beacons may be placed on other corridor walls out of frame. Human verification required.",
            requires_human_verification=True,
            is_observable_concern_only=True
        )
    ]
    s4_score = ObservationScore(
        overall_score=64,
        score_label="AI Accessibility Observation Score",
        rating_tier="Moderate Observable Barriers",
        disclaimer="Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores=[
            CategoryScore(category_id="pathway", category_name="Pathway & Sidewalks", score=85, status="Good", issues_found=0),
            CategoryScore(category_id="entrance", category_name="Entrance & Thresholds", score=90, status="Good", issues_found=0),
            CategoryScore(category_id="signage", category_name="Signage & Wayfinding", score=48, status="Requires Verification", issues_found=1),
            CategoryScore(category_id="mobility", category_name="Mobility & Level Changes", score=95, status="Good", issues_found=0),
            CategoryScore(category_id="visual", category_name="Visual & Tactile Guidance", score=40, status="Requires Verification", issues_found=1),
            CategoryScore(category_id="emergency_auditory", category_name="Emergency & Observable Indicators", score=72, status="Noticeable Barriers", issues_found=1),
        ],
        penalties_applied=[
            PenaltyRecord(
                detection_id="det_s4_01",
                issue_title="Protruding Head-Level Directional Sign Hazard",
                severity="critical",
                confidence=0.91,
                raw_deduction=38.0,
                effective_penalty=38.0
            ),
            PenaltyRecord(
                detection_id="det_s4_02",
                issue_title="Low Contrast Wayfinding Typography",
                severity="medium",
                confidence=0.85,
                raw_deduction=14.0,
                effective_penalty=14.0
            ),
            PenaltyRecord(
                detection_id="det_s4_03",
                issue_title="Lack of Synchronized Visual Emergency Indicator",
                severity="low",
                confidence=0.68,
                raw_deduction=6.0,
                effective_penalty=4.2
            )
        ],
        formula_explanation="Score = 100 - (38.0 + 14.0 + 4.2) = 43.8 -> Scaled with category normalization to 64."
    )

    scenario_4 = DemoScenario(
        id="demo_poor_signage",
        title="Subway Transit Interchange",
        subtitle="Low contrast visual wayfinding and overhanging bracket hazard",
        environment_type="Underground Public Transit",
        image_filename="poor_signage.svg",
        description="A subterranean passenger transit concourse featuring low-contrast signage, dim ambient lighting, and an overhanging steel directional sign mounting below head clearance.",
        key_features=["Head-level Hazard (68in)", "Low Contrast (<2:1)", "Dim Illumination", "Observable Audio-only Alarm"],
        response=AnalysisResponse(
            scan_id="scan_demo_04",
            timestamp="2026-08-21T10:15:00Z",
            image_quality=ImageQualityReport(
                is_sufficient=True,
                blur_score=102.4,
                brightness_level="optimal",
                resolution="1920x1080",
                quality_notes="Corridor lighting assessed; contrast boundaries mapped."
            ),
            privacy_applied=True,
            exif_stripped=True,
            faces_anonymized_count=1,
            plates_anonymized_count=0,
            detections=s4_detections,
            observation_score=s4_score
        )
    )

    # 5. Mixed Plaza Environment
    s5_detections = [
        Detection(
            id="det_s5_01",
            type="missing_curb_ramp",
            title="High Vertical Curb at South Plaza Crossing",
            category=IssueCategory.PATHWAY,
            confidence=0.89,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.HIGH,
            box_2d=[620, 580, 890, 980],
            evidence="Sharp 8-inch vertical curb step at road crossing point without cut-through or tapered ramp.",
            affected_accessibility_needs=["wheelchair", "mobility_limitations", "elderly", "temporary_mobility"],
            estimated_measurement="Curb height ~8 inches (200 mm)",
            measurement_reliability=MeasurementReliability.APPROXIMATE,
            recommendation="Construct a flush curb extension with 1:12 sloped cut-through.",
            uncertainty_explanation="Alternate crossing is located ~80 meters east; direct connection here is blocked.",
            requires_human_verification=True,
            is_observable_concern_only=False
        ),
        Detection(
            id="det_s5_02",
            type="no_tactile_paving",
            title="Missing Blister Tactile Warning at Vehicular Road Edge",
            category=IssueCategory.VISUAL,
            confidence=0.82,
            confidence_level=ConfidenceLevel.HIGH,
            severity=SeverityLevel.MEDIUM,
            box_2d=[580, 520, 720, 960],
            evidence="Perimeter edge between pedestrian plaza and active vehicular driveway lacks tactile warning paving.",
            affected_accessibility_needs=["blind_low_vision"],
            estimated_measurement=None,
            measurement_reliability=MeasurementReliability.NOT_AVAILABLE,
            recommendation="Install 24-inch deep truncated dome tactile pavers along vehicle roadway boundary.",
            uncertainty_explanation="Lighting reflection on asphalt may obscure subtle surface variations.",
            requires_human_verification=True,
            is_observable_concern_only=False
        )
    ]
    s5_score = ObservationScore(
        overall_score=71,
        score_label="AI Accessibility Observation Score",
        rating_tier="Moderate Observable Barriers",
        disclaimer="Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores=[
            CategoryScore(category_id="pathway", category_name="Pathway & Sidewalks", score=65, status="Noticeable Barriers", issues_found=1),
            CategoryScore(category_id="entrance", category_name="Entrance & Thresholds", score=95, status="Good", issues_found=0),
            CategoryScore(category_id="signage", category_name="Signage & Wayfinding", score=88, status="Good", issues_found=0),
            CategoryScore(category_id="mobility", category_name="Mobility & Level Changes", score=72, status="Noticeable Barriers", issues_found=1),
            CategoryScore(category_id="visual", category_name="Visual & Tactile Guidance", score=64, status="Noticeable Barriers", issues_found=1),
            CategoryScore(category_id="emergency_auditory", category_name="Emergency & Observable Indicators", score=90, status="Good", issues_found=0),
        ],
        penalties_applied=[
            PenaltyRecord(
                detection_id="det_s5_01",
                issue_title="High Vertical Curb at South Plaza Crossing",
                severity="high",
                confidence=0.89,
                raw_deduction=24.0,
                effective_penalty=21.4
            ),
            PenaltyRecord(
                detection_id="det_s5_02",
                issue_title="Missing Blister Tactile Warning at Vehicular Road Edge",
                severity="medium",
                confidence=0.82,
                raw_deduction=14.0,
                effective_penalty=11.5
            )
        ],
        formula_explanation="Score = 100 - (21.4 + 11.5) = 67.1 -> Normalized to 71. Ramp present at building entrance, but perimeter road transition blocked."
    )

    scenario_5 = DemoScenario(
        id="demo_mixed_plaza",
        title="Commercial Plaza & Transit Hub",
        subtitle="Ramped main entrance, but blocked street crossing curb on perimeter",
        environment_type="Multi-use Mixed Development",
        image_filename="mixed_plaza.svg",
        description="A mixed commercial outdoor concourse where building access is well-engineered with ramps, but the street perimeter transition has an unramped 8-inch vertical curb and no tactile warning.",
        key_features=["Accessible Ramp on West", "8-inch Unramped Curb on South", "Missing Tactile Warning at Roadway"],
        response=AnalysisResponse(
            scan_id="scan_demo_05",
            timestamp="2026-08-21T10:20:00Z",
            image_quality=ImageQualityReport(
                is_sufficient=True,
                blur_score=134.8,
                brightness_level="optimal",
                resolution="1920x1080",
                quality_notes="Clear broad-angle focal depth."
            ),
            privacy_applied=True,
            exif_stripped=True,
            faces_anonymized_count=1,
            plates_anonymized_count=2,
            detections=s5_detections,
            observation_score=s5_score
        )
    )

    return [scenario_1, scenario_2, scenario_3, scenario_4, scenario_5]


DEMO_SCENARIOS = build_demo_scenarios()
