declare module "smoothie" {
  export class TimeSeries {
    append(timestamp: number, value: number): void;
    clear(): void;
  }

  export class SmoothieChart {
    constructor(options?: Record<string, unknown>);
    addTimeSeries(series: TimeSeries, options?: Record<string, unknown>): void;
    streamTo(canvas: HTMLCanvasElement, delay?: number): void;
    stop(): void;
  }
}
