from pydantic import BaseModel


class Settings(BaseModel):
    app_name: str = "CO2 Monitor"
    sample_rate_hz: int = 100
    waveform_seconds: float = 5.0
    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]


settings = Settings()

