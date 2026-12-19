"""Application settings for Xobiya ERP using Pydantic."""

import os
from decimal import Decimal
from pathlib import Path
from pydantic import BaseModel, Field, validator
from typing import List, Optional

BASE_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseModel):
    """Application settings using Pydantic BaseModel."""
    
    # Server config
    app_name: str = "Xobiya ERP API"
    app_version: str = "1.0.0"
    debug: bool = False
    host: str = "0.0.0.0"
    port: int = 8000
    
    # Database
    database_url: str = Field(
        default="postgresql://xobiya:xobiya@localhost:5432/xobiya_erp"
    )
    
    # JWT
    secret_key: str = Field(default="change-me-in-production")
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 1440  # 24 hours
    
    # Currency
    default_currency: str = "ETB"  # Ethiopian Birr
    
    # Supported languages
    languages: List[str] = ["en", "am"]  # English, Amharic
    
    # Multi-currency
    enable_multi_currency: bool = True
    currency_conversion_api: str = "https://api.exchangerate.host/latest"
    
    # File upload
    max_upload_size: int = 10 * 1024 * 1024  # 10MB
    upload_dir: Path = Field(default_factory=lambda: BASE_DIR / "uploads")
    
    # CORS
    backend_cors_origins: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]
    
    model_config = {"populate_by_name": True, "case": "lower"}


# Load settings
settings = Settings()  # type: ignore

# Ensure upload directory exists
settings.upload_dir.mkdir(parents=True, exist_ok=True)