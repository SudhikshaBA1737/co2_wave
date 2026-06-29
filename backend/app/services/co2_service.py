from app.core.config import settings
from app.generator.co2_generator import generate_co2_waveform
from app.models.co2_waveform import Co2State
from app.schemas.co2 import Co2UpdateRequest, Co2WaveformResponse


class Co2Service:
    def __init__(self) -> None:
        self._state = Co2State()

    @property
    def state(self) -> Co2State:
        return self._state

    def update(self, request: Co2UpdateRequest) -> Co2State:
        updates: dict[str, float] = {}
        if request.etco2 is not None:
            updates["etco2"] = request.etco2
        if request.respiratoryRate is not None:
            updates["respiratory_rate"] = request.respiratoryRate
        if request.baseline is not None:
            updates["baseline"] = request.baseline
        if request.upstrokeFraction is not None:
            updates["upstroke_fraction"] = request.upstrokeFraction
        if request.plateauSlope is not None:
            updates["plateau_slope"] = request.plateauSlope

        self._state = self._state.model_copy(update=updates)
        return self._state

    def waveform(self) -> Co2WaveformResponse:
        samples = generate_co2_waveform(
            state=self._state,
            seconds=settings.waveform_seconds,
            sample_rate_hz=settings.sample_rate_hz,
        )
        return Co2WaveformResponse(
            state=self._state,
            sampleRateHz=settings.sample_rate_hz,
            samples=samples,
        )


co2_service = Co2Service()

