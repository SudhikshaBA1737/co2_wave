from app.generator.co2_generator import generate_co2_waveform
from app.models.co2_waveform import Co2State


def test_waveform_has_requested_sample_count() -> None:
    samples = generate_co2_waveform(Co2State(), seconds=5.0, sample_rate_hz=100)
    assert len(samples) == 500


def test_waveform_reaches_etco2() -> None:
    state = Co2State(etco2=42.0, respiratory_rate=12.0, baseline=0.0)
    samples = generate_co2_waveform(state, seconds=5.0, sample_rate_hz=100)
    assert max(sample.co2 for sample in samples) == 42.0


def test_waveform_respects_baseline() -> None:
    state = Co2State(etco2=35.0, respiratory_rate=20.0, baseline=4.0)
    samples = generate_co2_waveform(state, seconds=3.0, sample_rate_hz=100)
    assert min(sample.co2 for sample in samples) >= 4.0


def test_normal_plateau_occupies_about_half_the_breath() -> None:
    state = Co2State(etco2=40.0, respiratory_rate=12.0, baseline=0.0)
    samples = generate_co2_waveform(state, seconds=5.0, sample_rate_hz=100)
    plateau_samples = [sample for sample in samples if sample.co2 >= 39.0]
    assert 0.40 <= len(plateau_samples) / len(samples) <= 0.50


def test_normal_plateau_is_nearly_flat() -> None:
    state = Co2State(etco2=40.0, respiratory_rate=12.0, baseline=0.0, plateau_slope=0.02)
    samples = generate_co2_waveform(state, seconds=5.0, sample_rate_hz=100)
    plateau_values = [sample.co2 for sample in samples if sample.co2 >= 39.2]
    assert max(plateau_values) - min(plateau_values) <= 0.8
