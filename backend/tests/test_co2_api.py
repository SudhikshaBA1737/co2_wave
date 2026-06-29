from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_update_returns_waveform() -> None:
    response = client.post("/api/co2/update", json={"etco2": 45, "respiratoryRate": 16})
    assert response.status_code == 200
    body = response.json()
    assert body["state"]["etco2"] == 45
    assert body["state"]["respiratory_rate"] == 16
    assert len(body["samples"]) > 0

