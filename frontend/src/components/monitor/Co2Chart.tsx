import { useEffect, useRef } from "react";

import { createCo2Chart } from "../../charts/renderCo2Smoothie";
import type { Co2WaveformResponse } from "../../types/co2";

type Props = {
  waveform: Co2WaveformResponse | null;
};

export function Co2Chart({ waveform }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<ReturnType<typeof createCo2Chart> | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    chartRef.current = createCo2Chart(canvasRef.current);
    return () => chartRef.current?.stop();
  }, []);

  useEffect(() => {
    if (waveform && chartRef.current) {
      chartRef.current.appendSamples(waveform.samples, waveform.sampleRateHz);
    }
  }, [waveform]);

  return (
    <div className="h-full min-h-[280px] w-full">
      <canvas ref={canvasRef} className="h-full w-full" width={1100} height={420} />
    </div>
  );
}

