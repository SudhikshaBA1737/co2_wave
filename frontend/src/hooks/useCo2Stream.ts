import { useEffect, useState } from "react";

import { fetchCo2Waveform } from "../services/apiClient";
import { connectCo2Stream } from "../services/wsClient";
import type { Co2WaveformResponse } from "../types/co2";

export function useCo2Stream() {
  const [waveform, setWaveform] = useState<Co2WaveformResponse | null>(null);
  const [connectionState, setConnectionState] = useState<"loading" | "connected" | "offline">("loading");

  useEffect(() => {
    let alive = true;

    fetchCo2Waveform()
      .then((payload) => {
        if (alive) {
          setWaveform(payload);
        }
      })
      .catch(() => setConnectionState("offline"));

    const socket = connectCo2Stream((payload) => {
      setWaveform(payload);
      setConnectionState("connected");
    });

    socket.addEventListener("open", () => setConnectionState("connected"));
    socket.addEventListener("close", () => setConnectionState("offline"));
    socket.addEventListener("error", () => setConnectionState("offline"));

    return () => {
      alive = false;
      socket.close();
    };
  }, []);

  return { waveform, setWaveform, connectionState };
}

