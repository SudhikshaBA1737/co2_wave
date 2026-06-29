import { Send } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

import { updateCo2 } from "../../services/apiClient";
import type { Co2State, Co2WaveformResponse } from "../../types/co2";

type Props = {
  state: Co2State | null;
  onUpdate: (payload: Co2WaveformResponse) => void;
};

export function InstructorPanel({ state, onUpdate }: Props) {
  const [etco2, setEtco2] = useState(38);
  const [respiratoryRate, setRespiratoryRate] = useState(14);
  const [baseline, setBaseline] = useState(0);
  const [upstrokeFraction, setUpstrokeFraction] = useState(0.08);
  const [plateauSlope, setPlateauSlope] = useState(0.02);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!state) {
      return;
    }

    setEtco2(state.etco2);
    setRespiratoryRate(state.respiratory_rate);
    setBaseline(state.baseline);
    setUpstrokeFraction(state.upstroke_fraction);
    setPlateauSlope(state.plateau_slope);
  }, [state]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    try {
      const payload = await updateCo2({
        etco2,
        respiratoryRate,
        baseline,
        upstrokeFraction,
        plateauSlope,
      });
      onUpdate(payload);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full border border-[#263532] bg-monitor-panel p-5 lg:w-[340px]">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-[#f6faf6]">Instructor</h2>
        <p className="mt-1 text-sm text-monitor-muted">Scenario waveform controls</p>
      </div>

      <Slider label="ETCO2" unit="mmHg" min={5} max={90} step={1} value={etco2} onChange={setEtco2} />
      <Slider label="Respiratory Rate" unit="/min" min={4} max={60} step={1} value={respiratoryRate} onChange={setRespiratoryRate} />
      <Slider label="Inspired CO2" unit="mmHg" min={0} max={20} step={0.5} value={baseline} onChange={setBaseline} />
      <Slider label="Upstroke" unit="" min={0.03} max={0.2} step={0.01} value={upstrokeFraction} onChange={setUpstrokeFraction} />
      <Slider label="Plateau Slope" unit="" min={0} max={0.12} step={0.01} value={plateauSlope} onChange={setPlateauSlope} />

      <button
        type="submit"
        className="mt-5 flex h-11 w-full items-center justify-center gap-2 border border-monitor-line bg-monitor-line px-4 text-sm font-semibold text-[#11140d] transition hover:bg-[#ffe77f]"
        disabled={isSaving}
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {isSaving ? "Updating" : "Update"}
      </button>
    </form>
  );
}

type SliderProps = {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
};

function Slider({ label, unit, min, max, step, value, onChange }: SliderProps) {
  return (
    <label className="mb-4 block">
      <span className="mb-2 flex items-center justify-between text-sm text-[#dce8e3]">
        <span>{label}</span>
        <span className="font-mono text-monitor-line">
          {value}
          {unit ? ` ${unit}` : ""}
        </span>
      </span>
      <input
        className="h-2 w-full accent-monitor-line"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}
