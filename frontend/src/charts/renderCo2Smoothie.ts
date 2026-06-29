import { SmoothieChart, TimeSeries } from "smoothie";

import type { Co2Sample } from "../types/co2";

export function createCo2Chart(canvas: HTMLCanvasElement) {
  const series = new TimeSeries();
  let playbackTimer: number | undefined;
  const chart = new SmoothieChart({
    millisPerPixel: 18,
    grid: {
      strokeStyle: "rgba(242, 212, 92, 0.13)",
      fillStyle: "#050607",
      lineWidth: 1,
      millisPerLine: 1000,
      verticalSections: 4,
    },
    labels: {
      fillStyle: "rgba(238, 246, 242, 0.55)",
      fontSize: 11,
    },
    minValue: 0,
    maxValue: 70,
    interpolation: "linear",
    responsive: true,
  });

  chart.addTimeSeries(series, {
    strokeStyle: "#f2d45c",
    lineWidth: 3,
  });
  chart.streamTo(canvas, 0);

  return {
    appendSamples(samples: Co2Sample[], sampleRateHz: number) {
      const sampleMs = 1000 / sampleRateHz;
      let sampleIndex = 0;

      if (playbackTimer !== undefined) {
        window.clearInterval(playbackTimer);
      }

      series.clear();
      playbackTimer = window.setInterval(() => {
        const sample = samples[sampleIndex];
        if (!sample) {
          return;
        }

        series.append(Date.now(), sample.co2);
        sampleIndex = (sampleIndex + 1) % samples.length;
      }, sampleMs);
    },
    stop() {
      if (playbackTimer !== undefined) {
        window.clearInterval(playbackTimer);
      }
      chart.stop();
    },
  };
}
