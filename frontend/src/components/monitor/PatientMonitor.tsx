import { Activity } from "lucide-react";

import type { Co2WaveformResponse } from "../../types/co2";
import { Co2Chart } from "./Co2Chart";

type Props = {
  waveform: Co2WaveformResponse | null;
  connectionState: "loading" | "connected" | "offline";
};

export function PatientMonitor({ waveform, connectionState }: Props) {
  const state = waveform?.state;

  return (
    <section className="flex min-h-[520px] flex-1 flex-col border border-[#1f2d2b] bg-monitor-bg">
      <div className="flex items-center justify-between border-b border-[#1f2d2b] px-5 py-3">
        <div className="flex items-center gap-3">
          <Activity className="h-5 w-5 text-monitor-line" aria-hidden="true" />
          <div>
            <h1 className="text-lg font-semibold tracking-normal text-[#f6faf6]">CO2</h1>
            <p className="text-xs uppercase tracking-[0.18em] text-monitor-muted">Capnography Simulation</p>
          </div>
        </div>
        <div className="text-right text-xs uppercase tracking-[0.16em] text-monitor-muted">{connectionState}</div>
      </div>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1fr_170px]">
        <div className="min-h-[360px] p-4">
          <Co2Chart waveform={waveform} />
        </div>
        <aside className="border-t border-[#1f2d2b] p-5 lg:border-l lg:border-t-0">
          <div className="text-xs uppercase tracking-[0.18em] text-monitor-muted">EtCO2</div>
          <div className="mt-2 font-mono text-6xl font-semibold leading-none text-monitor-line">
            {state ? Math.round(state.etco2) : "--"}
          </div>
          <div className="mt-1 text-sm text-monitor-muted">mmHg</div>

          <div className="mt-8 text-xs uppercase tracking-[0.18em] text-monitor-muted">RR</div>
          <div className="mt-2 font-mono text-4xl font-semibold leading-none text-[#eef6f2]">
            {state ? Math.round(state.respiratory_rate) : "--"}
          </div>
          <div className="mt-1 text-sm text-monitor-muted">/min</div>

          <div className="mt-8 text-xs uppercase tracking-[0.18em] text-monitor-muted">Inspired</div>
          <div className="mt-2 font-mono text-3xl font-semibold leading-none text-[#eef6f2]">
            {state ? state.baseline.toFixed(1) : "--"}
          </div>
          <div className="mt-1 text-sm text-monitor-muted">mmHg</div>
        </aside>
      </div>
    </section>
  );
}

