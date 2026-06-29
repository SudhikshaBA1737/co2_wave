import { InstructorPanel } from "../components/controls/InstructorPanel";
import { PatientMonitor } from "../components/monitor/PatientMonitor";
import { useCo2Stream } from "../hooks/useCo2Stream";

export function Co2MonitorPage() {
  const { waveform, setWaveform, connectionState } = useCo2Stream();

  return (
    <main className="min-h-screen bg-monitor-bg p-3 text-[#eef6f2] sm:p-5">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-4 lg:flex-row">
        <PatientMonitor waveform={waveform} connectionState={connectionState} />
        <InstructorPanel state={waveform?.state ?? null} onUpdate={setWaveform} />
      </div>
    </main>
  );
}

