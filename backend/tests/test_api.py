"""
Integration tests for FastAPI endpoints.
"""

import io
from PIL import Image
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["service"] == "Invisible Problems — AI-Powered Accessibility Auditor"
    assert "disclaimer" in data


def test_demo_scenarios_endpoint():
    response = client.get("/api/demo/scenarios")
    assert response.status_code == 200
    scenarios = response.json()
    assert len(scenarios) == 5
    assert scenarios[0]["id"] == "demo_accessible_entrance"
    assert scenarios[1]["id"] == "demo_blocked_sidewalk"
    assert scenarios[2]["id"] == "demo_staircase_no_ramp"
    assert scenarios[3]["id"] == "demo_poor_signage"
    assert scenarios[4]["id"] == "demo_mixed_plaza"


def test_image_analysis_endpoint():
    # Create test image
    img = Image.new("RGB", (640, 480), color=(180, 180, 180))
    buffer = io.BytesIO()
    img.save(buffer, format="JPEG")
    buffer.seek(0)

    response = client.post(
        "/api/analyze/image",
        files={"file": ("test_sidewalk.jpg", buffer, "image/jpeg")},
        data={"notes": "Normal street photo"}
    )
    assert response.status_code == 200
    res_data = response.json()
    assert "scan_id" in res_data
    assert "observation_score" in res_data
    assert "overall_score" in res_data["observation_score"]
    assert "privacy_applied" in res_data
    assert res_data["privacy_applied"] is True


def test_verification_flow():
    req_payload = {
        "detection_id": "iss_map_01",
        "action": "confirm",
        "user_notes": "Verified in person today"
    }
    response = client.post("/api/verify", json=req_payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert data["confirmations_count"] >= 1


def test_map_issues_endpoint():
    response = client.get("/api/map/issues")
    assert response.status_code == 200
    issues = response.json()
    assert len(issues) >= 5


def test_dashboard_stats():
    response = client.get("/api/stats/dashboard")
    assert response.status_code == 200
    stats = response.json()
    assert "total_locations_scanned" in stats
    assert "potential_barriers_detected" in stats
    assert "community_confirmed_count" in stats
