import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import App from "./App";

vi.mock("./charts/renderCo2Smoothie", () => ({
  createCo2Chart: () => ({
    appendSamples: vi.fn(),
    stop: vi.fn(),
  }),
}));

vi.mock("./hooks/useCo2Stream", () => ({
  useCo2Stream: () => ({
    waveform: {
      state: {
        etco2: 38,
        respiratory_rate: 14,
        baseline: 0,
        upstroke_fraction: 0.12,
        plateau_slope: 0.1,
      },
      sampleRateHz: 100,
      samples: [],
    },
    setWaveform: vi.fn(),
    connectionState: "connected",
  }),
}));

describe("App", () => {
  it("renders CO2 monitor controls", () => {
    render(<App />);
    expect(screen.getByText("CO2")).toBeInTheDocument();
    expect(screen.getByText("Instructor")).toBeInTheDocument();
    expect(screen.getByText("ETCO2")).toBeInTheDocument();
  });
});
