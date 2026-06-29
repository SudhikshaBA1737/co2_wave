from __future__ import annotations

import math

import numpy as np

from app.models.co2_waveform import Co2Sample, Co2State


def _smoothstep(x: np.ndarray) -> np.ndarray:
    clamped = np.clip(x, 0.0, 1.0)
    return clamped * clamped * (3.0 - 2.0 * clamped)


def _sigmoid(x: np.ndarray, steepness: float = 14.0) -> np.ndarray:
    centered = (np.clip(x, 0.0, 1.0) - 0.5) * steepness
    raw = 1.0 / (1.0 + np.exp(-centered))
    low = 1.0 / (1.0 + math.exp(steepness / 2.0))
    high = 1.0 / (1.0 + math.exp(-steepness / 2.0))
    return (raw - low) / (high - low)


def _exp_decay(x: np.ndarray, steepness: float = 6.0) -> np.ndarray:
    progress = np.clip(x, 0.0, 1.0)
    raw = np.exp(-steepness * progress)
    floor = math.exp(-steepness)
    return (raw - floor) / (1.0 - floor)


def _co2_at_phase(phase: np.ndarray, state: Co2State) -> np.ndarray:
    baseline = state.baseline
    amplitude = max(state.etco2 - baseline, 0.0)
    upstroke_start = 0.30
    upstroke_end = upstroke_start + state.upstroke_fraction
    plateau_end = min(upstroke_end + 0.45, 0.88)
    downstroke_end = 0.96

    values = np.full_like(phase, baseline, dtype=float)

    upstroke_mask = (phase >= upstroke_start) & (phase < upstroke_end)
    upstroke_progress = (phase[upstroke_mask] - upstroke_start) / (upstroke_end - upstroke_start)
    plateau_entry = baseline + amplitude * (1.0 - state.plateau_slope)
    values[upstroke_mask] = baseline + (plateau_entry - baseline) * _sigmoid(upstroke_progress)

    plateau_mask = (phase >= upstroke_end) & (phase < plateau_end)
    plateau_progress = (phase[plateau_mask] - upstroke_end) / (plateau_end - upstroke_end)
    values[plateau_mask] = plateau_entry + amplitude * state.plateau_slope * plateau_progress

    downstroke_mask = (phase >= plateau_end) & (phase < downstroke_end)
    downstroke_progress = (phase[downstroke_mask] - plateau_end) / (downstroke_end - plateau_end)
    values[downstroke_mask] = baseline + amplitude * _exp_decay(downstroke_progress)

    inspiratory_mask = phase >= downstroke_end
    values[inspiratory_mask] = baseline

    return np.clip(values, baseline, state.etco2)


def generate_co2_waveform(
    state: Co2State,
    seconds: float,
    sample_rate_hz: int,
) -> list[Co2Sample]:
    sample_count = max(1, int(math.ceil(seconds * sample_rate_hz)))
    t = np.arange(sample_count, dtype=float) / sample_rate_hz
    breath_period = 60.0 / state.respiratory_rate
    phase = (t % breath_period) / breath_period
    values = _co2_at_phase(phase, state)
    return [Co2Sample(t=round(float(x), 4), co2=round(float(y), 3)) for x, y in zip(t, values)]
