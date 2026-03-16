"""
Phase 7 — URL Registry Status Updates

Task 7.1:
    get_url_registry_row()   — Fetch the full url_registry row for a (brand, model, site).
    claim_for_scraping()     — Atomic single-UPDATE lock: sets 'currently_scraping' only if not
                               already claimed. Avoids race conditions from SELECT+UPDATE patterns.
    set_status_scraped_raw() — Mark the URL as successfully scraped.
    set_status_not_scraped() — Release the lock on failure, allowing future retries.
"""

from app.core.supabase_client import get_client


# ---------------------------------------------------------------------------
# Task 7.1a — Fetch row
# ---------------------------------------------------------------------------

async def get_url_registry_row(brand: str, model_name: str, site_name: str) -> dict:
    """
    Fetches the full url_registry row matching (brand, model_name, site_name).

    Returns the row as a dict.

    Raises:
        ValueError: If no matching row is found.
    """
    result = (
        get_client()
        .schema("pipeline")
        .table("url_registry")
        .select("*")
        .eq("brand", brand)
        .eq("model_name", model_name)
        .eq("site_name", site_name)
        .execute()
    )

    if not result.data:
        raise ValueError(
            f"No url_registry row found for brand={brand!r}, "
            f"model_name={model_name!r}, site_name={site_name!r}."
        )

    return result.data[0]


# ---------------------------------------------------------------------------
# Task 7.1b — Atomic claim
# ---------------------------------------------------------------------------

async def claim_for_scraping(url_id: int) -> bool:
    """
    Atomically sets status = 'currently_scraping' ONLY IF the current status
    is NOT already 'currently_scraping'.

    Uses a single UPDATE with a WHERE clause — NOT a separate SELECT + UPDATE.
    The two-step approach has a race condition where two simultaneous requests
    can both read 'not_scraped' and both proceed. This implementation prevents that.

    SQL equivalent:
        UPDATE pipeline.url_registry
        SET    status = 'currently_scraping', updated_at = NOW()
        WHERE  url_id = {url_id}
          AND  status != 'currently_scraping'
        RETURNING url_id

    Note: statuses 'scraped_raw' and 'stored_mainDB' ARE claimable — the Admin UI
    shows a warning popup before re-scraping, but the backend does not block it.

    Returns:
        True  — row was claimed (status was updated).
        False — row was already 'currently_scraping'; no update was made.
    """
    result = (
        get_client()
        .schema("pipeline")
        .table("url_registry")
        .update({"status": "currently_scraping"})
        .eq("url_id", url_id)
        .neq("status", "currently_scraping")
        .execute()
    )

    # If RETURNING returned a row, the update succeeded (claim granted).
    return bool(result.data)


# ---------------------------------------------------------------------------
# Task 7.1c — Status setters
# ---------------------------------------------------------------------------

async def set_status_scraped_raw(url_id: int) -> None:
    """
    Sets status = 'scraped_raw'.
    Called by the orchestrator after a successful upload (raw file is in Storage).
    """
    result = (
        get_client()
        .schema("pipeline")
        .table("url_registry")
        .update({"status": "scraped_raw"})
        .eq("url_id", url_id)
        .execute()
    )
    if not result.data:
        raise RuntimeError(
            f"set_status_scraped_raw() failed — url_id={url_id} not found or not updated."
        )


async def set_status_not_scraped(url_id: int) -> None:
    """
    Sets status = 'not_scraped'.
    Called by the orchestrator on failure to release the lock and allow retry.
    """
    result = (
        get_client()
        .schema("pipeline")
        .table("url_registry")
        .update({"status": "not_scraped"})
        .eq("url_id", url_id)
        .execute()
    )
    if not result.data:
        raise RuntimeError(
            f"set_status_not_scraped() failed — url_id={url_id} not found or not updated."
        )
