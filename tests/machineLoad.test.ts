// The machine's other load (tools/machineLoad.mjs): what counts as the caller's own, how a window turns CPU seconds
// into cores, when the machine is busy, and the report's lines. sampleLoad's PowerShell side is exercised by the
// projects that call it (G001's gate, D92), not here.

import { describe, expect, it } from 'vitest';
import { BUSY_CORES, describeLoad, shortCommand, summarize, type LoadRow } from '../tools/machineLoad.mjs';

const row = (pid: number, ppid: number, cpu1: number, cmd: string | null = `proc${pid}`): LoadRow => ({
  pid,
  ppid,
  name: `p${pid}`,
  cpu0: 0,
  cpu1,
  cmd,
});

// The caller is 10, under its agent 5, under 1. 11 is the caller's child; 20 and 21 are another run under the same
// agent; 30 is a desktop process; 0 is the idle process.
const tree: LoadRow[] = [
  row(1, 0, 0.5),
  row(5, 1, 0.9),
  row(10, 5, 1),
  row(11, 10, 4),
  row(20, 5, 3, 'node other.mjs'),
  row(21, 5, 2, 'node other.mjs'),
  row(30, 1, 0.1),
  row(0, 0, 12),
];

describe('summarize', () => {
  it("leaves out the caller, its descendants and its ancestors, but not its ancestors' other children", () => {
    const s = summarize(tree, 1000, 10, 12);
    expect(s.named).toEqual([{ label: 'node other.mjs', count: 2, cores: 5 }]);
    expect(s.others).toBeCloseTo(5.1);
    expect(s.busy).toBe(true);
    expect(s.cores).toBe(12);
  });

  it('turns CPU seconds into cores over the window', () => {
    const s = summarize(tree, 2000, 10, 12);
    expect(s.named[0]?.cores).toBeCloseTo(2.5);
  });

  it('is busy from BUSY_CORES and skips processes without CPU readings', () => {
    const under = summarize([row(10, 1, 0), row(20, 1, BUSY_CORES - 0.1)], 1000, 10, 12);
    expect(under.busy).toBe(false);
    const at = summarize([row(10, 1, 0), row(20, 1, BUSY_CORES)], 1000, 10, 12);
    expect(at.busy).toBe(true);
    const blind = summarize([row(10, 1, 0), { ...row(20, 1, 9), cpu1: null }], 1000, 10, 12);
    expect(blind.others).toBe(0);
  });
});

describe('shortCommand', () => {
  it("drops the executable's folder and cuts long lines", () => {
    expect(shortCommand('"C:\\Program Files\\nodejs\\node.exe" C:/x/burn.mjs 3')).toBe('node.exe C:/x/burn.mjs 3');
    expect(shortCommand('C:\\Windows\\a.exe   --x')).toBe('a.exe --x');
    expect(shortCommand('godot.exe')).toBe('godot.exe');
    const long = shortCommand(`node.exe ${'y'.repeat(300)}`);
    expect(long).toHaveLength(120);
    expect(long.endsWith('…')).toBe(true);
  });
});

describe('describeLoad', () => {
  it('says when nothing was measured, when the machine was quiet, and names the groups when it was not', () => {
    expect(describeLoad({ measured: false, reason: 'Windows only' }, 'at the end')).toBe(
      'machine at the end: not measured (Windows only)',
    );
    expect(describeLoad(summarize([row(10, 1, 0), row(20, 1, 0.1)], 1000, 10, 12))).toBe(
      'machine: quiet (other processes use 0.1 of 12 cores)',
    );
    expect(describeLoad(summarize(tree, 1000, 10, 12), 'at the start').split('\n')).toEqual([
      'machine at the start: busy (other processes use 5.1 of 12 cores)',
      '  5.0 cores: 2x node other.mjs',
    ]);
  });
});
