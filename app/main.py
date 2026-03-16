"""
Raw Data Pipeline — FastAPI Application Entry Point

Startup:
  - Validates all required environment variables (see app/core/config.py)
  - Mounts the admin router

Run with:
  uvicorn app.main:app --reload
"""

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.core.config import validate_config
from app.api import admin

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s  %(levelname)-8s  %(name)s  %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Runs once on server startup before accepting requests."""
    validate_config()
    logger.info("Raw pipeline backend started.")
    yield
    logger.info("Raw pipeline backend shut down.")


app = FastAPI(
    title="Raw Data Pipeline — Admin API",
    description="Backend for the phone specs raw data scraping pipeline.",
    version="0.1.0",
    lifespan=lifespan,
)

app.include_router(admin.router)
