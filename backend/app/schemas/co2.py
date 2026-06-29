from pydantic import BaseModel, Field

from app.models.co2_waveform import Co2Sample, Co2State


class Co2UpdateRequest(BaseModel):
    etco2: float | None = Field(default=None, ge=5.0, le=90.0)
    respiratoryRate: float | None = Field(default=None, ge=4.0, le=60.0)
    baseline: float | None = Field(default=None, ge=0.0, le=20.0)
    upstrokeFraction: float | None = Field(default=None, ge=0.03, le=0.2)
    plateauSlope: float | None = Field(default=None, ge=0.0, le=0.12)


class Co2StateResponse(BaseModel):
    state: Co2State


class Co2WaveformResponse(BaseModel):
    state: Co2State
    sampleRateHz: int
    samples: list[Co2Sample]
