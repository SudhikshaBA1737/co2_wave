export type Co2State = {
  etco2: number;
  respiratory_rate: number;
  baseline: number;
  upstroke_fraction: number;
  plateau_slope: number;
};

export type Co2Sample = {
  t: number;
  co2: number;
};

export type Co2WaveformResponse = {
  state: Co2State;
  sampleRateHz: number;
  samples: Co2Sample[];
};

export type Co2UpdateRequest = {
  etco2?: number;
  respiratoryRate?: number;
  baseline?: number;
  upstrokeFraction?: number;
  plateauSlope?: number;
};

