import type { Co2WaveformResponse } from "../types/co2";

const WS_BASE_URL = import.meta.env.VITE_WS_BASE_URL ?? "ws://localhost:8000";

export function connectCo2Stream(onMessage: (payload: Co2WaveformResponse) => void): WebSocket {
  const socket = new WebSocket(`${WS_BASE_URL}/ws/co2`);

  socket.addEventListener("message", (event) => {
    onMessage(JSON.parse(event.data));
  });

  return socket;
}

