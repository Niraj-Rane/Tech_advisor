"""
Phase 4 — Task 4.1: Supabase Storage Upload and Delete Helpers

Operates on the private 'raw_files' bucket using the service role client,
which bypasses Row Level Security (RLS).
"""

import logging

from app.core.supabase_client import get_client

logger = logging.getLogger(__name__)

BUCKET = "raw_files"


async def upload_file(path: str, file_bytes: bytes, content_type: str) -> str:
    """
    Uploads file_bytes to the raw_files bucket at the given path.

    Args:
        path:         Storage path relative to the bucket root,
                      e.g. "samsung/galaxy-s25/GSMarena/samsung-galaxy-s25-gsm-21-02-26-22-10-00.md"
        file_bytes:   Raw bytes to upload.
        content_type: MIME type, e.g. "text/markdown" or "image/webp".

    Returns:
        The storage path string (same as the input path).

    Raises:
        Exception: On any upload failure — propagated to the orchestrator.
    """
    response = get_client().storage.from_(BUCKET).upload(
        path=path,
        file=file_bytes,
        file_options={"content-type": content_type},
    )
    if hasattr(response, "error") and response.error:
        raise RuntimeError(
            f"Storage upload failed for path '{path}': {response.error}"
        )
    logger.info("Uploaded to raw_files: %s (%d bytes)", path, len(file_bytes))
    return path


async def delete_file(path: str) -> None:
    """
    Deletes a file from the raw_files bucket at the given path.

    Used by the orchestrator to clean up orphaned files when a partial
    upload succeeds but a later step (DB insert, etc.) fails.

    Does NOT raise if the file does not exist — silent no-op is correct here,
    because cleanup must be best-effort and must never shadow the original error.

    Args:
        path: Storage path relative to the bucket root.
    """
    try:
        get_client().storage.from_(BUCKET).remove([path])
        logger.info("Deleted from raw_files: %s", path)
    except Exception as e:
        # Log but swallow — a missing file during cleanup must not crash
        # the failure path that is already handling a real error.
        logger.warning("delete_file silent error (path=%s): %s", path, e)
