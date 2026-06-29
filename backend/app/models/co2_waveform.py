from pydantic import BaseModel, Field


class Co2State(BaseModel):
    etco2: float = Field(default=38.0, ge=5.0, le=90.0)
    respiratory_rate: float = Field(default=14.0, ge=4.0, le=60.0)
    baseline: float = Field(default=0.0, ge=0.0, le=20.0)
    upstroke_fraction: float = Field(default=0.08, ge=0.03, le=0.2)
    plateau_slope: float = Field(default=0.02, ge=0.0, le=0.12)


class Co2Sample(BaseModel):
    t: float
    co2: float
