"""
Unit tests for privacy, EXIF stripping, and image quality assessment.
"""

import io
from PIL import Image
from app.core.anonymizer import anonymizer


def test_exif_stripping():
    # Create an image in memory with dummy data
    img = Image.new("RGB", (200, 200), color=(100, 150, 200))
    buffer = io.BytesIO()
    img.save(buffer, format="JPEG")
    raw_bytes = buffer.getvalue()

    clean_img, stripped = anonymizer.strip_exif_and_sanitize(raw_bytes)
    assert stripped is True
    assert clean_img.size == (200, 200)
    assert clean_img.mode == "RGB"
    # Verify no EXIF dictionary attached
    assert not hasattr(clean_img, "_getexif") or clean_img._getexif() is None


def test_image_quality_assessment():
    img = Image.new("RGB", (400, 400), color=(128, 128, 128))
    report = anonymizer.assess_image_quality(img)
    assert report.brightness_level == "optimal"
    assert report.resolution == "400x400"
