"""
Phase 4 — Task 4.2: Supabase Storage File Path Generator

Builds all storage paths for a single scrape run from brand, model, and site_name.
The timestamp is generated once per call so all files in the same scrape share
the same timestamp — do not call build_storage_paths() more than once per scrape.
"""

import re
from datetime import datetime, timezone


# ---------------------------------------------------------------------------
# Folder and short-code mapping
# ---------------------------------------------------------------------------

_SITE_FOLDER_MAP = {
    "gsmarena":  "GSMarena",
    "smartprix": "Smartprix",
}
_SITE_CODE_MAP = {
    "gsmarena":  "gsm",
    "smartprix": "smartprix",
}
_DEFAULT_FOLDER = "official"
_DEFAULT_CODE   = "official"


# ---------------------------------------------------------------------------
# Task 4.2 — slugify
# ---------------------------------------------------------------------------

def slugify(text: str) -> str:
    """
    Normalises a brand or model name into a URL- and filesystem-safe slug.

    Steps:
        1. Lowercase
        2. Replace any character that is NOT a letter or digit with a hyphen
        3. Collapse consecutive hyphens into one
        4. Strip leading and trailing hyphens

    Examples:
        "Galaxy S25 Ultra"  → "galaxy-s25-ultra"
        "iPhone 16 Pro+"    → "iphone-16-pro"
        "Pixel 9 Pro Fold"  → "pixel-9-pro-fold"
        "CMF Phone (2) Pro" → "cmf-phone-2-pro"
    """
    text = text.lower()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    text = re.sub(r"-+", "-", text)
    return text.strip("-")


# ---------------------------------------------------------------------------
# Task 4.2 — build_storage_paths
# ---------------------------------------------------------------------------

def build_storage_paths(brand: str, model: str, site_name: str) -> dict:
    """
    Builds all storage paths for a single scrape run.

    The timestamp is generated once here (DD-MM-YY-HH-MM-SS, UTC) so
    all three files in the same scrape share the same timestamp value.
    Do NOT call this function twice for one scrape.

    Args:
        brand:     Raw brand name from url_registry (e.g. "Samsung").
        model:     Raw model name from url_registry (e.g. "Galaxy S25 Ultra").
        site_name: site_name slug from lookup_source_registry (e.g. "gsmarena").

    Returns:
        {
            "markdown_path":           str,   # e.g. "samsung/galaxy-s25-ultra/GSMarena/samsung-galaxy-s25-ultra-gsm-21-02-26-22-10-00.md"
            "screenshot_before_path":  str,
            "screenshot_after_path":   str,
            "timestamp":               str,   # "DD-MM-YY-HH-MM-SS"
        }
    """
    brand_slug = slugify(brand)
    model_slug = slugify(model)

    folder     = _SITE_FOLDER_MAP.get(site_name, _DEFAULT_FOLDER)
    short_code = _SITE_CODE_MAP.get(site_name, _DEFAULT_CODE)

    now = datetime.now(tz=timezone.utc)
    timestamp = now.strftime("%d-%m-%y-%H-%M-%S-%f")

    base = f"{brand_slug}/{model_slug}/{folder}"
    stem = f"{brand_slug}-{model_slug}-{short_code}-{timestamp}"

    return {
        "markdown_path":          f"{base}/{stem}.md",
        "screenshot_before_path": f"{base}/screenshot_before-{stem}.webp",
        "screenshot_after_path":  f"{base}/screenshot_after-{stem}.webp",
        "timestamp":              timestamp,
    }
