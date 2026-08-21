"""
Unit tests for Project Sidewalk Hugging Face Pretrained Models Integration.
"""

import pytest
from PIL import Image
from app.core.models.project_sidewalk import project_sidewalk_ensemble, SIDEWALK_MODELS


def test_sidewalk_models_registry():
    assert "obstacle" in SIDEWALK_MODELS
    assert "surfaceproblem" in SIDEWALK_MODELS
    assert "nocurbramp" in SIDEWALK_MODELS
    assert "curbramp" in SIDEWALK_MODELS
    assert "crosswalk" in SIDEWALK_MODELS
    assert "rampnet" in SIDEWALK_MODELS
    assert SIDEWALK_MODELS["obstacle"]["repo_id"] == "projectsidewalk/sidewalk-validator-ai-obstacle"


def test_ensemble_inference_on_simulated_corridor():
    # Create test image simulating sidewalk
    test_img = Image.new("RGB", (600, 600), color=(120, 120, 120))
    detections, metadata = project_sidewalk_ensemble.run_inference_on_crops(
        test_img,
        simulated_context="obstacle and surface problem"
    )

    assert "model_family" in metadata
    assert metadata["model_family"] == "Project Sidewalk (Hugging Face)"
    assert len(metadata["models_evaluated"]) >= 3
    assert len(detections) >= 1
    
    # Verify detections format
    for d in detections:
        assert d.category is not None
        assert d.severity is not None
        assert d.requires_human_verification is True
        assert len(d.affected_accessibility_needs) > 0
