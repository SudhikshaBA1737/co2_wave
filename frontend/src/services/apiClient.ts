import type { Co2UpdateRequest, Co2WaveformResponse } from "../types/co2";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export async function fetchCo2Waveform(): Promise<Co2WaveformResponse> {
  const response = await fetch(`${API_BASE_URL}/api/co2/waveform`);
  if (!response.ok) {
    throw new Error("Unable to load CO2 waveform");
  }
  return response.json();
}

export async function updateCo2(request: Co2UpdateRequest): Promise<Co2WaveformResponse> {
  const response = await fetch(`${API_BASE_URL}/api/co2/update`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Unable to update CO2 state");
  }

  return response.json();
}

