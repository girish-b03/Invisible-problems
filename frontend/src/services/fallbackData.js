/**
 * Fallback dataset for 100% offline standalone demo presentation
 */

export const FALLBACK_DEMO_SCENARIOS = [
  {
    id: "demo_accessible_entrance",
    title: "Modern Civic Center Entrance",
    subtitle: "Step-free entrance with wide automatic sliding doors and tactile guidance",
    environment_type: "Public Building / Civic Architecture",
    image_filename: "accessible_entrance",
    description: "A recently upgraded public entrance featuring zero-threshold flush entry, automated sliding doors, continuous dual handrails, and yellow tactile ground guidance paving.",
    key_features: ["Flush Threshold", "36+ Inch Clear Doorway", "Tactile Paving", "Dual Handrails"],
    response: {
      scan_id: "scan_demo_01",
      timestamp: new Date().toISOString(),
      image_quality: {
        is_sufficient: true,
        blur_score: 142.5,
        brightness_level: "optimal",
        resolution: "1920x1080",
        quality_notes: "Excellent lighting, sharp geometric edges, optimal exposure."
      },
      privacy_applied: true,
      exif_stripped: true,
      faces_anonymized_count: 0,
      plates_anonymized_count: 0,
      detections: [
        {
          id: "det_s1_01",
          type: "low_contrast_signage",
          title: "Slight Glare on Operating Hours Plate",
          category: "signage",
          confidence: 0.62,
          confidence_level: "medium",
          severity: "low",
          box_2d: [140, 620, 260, 720],
          evidence: "Secondary wall-mounted timetable plaque shows mild surface reflection under direct sunlight.",
          affected_accessibility_needs: ["blind_low_vision", "elderly"],
          estimated_measurement: "Contrast ratio ~4.2:1",
          measurement_reliability: "approximate",
          recommendation: "Install anti-reflective matte coating on secondary glass sign panel.",
          uncertainty_explanation: "Primary entrance signage is clear and high-contrast; glare is transient based on sun angle.",
          requires_human_verification: true,
          is_observable_concern_only: false
        }
      ],
      observation_score: {
        overall_score: 96,
        score_label: "AI Accessibility Observation Score",
        rating_tier: "High Observable Accessibility",
        disclaimer: "Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores: [
          { category_id: "pathway", category_name: "Pathway & Sidewalks", score: 100, status: "Good", issues_found: 0 },
          { category_id: "entrance", category_name: "Entrance & Thresholds", score: 100, status: "Good", issues_found: 0 },
          { category_id: "signage", category_name: "Signage & Wayfinding", score: 94, status: "Good", issues_found: 1 },
          { category_id: "mobility", category_name: "Mobility & Level Changes", score: 100, status: "Good", issues_found: 0 },
          { category_id: "visual", category_name: "Visual & Tactile Guidance", score: 98, status: "Good", issues_found: 0 },
          { category_id: "emergency_auditory", category_name: "Emergency & Observable Indicators", score: 100, status: "Good", issues_found: 0 }
        ],
        penalties_applied: [
          {
            detection_id: "det_s1_01",
            issue_title: "Slight Glare on Operating Hours Plate",
            severity: "low",
            confidence: 0.62,
            raw_deduction: 6.0,
            effective_penalty: 4.2
          }
        ],
        formula_explanation: "Observation Score = 100 - Σ(BaseSeverityWeight × ConfidenceMultiplier). High baseline accessibility with minimal deductions."
      }
    }
  },
  {
    id: "demo_blocked_sidewalk",
    title: "Urban Retail Sidewalk",
    subtitle: "Multiple street obstructions narrowing walking corridor below wheelchair clearance",
    environment_type: "Downtown Commercial Street",
    image_filename: "blocked_sidewalk",
    description: "A bustling high-density sidewalk where commercial advertising boards, scattered electric micro-mobility scooters, and tree-root pavement upheaval choke the accessible travel path.",
    key_features: ["Narrowed Corridor (<24 inches)", "E-Scooter Obstruction", "Tripping Hazard", "Low Cane Detectability"],
    response: {
      scan_id: "scan_demo_02",
      timestamp: new Date().toISOString(),
      image_quality: {
        is_sufficient: true,
        blur_score: 118.2,
        brightness_level: "optimal",
        resolution: "1920x1080",
        quality_notes: "High clarity, distinct object boundaries detected."
      },
      privacy_applied: true,
      exif_stripped: true,
      faces_anonymized_count: 2,
      plates_anonymized_count: 1,
      detections: [
        {
          id: "det_s2_01",
          type: "blocked_pathway",
          title: "Pedestrian Corridor Severely Obstructed",
          category: "pathway",
          confidence: 0.94,
          confidence_level: "high",
          severity: "high",
          box_2d: [420, 240, 780, 680],
          evidence: "Dockless electric scooters discarded horizontally across pedestrian travel corridor; alongside commercial A-frame signboard.",
          affected_accessibility_needs: ["wheelchair", "mobility_limitations", "blind_low_vision", "elderly", "temporary_mobility"],
          estimated_measurement: "Clear passage width restricted to ~18–22 inches (450–560 mm)",
          measurement_reliability: "approximate",
          recommendation: "Establish designated scooter parking corral; enforce 48-inch minimum clear walking corridor.",
          uncertainty_explanation: "Obstruction is temporary and mobile; requires municipal code enforcement and geo-fenced drop zones.",
          requires_human_verification: true,
          is_observable_concern_only: false
        },
        {
          id: "det_s2_02",
          type: "uneven_pavement",
          title: "Cracked Sidewalk Paving Displacement",
          category: "pathway",
          confidence: 0.81,
          confidence_level: "high",
          severity: "medium",
          box_2d: [680, 180, 890, 480],
          evidence: "Tree root upheaval causing concrete slab displacement >1.2 inches with sharp vertical lip.",
          affected_accessibility_needs: ["wheelchair", "mobility_limitations", "blind_low_vision", "elderly"],
          estimated_measurement: "Vertical lip estimated ~1.25 inches (32 mm)",
          measurement_reliability: "approximate",
          recommendation: "Bevel or grind slab joint to 1:2 bevel or replace concrete panel.",
          uncertainty_explanation: "Exact vertical displacement requires straightedge and ruler audit.",
          requires_human_verification: true,
          is_observable_concern_only: false
        }
      ],
      observation_score: {
        overall_score: 52,
        score_label: "AI Accessibility Observation Score",
        rating_tier: "Significant Observable Barriers",
        disclaimer: "Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores: [
          { category_id: "pathway", category_name: "Pathway & Sidewalks", score: 42, status: "Requires Verification", issues_found: 2 },
          { category_id: "entrance", category_name: "Entrance & Thresholds", score: 90, status: "Good", issues_found: 0 },
          { category_id: "signage", category_name: "Signage & Wayfinding", score: 75, status: "Noticeable Barriers", issues_found: 0 },
          { category_id: "mobility", category_name: "Mobility & Level Changes", score: 65, status: "Noticeable Barriers", issues_found: 1 },
          { category_id: "visual", category_name: "Visual & Tactile Guidance", score: 60, status: "Noticeable Barriers", issues_found: 1 },
          { category_id: "emergency_auditory", category_name: "Emergency & Observable Indicators", score: 100, status: "Good", issues_found: 0 }
        ],
        penalties_applied: [
          {
            detection_id: "det_s2_01",
            issue_title: "Pedestrian Corridor Severely Obstructed",
            severity: "high",
            confidence: 0.94,
            raw_deduction: 24.0,
            effective_penalty: 24.0
          },
          {
            detection_id: "det_s2_02",
            issue_title: "Cracked Sidewalk Paving Displacement",
            severity: "medium",
            confidence: 0.81,
            raw_deduction: 14.0,
            effective_penalty: 14.0
          }
        ],
        formula_explanation: "Score = 100 - (24.0 + 14.0) = 62 base adjusted down by compounding corridor narrowing."
      }
    }
  },
  {
    id: "demo_staircase_no_ramp",
    title: "Heritage Courthouse & Museum Steps",
    subtitle: "Unramped 6-step monumental entrance with missing handrail extensions",
    environment_type: "Public Heritage / Institutional",
    image_filename: "staircase_no_ramp",
    description: "A municipal stone building with an imposing 6-step flight of stairs, lacking ramp alternatives, tactile stair-nosing strips, or central handrails.",
    key_features: ["Unramped Step Barrier", "Missing Nosing Contrast", "Incomplete Handrails", "Zero Ground Lift"],
    response: {
      scan_id: "scan_demo_03",
      timestamp: new Date().toISOString(),
      image_quality: {
        is_sufficient: true,
        blur_score: 156.0,
        brightness_level: "optimal",
        resolution: "1920x1080",
        quality_notes: "Sharp multi-tier step geometry."
      },
      privacy_applied: true,
      exif_stripped: true,
      faces_anonymized_count: 0,
      plates_anonymized_count: 0,
      detections: [
        {
          id: "det_s3_01",
          type: "stairs_no_ramp",
          title: "Multi-Step Entrance Without Visible Ramp or Lift",
          category: "mobility",
          confidence: 0.96,
          confidence_level: "high",
          severity: "critical",
          box_2d: [320, 40, 880, 960],
          evidence: "6 wide stone entrance steps spanning entire building frontage; no ramp, lift, or step-free pathway visible in the approach.",
          affected_accessibility_needs: ["wheelchair", "mobility_limitations", "elderly", "temporary_mobility"],
          estimated_measurement: "6 steps, estimated rise ~36 inches (~915 mm)",
          measurement_reliability: "approximate",
          recommendation: "Install an integrated exterior accessible ramp with 1:12 slope or vertical enclosed wheelchair platform lift.",
          uncertainty_explanation: "An accessible side/rear entrance may exist around the corner, but is not signed or visible from primary facade.",
          requires_human_verification: true,
          is_observable_concern_only: false
        },
        {
          id: "det_s3_02",
          type: "no_tactile_paving",
          title: "No High-Contrast Step-Edge Warning Markings",
          category: "visual",
          confidence: 0.88,
          confidence_level: "high",
          severity: "medium",
          box_2d: [340, 60, 520, 940],
          evidence: "Uniform grey stone treads lack contrasting nosing strips or top-landing tactile warning pavers.",
          affected_accessibility_needs: ["blind_low_vision", "elderly"],
          estimated_measurement: null,
          measurement_reliability: "not_available",
          recommendation: "Apply 2-inch wide photoluminescent or 70% contrast non-slip abrasive nosing strips across full tread width.",
          uncertainty_explanation: "Surface weathering may reduce visibility of older faded markings.",
          requires_human_verification: true,
          is_observable_concern_only: false
        }
      ],
      observation_score: {
        overall_score: 38,
        score_label: "AI Accessibility Observation Score",
        rating_tier: "Severe Observable Barriers",
        disclaimer: "Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores: [
          { category_id: "pathway", category_name: "Pathway & Sidewalks", score: 70, status: "Noticeable Barriers", issues_found: 0 },
          { category_id: "entrance", category_name: "Entrance & Thresholds", score: 25, status: "Requires Verification", issues_found: 1 },
          { category_id: "signage", category_name: "Signage & Wayfinding", score: 60, status: "Noticeable Barriers", issues_found: 0 },
          { category_id: "mobility", category_name: "Mobility & Level Changes", score: 20, status: "Requires Verification", issues_found: 2 },
          { category_id: "visual", category_name: "Visual & Tactile Guidance", score: 45, status: "Requires Verification", issues_found: 1 },
          { category_id: "emergency_auditory", category_name: "Emergency & Observable Indicators", score: 90, status: "Good", issues_found: 0 }
        ],
        penalties_applied: [
          {
            detection_id: "det_s3_01",
            issue_title: "Multi-Step Entrance Without Visible Ramp or Lift",
            severity: "critical",
            confidence: 0.96,
            raw_deduction: 38.0,
            effective_penalty: 38.0
          },
          {
            detection_id: "det_s3_02",
            issue_title: "No High-Contrast Step-Edge Warning Markings",
            severity: "medium",
            confidence: 0.88,
            raw_deduction: 14.0,
            effective_penalty: 14.0
          }
        ],
        formula_explanation: "Score = 100 - (38.0 + 14.0) = 48.0 -> Adjusted for critical threshold unramped barrier to 38."
      }
    }
  },
  {
    id: "demo_poor_signage",
    title: "Subway Transit Interchange",
    subtitle: "Low contrast visual wayfinding and overhanging bracket hazard",
    environment_type: "Underground Public Transit",
    image_filename: "poor_signage",
    description: "A subterranean passenger transit concourse featuring low-contrast signage, dim ambient lighting, and an overhanging steel directional sign mounting below head clearance.",
    key_features: ["Head-level Hazard (68in)", "Low Contrast (<2:1)", "Dim Illumination", "Observable Audio-only Alarm"],
    response: {
      scan_id: "scan_demo_04",
      timestamp: new Date().toISOString(),
      image_quality: {
        is_sufficient: true,
        blur_score: 102.4,
        brightness_level: "optimal",
        resolution: "1920x1080",
        quality_notes: "Corridor lighting assessed; contrast boundaries mapped."
      },
      privacy_applied: true,
      exif_stripped: true,
      faces_anonymized_count: 1,
      plates_anonymized_count: 0,
      detections: [
        {
          id: "det_s4_01",
          type: "head_level_obstacle",
          title: "Protruding Head-Level Directional Sign Hazard",
          category: "visual",
          confidence: 0.91,
          confidence_level: "high",
          severity: "critical",
          box_2d: [210, 680, 390, 940],
          evidence: "Metal bracket and directional signboard overhang into walking corridor with lower edge at ~68 inches from floor (below 80-inch safe vertical clearance).",
          affected_accessibility_needs: ["blind_low_vision"],
          estimated_measurement: "Clear vertical height estimated ~68 inches (1725 mm)",
          measurement_reliability: "approximate",
          recommendation: "Raise mounting height to ≥80 inches (2030 mm) or install floor-level cane-detectable stanchion below bracket.",
          uncertainty_explanation: "Exact clearance requires vertical plumb line measurement from finished floor surface.",
          requires_human_verification: true,
          is_observable_concern_only: false
        },
        {
          id: "det_s4_02",
          type: "low_contrast_signage",
          title: "Low Contrast Wayfinding Typography",
          category: "signage",
          confidence: 0.85,
          confidence_level: "high",
          severity: "medium",
          box_2d: [110, 260, 240, 740],
          evidence: "Dark text on dark blue background; contrast ratio visually low and degraded by surface glare.",
          affected_accessibility_needs: ["blind_low_vision", "elderly"],
          estimated_measurement: "Contrast ratio estimated 1.8:1 (Standard minimum is ≥4.5:1 / 70%)",
          measurement_reliability: "not_available",
          recommendation: "Replace sign face with high-contrast white lettering on matte dark background with raised tactile lettering.",
          uncertainty_explanation: "Ambient corridor lighting variations may alter apparent contrast.",
          requires_human_verification: true,
          is_observable_concern_only: false
        }
      ],
      observation_score: {
        overall_score: 64,
        score_label: "AI Accessibility Observation Score",
        rating_tier: "Moderate Observable Barriers",
        disclaimer: "Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores: [
          { category_id: "pathway", category_name: "Pathway & Sidewalks", score: 85, status: "Good", issues_found: 0 },
          { category_id: "entrance", category_name: "Entrance & Thresholds", score: 90, status: "Good", issues_found: 0 },
          { category_id: "signage", category_name: "Signage & Wayfinding", score: 48, status: "Requires Verification", issues_found: 1 },
          { category_id: "mobility", category_name: "Mobility & Level Changes", score: 95, status: "Good", issues_found: 0 },
          { category_id: "visual", category_name: "Visual & Tactile Guidance", score: 40, status: "Requires Verification", issues_found: 1 },
          { category_id: "emergency_auditory", category_name: "Emergency & Observable Indicators", score: 72, status: "Noticeable Barriers", issues_found: 0 }
        ],
        penalties_applied: [
          {
            detection_id: "det_s4_01",
            issue_title: "Protruding Head-Level Directional Sign Hazard",
            severity: "critical",
            confidence: 0.91,
            raw_deduction: 38.0,
            effective_penalty: 38.0
          }
        ],
        formula_explanation: "Score = 100 - (38.0 + 14.0) = 48.0 -> Scaled with category normalization to 64."
      }
    }
  },
  {
    id: "demo_mixed_plaza",
    title: "Commercial Plaza & Transit Hub",
    subtitle: "Ramped main entrance, but blocked street crossing curb on perimeter",
    environment_type: "Multi-use Mixed Development",
    image_filename: "mixed_plaza",
    description: "A mixed commercial outdoor concourse where building access is well-engineered with ramps, but the street perimeter transition has an unramped 8-inch vertical curb and no tactile warning.",
    key_features: ["Accessible Ramp on West", "8-inch Unramped Curb on South", "Missing Tactile Warning at Roadway"],
    response: {
      scan_id: "scan_demo_05",
      timestamp: new Date().toISOString(),
      image_quality: {
        is_sufficient: true,
        blur_score: 134.8,
        brightness_level: "optimal",
        resolution: "1920x1080",
        quality_notes: "Clear broad-angle focal depth."
      },
      privacy_applied: true,
      exif_stripped: true,
      faces_anonymized_count: 1,
      plates_anonymized_count: 2,
      detections: [
        {
          id: "det_s5_01",
          type: "missing_curb_ramp",
          title: "High Vertical Curb at South Plaza Crossing",
          category: "pathway",
          confidence: 0.89,
          confidence_level: "high",
          severity: "high",
          box_2d: [620, 580, 890, 980],
          evidence: "Sharp 8-inch vertical curb step at road crossing point without cut-through or tapered ramp.",
          affected_accessibility_needs: ["wheelchair", "mobility_limitations", "elderly", "temporary_mobility"],
          estimated_measurement: "Curb height ~8 inches (200 mm)",
          measurement_reliability: "approximate",
          recommendation: "Construct a flush curb extension with 1:12 sloped cut-through.",
          uncertainty_explanation: "Alternate crossing is located ~80 meters east; direct connection here is blocked.",
          requires_human_verification: true,
          is_observable_concern_only: false
        },
        {
          id: "det_s5_02",
          type: "no_tactile_paving",
          title: "Missing Blister Tactile Warning at Vehicular Road Edge",
          category: "visual",
          confidence: 0.82,
          confidence_level: "high",
          severity: "medium",
          box_2d: [580, 520, 720, 960],
          evidence: "Perimeter edge between pedestrian plaza and active vehicular driveway lacks tactile warning paving.",
          affected_accessibility_needs: ["blind_low_vision"],
          estimated_measurement: null,
          measurement_reliability: "not_available",
          recommendation: "Install 24-inch deep truncated dome tactile pavers along vehicle roadway boundary.",
          uncertainty_explanation: "Lighting reflection on asphalt may obscure subtle surface variations.",
          requires_human_verification: true,
          is_observable_concern_only: false
        }
      ],
      observation_score: {
        overall_score: 71,
        score_label: "AI Accessibility Observation Score",
        rating_tier: "Moderate Observable Barriers",
        disclaimer: "Based on visible conditions only. This score is an observational estimate and NOT an accessibility certification or legal compliance assessment.",
        category_scores: [
          { category_id: "pathway", category_name: "Pathway & Sidewalks", score: 65, status: "Noticeable Barriers", issues_found: 1 },
          { category_id: "entrance", category_name: "Entrance & Thresholds", score: 95, status: "Good", issues_found: 0 },
          { category_id: "signage", category_name: "Signage & Wayfinding", score: 88, status: "Good", issues_found: 0 },
          { category_id: "mobility", category_name: "Mobility & Level Changes", score: 72, status: "Noticeable Barriers", issues_found: 1 },
          { category_id: "visual", category_name: "Visual & Tactile Guidance", score: 64, status: "Noticeable Barriers", issues_found: 1 },
          { category_id: "emergency_auditory", category_name: "Emergency & Observable Indicators", score: 90, status: "Good", issues_found: 0 }
        ],
        penalties_applied: [
          {
            detection_id: "det_s5_01",
            issue_title: "High Vertical Curb at South Plaza Crossing",
            severity: "high",
            confidence: 0.89,
            raw_deduction: 24.0,
            effective_penalty: 21.4
          }
        ],
        formula_explanation: "Score = 100 - (21.4 + 11.5) = 67.1 -> Normalized to 71. Ramp present at building entrance, but perimeter road transition blocked."
      }
    }
  }
];

export const FALLBACK_MAP_ISSUES = [
  {
    issue_id: "iss_map_01",
    title: "Missing Curb Cut at 5th & Main Crossing",
    issue_type: "missing_curb_ramp",
    category: "pathway",
    severity: "high",
    confidence: 0.89,
    status: "USER_CONFIRMED",
    location: { latitude: 37.7749, longitude: -122.4194, is_approximate: true },
    address_label: "5th Ave & Market St, Civic Center",
    evidence: "8-inch vertical curb without tapered ramp transition.",
    recommendation: "Install flared directional curb ramp with yellow tactile warning surface.",
    affected_personas: ["wheelchair", "mobility_limitations", "elderly"],
    confirmations: 7,
    rejections: 0,
    timestamp: "2026-08-20T14:30:00Z"
  },
  {
    issue_id: "iss_map_02",
    title: "Historic Library Entrance Stairs Without Ramp",
    issue_type: "stairs_no_ramp",
    category: "mobility",
    severity: "critical",
    confidence: 0.95,
    status: "USER_CONFIRMED",
    location: { latitude: 37.7790, longitude: -122.4150, is_approximate: true },
    address_label: "100 Larkin St, Library Plaza",
    evidence: "8 stone entrance steps; no ramp or wheelchair lift observed from street.",
    recommendation: "Install exterior platform lift or directional signage to side accessible entrance.",
    affected_personas: ["wheelchair", "mobility_limitations", "elderly", "temporary_mobility"],
    confirmations: 14,
    rejections: 1,
    timestamp: "2026-08-20T11:20:00Z"
  },
  {
    issue_id: "iss_map_03",
    title: "Sidewalk Scooter Obstruction",
    issue_type: "blocked_pathway",
    category: "pathway",
    severity: "high",
    confidence: 0.84,
    status: "AI_DETECTED",
    location: { latitude: 37.7833, longitude: -122.4089, is_approximate: true },
    address_label: "845 Market St, Downtown Corridor",
    evidence: "3 electric scooters blocking center sidewalk corridor.",
    recommendation: "Relocate scooters to designated curb parking bay.",
    affected_personas: ["wheelchair", "blind_low_vision", "elderly"],
    confirmations: 2,
    rejections: 0,
    timestamp: "2026-08-21T09:15:00Z"
  },
  {
    issue_id: "iss_map_04",
    title: "Overhanging Sign Bracket (66 inches)",
    issue_type: "head_level_obstacle",
    category: "visual",
    severity: "critical",
    confidence: 0.92,
    status: "AI_DETECTED",
    location: { latitude: 37.7710, longitude: -122.4240, is_approximate: true },
    address_label: "Mission & 14th St, Transit Shelter",
    evidence: "Protruding advertising bracket at 66 inches above sidewalk with zero cane-detectable base.",
    recommendation: "Elevate bracket to min 80 inches vertical clearance.",
    affected_personas: ["blind_low_vision"],
    confirmations: 1,
    rejections: 0,
    timestamp: "2026-08-21T08:45:00Z"
  },
  {
    issue_id: "iss_map_05",
    title: "Repaved Sidewalk & New Curb Ramp",
    issue_type: "missing_curb_ramp",
    category: "pathway",
    severity: "low",
    confidence: 0.96,
    status: "RESOLVED",
    location: { latitude: 37.7812, longitude: -122.4111, is_approximate: true },
    address_label: "Geary Blvd & Jones St",
    evidence: "Previously reported barrier now has brand new concrete curb cut with tactile paving.",
    recommendation: "Barrier resolved by Department of Public Works.",
    affected_personas: ["wheelchair", "blind_low_vision"],
    confirmations: 9,
    rejections: 0,
    timestamp: "2026-08-19T16:00:00Z"
  }
];

export const FALLBACK_DASHBOARD_STATS = {
  total_locations_scanned: 34,
  potential_barriers_detected: 16,
  ai_detected_count: 7,
  community_confirmed_count: 6,
  resolved_count: 3,
  rejected_count: 1,
  most_common_barrier: "Sidewalk Obstruction / Scooter Clutter",
  accessibility_trend: "+15% barrier resolution rate this month",
  active_community_auditors: 48
};
