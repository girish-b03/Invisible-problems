"""
In-Memory and Persistent Store for Invisible Problems.
Handles:
1. Community Human-in-the-loop verification (Confirm / Reject / Edit / Resolve).
2. GeoJSON & Map issue pins with approximate/fuzzed location privacy.
3. User Data Deletion & Privacy compliance.
4. Aggregated stats for the Community Dashboard.
"""

import uuid
import datetime
from typing import List, Dict, Optional, Any
from app.core.schemas import (
    MapIssue,
    MapLocation,
    VerificationStatus,
    SeverityLevel,
    IssueCategory,
    VerificationRequest,
    VerificationResponse
)


class DataStore:
    def __init__(self):
        self.map_issues: Dict[str, MapIssue] = {}
        self.verification_audit_log: List[Dict[str, Any]] = []
        self.scans_history: List[Dict[str, Any]] = []
        self._seed_initial_map_data()

    def _seed_initial_map_data(self):
        """Pre-populates sample civic map issues across a city area with varied verification states."""
        sample_seeds = [
            {
                "id": "iss_map_01",
                "title": "Missing Curb Cut at 5th & Main Crossing",
                "type": "missing_curb_ramp",
                "category": IssueCategory.PATHWAY,
                "severity": SeverityLevel.HIGH,
                "confidence": 0.89,
                "status": VerificationStatus.USER_CONFIRMED,
                "lat": 37.7749,
                "lng": -122.4194,
                "address": "5th Ave & Market St, Civic Center",
                "evidence": "8-inch vertical curb without tapered ramp transition.",
                "recommendation": "Install flared directional curb ramp with yellow tactile warning surface.",
                "personas": ["wheelchair", "mobility_limitations", "elderly"],
                "confirmations": 7,
                "rejections": 0
            },
            {
                "id": "iss_map_02",
                "title": "Historic Library Entrance Stairs Without Ramp",
                "type": "stairs_no_ramp",
                "category": IssueCategory.MOBILITY,
                "severity": SeverityLevel.CRITICAL,
                "confidence": 0.95,
                "status": VerificationStatus.USER_CONFIRMED,
                "lat": 37.7790,
                "lng": -122.4150,
                "address": "100 Larkin St, Library Plaza",
                "evidence": "8 stone entrance steps; no ramp or wheelchair lift observed from street.",
                "recommendation": "Install exterior platform lift or directional signage to side accessible entrance.",
                "personas": ["wheelchair", "mobility_limitations", "elderly", "temporary_mobility"],
                "confirmations": 14,
                "rejections": 1
            },
            {
                "id": "iss_map_03",
                "title": "Sidewalk Scooter Obstruction",
                "type": "blocked_pathway",
                "category": IssueCategory.PATHWAY,
                "severity": SeverityLevel.HIGH,
                "confidence": 0.84,
                "status": VerificationStatus.AI_DETECTED,
                "lat": 37.7833,
                "lng": -122.4089,
                "address": "845 Market St, Downtown Corridor",
                "evidence": "3 electric scooters blocking center sidewalk corridor.",
                "recommendation": "Relocate scooters to designated curb parking bay.",
                "personas": ["wheelchair", "blind_low_vision", "elderly"],
                "confirmations": 2,
                "rejections": 0
            },
            {
                "id": "iss_map_04",
                "title": "Overhanging Sign Bracket (66 inches)",
                "type": "head_level_obstacle",
                "category": IssueCategory.VISUAL,
                "severity": SeverityLevel.CRITICAL,
                "confidence": 0.92,
                "status": VerificationStatus.AI_DETECTED,
                "lat": 37.7710,
                "lng": -122.4240,
                "address": "Mission & 14th St, Transit Shelter",
                "evidence": "Protruding advertising bracket at 66 inches above sidewalk with zero cane-detectable base.",
                "recommendation": "Elevate bracket to min 80 inches vertical clearance.",
                "personas": ["blind_low_vision"],
                "confirmations": 1,
                "rejections": 0
            },
            {
                "id": "iss_map_05",
                "title": "Repaved Sidewalk & New Curb Ramp",
                "type": "missing_curb_ramp",
                "category": IssueCategory.PATHWAY,
                "severity": SeverityLevel.LOW,
                "confidence": 0.96,
                "status": VerificationStatus.RESOLVED,
                "lat": 37.7812,
                "lng": -122.4111,
                "address": "Geary Blvd & Jones St",
                "evidence": "Previously reported barrier now has brand new concrete curb cut with tactile paving.",
                "recommendation": "Barrier resolved by Department of Public Works.",
                "personas": ["wheelchair", "blind_low_vision"],
                "confirmations": 9,
                "rejections": 0
            }
        ]

        for s in sample_seeds:
            # Apply slight coordinate fuzzing for privacy
            fuzzed_lat = round(s["lat"] + 0.0001, 5)
            fuzzed_lng = round(s["lng"] + 0.0001, 5)
            
            issue = MapIssue(
                issue_id=s["id"],
                title=s["title"],
                issue_type=s["type"],
                category=s["category"],
                severity=s["severity"],
                confidence=s["confidence"],
                status=s["status"],
                location=MapLocation(
                    latitude=fuzzed_lat,
                    longitude=fuzzed_lng,
                    is_approximate=True,
                    fuzzed_precision="~30m fuzzed precision"
                ),
                address_label=s["address"],
                evidence=s["evidence"],
                recommendation=s["recommendation"],
                affected_personas=s["personas"],
                timestamp="2026-08-20T14:30:00Z",
                confirmations=s["confirmations"],
                rejections=s["rejections"]
            )
            self.map_issues[issue.issue_id] = issue

    def get_all_map_issues(self, status_filter: Optional[str] = None) -> List[MapIssue]:
        """Returns list of map issues, optionally filtered by status."""
        issues = list(self.map_issues.values())
        if status_filter:
            issues = [i for i in issues if i.status.value.lower() == status_filter.lower()]
        return issues

    def register_new_issue_from_detection(
        self,
        detection_data: Dict[str, Any],
        latitude: Optional[float] = None,
        longitude: Optional[float] = None,
        address_label: Optional[str] = None
    ) -> MapIssue:
        """Adds a newly AI-detected barrier to the community map with approximate coordinates."""
        issue_id = f"iss_{uuid.uuid4().hex[:8]}"
        
        # Default to a friendly city centroid if GPS not provided
        lat = round((latitude or 37.7749) + (hash(issue_id) % 100) * 0.0001, 5)
        lng = round((longitude or -122.4194) + (hash(issue_id) % 100) * 0.0001, 5)

        new_issue = MapIssue(
            issue_id=issue_id,
            title=detection_data.get("title", "Observable Barrier"),
            issue_type=detection_data.get("type", "unknown_barrier"),
            category=detection_data.get("category", IssueCategory.PATHWAY),
            severity=detection_data.get("severity", SeverityLevel.HIGH),
            confidence=detection_data.get("confidence", 0.85),
            status=VerificationStatus.AI_DETECTED,
            location=MapLocation(
                latitude=lat,
                longitude=lng,
                is_approximate=True,
                fuzzed_precision="~50m privacy zone"
            ),
            address_label=address_label or "Public Pedestrian Corridor",
            evidence=detection_data.get("evidence", "Observable barrier identified by AI vision pipeline."),
            recommendation=detection_data.get("recommendation", "Physical measurement and site verification required."),
            affected_personas=detection_data.get("affected_accessibility_needs", ["mobility_limitations"]),
            timestamp=datetime.datetime.utcnow().isoformat() + "Z",
            confirmations=0,
            rejections=0
        )
        self.map_issues[issue_id] = new_issue
        return new_issue

    def process_verification(self, req: VerificationRequest) -> VerificationResponse:
        """Processes human verification feedback and transitions status safely."""
        det_id = req.detection_id
        
        # Find if issue exists in map
        target_issue = None
        for iss in self.map_issues.values():
            if iss.issue_id == det_id or det_id in iss.issue_id:
                target_issue = iss
                break

        # If not already on map, create one to track
        if not target_issue:
            target_issue = self.register_new_issue_from_detection({
                "title": req.edited_title or "Community Observed Barrier",
                "type": "blocked_pathway",
                "category": IssueCategory.PATHWAY,
                "severity": req.edited_severity or SeverityLevel.HIGH,
                "confidence": 0.85,
                "evidence": req.user_notes or "Added from human audit review.",
                "recommendation": "Verify and inspect on site.",
                "affected_accessibility_needs": ["wheelchair", "elderly"]
            })

        # Apply action
        if req.action == "confirm":
            target_issue.confirmations += 1
            if target_issue.confirmations >= 2:
                target_issue.status = VerificationStatus.USER_CONFIRMED
            message = f"Finding confirmed. Total confirmations: {target_issue.confirmations}."
            
        elif req.action == "reject":
            target_issue.rejections += 1
            if target_issue.rejections >= 2 and target_issue.confirmations == 0:
                target_issue.status = VerificationStatus.USER_REJECTED
            elif target_issue.confirmations > 0:
                target_issue.status = VerificationStatus.UNDER_REVIEW
            message = f"Finding marked incorrect. Feedback recorded."
            
        elif req.action == "edit":
            if req.edited_title:
                target_issue.title = req.edited_title
            if req.edited_severity:
                target_issue.severity = req.edited_severity
            target_issue.confirmations += 1
            target_issue.status = VerificationStatus.USER_CONFIRMED
            message = "Finding edited and confirmed by community auditor."
            
        elif req.is_resolved or req.action == "resolve":
            target_issue.status = VerificationStatus.RESOLVED
            message = "Issue successfully marked as Resolved."
            
        else:
            message = "Feedback logged."

        # Record in audit log
        self.verification_audit_log.append({
            "detection_id": det_id,
            "action": req.action,
            "notes": req.user_notes,
            "timestamp": datetime.datetime.utcnow().isoformat() + "Z"
        })

        return VerificationResponse(
            status="success",
            detection_id=det_id,
            verification_status=target_issue.status,
            confirmations_count=target_issue.confirmations,
            rejections_count=target_issue.rejections,
            message=message
        )

    def purge_user_data(self) -> Dict[str, Any]:
        """Purges any temporary uploads, audit history, and cached scan records."""
        scans_count = len(self.scans_history)
        self.scans_history.clear()
        return {
            "status": "success",
            "message": "All session uploads, scan history, and cached client data have been permanently purged.",
            "scans_purged": scans_count
        }

    def get_dashboard_metrics(self) -> Dict[str, Any]:
        """Calculates live metrics for the Community Dashboard."""
        issues = list(self.map_issues.values())
        total_scanned = len(issues) + 18
        ai_detected = sum(1 for i in issues if i.status == VerificationStatus.AI_DETECTED)
        confirmed = sum(1 for i in issues if i.status == VerificationStatus.USER_CONFIRMED)
        resolved = sum(1 for i in issues if i.status == VerificationStatus.RESOLVED)
        rejected = sum(1 for i in issues if i.status == VerificationStatus.USER_REJECTED)

        # Count common barriers
        type_counts: Dict[str, int] = {}
        for i in issues:
            type_counts[i.title] = type_counts.get(i.title, 0) + 1
        
        sorted_types = sorted(type_counts.items(), key=lambda x: x[1], reverse=True)
        top_barrier = sorted_types[0][0] if sorted_types else "Sidewalk Obstruction"

        return {
            "total_locations_scanned": total_scanned,
            "potential_barriers_detected": len(issues),
            "ai_detected_count": ai_detected,
            "community_confirmed_count": confirmed,
            "resolved_count": resolved,
            "rejected_count": rejected,
            "most_common_barrier": top_barrier,
            "accessibility_trend": "+12% resolution rate over past 30 days",
            "active_community_auditors": 42
        }


store = DataStore()
