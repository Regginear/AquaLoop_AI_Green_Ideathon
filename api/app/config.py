import os
from pydantic import BaseModel
from functools import lru_cache

class Settings(BaseModel):
    app_name: str = "AquaLoop"
    secret_key: str = os.getenv("AQUALOOP_SECRET", "supersecretchange")
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 12
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./aqualoop.db")
    env: str = os.getenv("ENV", "development")

@lru_cache
def get_settings() -> Settings:
    return Settings()
