// Types for machineLoad.mjs, for TypeScript callers. Keep in step with it; the .mjs stays byte-identical across the
// projects that copy it.
export declare const LIST_CORES: number;
export declare const BUSY_CORES: number;

export interface LoadRow {
  pid: number;
  ppid: number | null;
  name: string;
  cpu0: number | null;
  cpu1: number | null;
  cmd: string | null;
}

export interface LoadGroup {
  label: string;
  count: number;
  cores: number;
}

export interface MeasuredLoad {
  measured: true;
  cores: number;
  others: number;
  busy: boolean;
  named: LoadGroup[];
}

export interface UnmeasuredLoad {
  measured: false;
  reason: string;
  busy?: undefined;
}

export type LoadSample = MeasuredLoad | UnmeasuredLoad;

export declare function shortCommand(cmd: string): string;
export declare function summarize(rows: LoadRow[], ms: number, self?: number, cores?: number): MeasuredLoad;
export declare function sampleLoad(self?: number): Promise<LoadSample>;
export declare function describeLoad(s: LoadSample, when?: string): string;
