"""
Image Assembly Utilities

Task 2.1  — assemble_screenshot(): converts a Firecrawl screenshot (either a
            signed HTTP URL or a base64 string) into WebP bytes.
Task 8.2  — extract_screenshots(): extracts and routes screenshots from a full
            Firecrawl response by template name.

Firecrawl may return screenshots in one of two formats:
  1. A signed HTTPS URL  → downloaded with httpx.AsyncClient
  2. A base64 string     → decoded directly (data URI prefix stripped if present)

Both functions are async because URL-based screenshots require an async HTTP fetch.
"""

import base64
import io

import httpx
from PIL import Image


# ---------------------------------------------------------------------------
# Task 2.1 — assemble_screenshot
# ---------------------------------------------------------------------------

async def assemble_screenshot(screenshot_string: str) -> bytes:
    """
    Converts a Firecrawl screenshot into WebP bytes ready for upload to
    Supabase Storage.

    Firecrawl may return the screenshot in two formats:

    1. Signed HTTPS URL (e.g. "https://storage.googleapis.com/...")
       → Downloads the image with httpx and uses response.content as raw bytes.

    2. Base64 string, with or without a data URI prefix
       (e.g. "data:image/png;base64,iVBORw0KGgo..." or just "iVBORw0KGgo...")
       → Strips the prefix if present, then base64-decodes.

    In both cases the resulting image bytes are re-encoded to WebP (quality=85).

    Args:
        screenshot_string: Signed URL or base64 string returned by Firecrawl.

    Returns:
        WebP-encoded image as raw bytes (quality=85).

    Raises:
        ValueError:  If screenshot_string is empty or None.
        httpx.HTTPStatusError: If URL download returns a non-2xx status.
        binascii.Error: If the string is not valid base64.
        PIL.UnidentifiedImageError: If the bytes are not a recognisable image.
    """
    if not screenshot_string:
        raise ValueError("assemble_screenshot() received an empty or None screenshot string.")

    if screenshot_string.startswith("http"):
        # --- Format 1: signed URL ---
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.get(screenshot_string)
            resp.raise_for_status()
            image_bytes = resp.content
    else:
        # --- Format 2: base64 string (strip data URI prefix if present) ---
        if "," in screenshot_string:
            screenshot_string = screenshot_string.split(",", 1)[1]
        image_bytes = base64.b64decode(screenshot_string)

    image = Image.open(io.BytesIO(image_bytes))
    image.load()  # Force decode now to surface corrupt image errors early

    webp_buffer = io.BytesIO()
    image.save(webp_buffer, format="WEBP", quality=85)
    webp_buffer.seek(0)

    return webp_buffer.read()


# ---------------------------------------------------------------------------
# Task 8.2 — extract_screenshots
# ---------------------------------------------------------------------------

async def extract_screenshots(response: dict, template_name: str) -> dict:
    """
    Extracts and converts screenshots from the Firecrawl response.
    Returns: {"before": webp_bytes_or_None, "after": webp_bytes_or_None}

    Routing table (from spec):
    ┌─────────────────────────────────────────────┬───────────────────┬────────────────────┐
    │ template_name                               │ before            │ after              │
    ├─────────────────────────────────────────────┼───────────────────┼────────────────────┤
    │ simple_config_template                      │ data["screenshot"]│ None               │
    │ nothing_config_template                     │ None              │ screenshots[0]     │
    │ apple_config_template                       │ None              │ screenshots[0]     │
    │ samsung_s_plus_config_template              │ screenshots[0]    │ None               │
    │ all others (gsmarena, motorola, pixel, etc.)│ screenshots[0]    │ screenshots[1]     │
    └─────────────────────────────────────────────┴───────────────────┴────────────────────┘

    Calls assemble_screenshot() on each screenshot string to produce WebP bytes.
    Both this function and assemble_screenshot() are async because URL-based
    screenshots require an async HTTP download.
    """
    data = response["data"]

    if template_name == "simple_config_template":
        before = await assemble_screenshot(data["screenshot"])
        after = None

    elif template_name in ("nothing_config_template", "apple_config_template", "devicespecifications_config_template"):
        before = None
        after = await assemble_screenshot(data["actions"]["screenshots"][0])

    elif template_name == "samsung_s_plus_config_template":
        before = await assemble_screenshot(data["actions"]["screenshots"][0])
        after = None

    else:
        # Standard two-screenshot templates:
        # gsmarena, motorola, pixel_newer, pixel_older,
        # samsung_midrange_and_budget, smartprix, poco
        screenshots = data["actions"]["screenshots"]
        before = await assemble_screenshot(screenshots[0])
        after  = await assemble_screenshot(screenshots[1])

    return {"before": before, "after": after}
