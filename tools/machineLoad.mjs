// What else is using this machine's CPU. Agent sessions in different projects can't see each other: one project's
// tests or runs slow another's, and a stopped run, a failed timing check or a recorded timing figure then misleads the
// session that reads it. A sample measures each process's CPU time over about a second, leaves out the caller's own
// process tree (itself, its descendants and its ancestors, but not its ancestors' other children), and names the rest
// that use at least LIST_CORES. Byte-identical in each project that uses it; the canonical copy is the owner's kit
// (agentic-harness tools/machineLoad.mjs, with machineLoad.d.mts for TypeScript callers).
//   const s = await sampleLoad();    s.busy: the others use at least BUSY_CORES between them
//   console.log(describeLoad(s, "at the start"));
// Windows only (PowerShell's Get-Process and Win32_Process); elsewhere, and on any failure, s.measured is false and
// the caller carries on.
import { spawn } from "node:child_process";
import { availableParallelism } from "node:os";

export const LIST_CORES = 0.25;
export const BUSY_CORES = 3;

const SCRIPT = `
$ErrorActionPreference = 'SilentlyContinue'
$a = @{}; foreach ($p in Get-Process) { $a[$p.Id] = $p.CPU }
$sw = [Diagnostics.Stopwatch]::StartNew()
Start-Sleep -Milliseconds 1000
$b = Get-Process
$ms = $sw.ElapsedMilliseconds
$w = @{}; foreach ($p in Get-CimInstance Win32_Process) { $w[[int]$p.ProcessId] = $p }
$rows = foreach ($p in $b) { $c = $w[$p.Id]; [pscustomobject]@{ pid = $p.Id; ppid = $c.ParentProcessId; name = $p.ProcessName; cpu0 = $a[$p.Id]; cpu1 = $p.CPU; cmd = $c.CommandLine } }
[pscustomobject]@{ ms = $ms; rows = @($rows) } | ConvertTo-Json -Compress -Depth 3
`;

// A command line without its executable's folder, cut to 120 characters.
export function shortCommand(cmd) {
  const s = cmd.trim();
  const end = s.startsWith('"') ? s.indexOf('"', 1) + 1 : s.indexOf(" ") < 0 ? s.length : s.indexOf(" ");
  const exe = s.slice(0, end || s.length).replace(/"/g, "").split(/[\\/]/).pop();
  const line = (exe + s.slice(end || s.length)).replace(/\s+/g, " ");
  return line.length > 120 ? line.slice(0, 119) + "…" : line;
}

// rows: [{pid, ppid, name, cpu0, cpu1, cmd}], CPU in seconds at the window's two ends; ms: the window.
export function summarize(rows, ms, self = process.pid, cores = availableParallelism()) {
  const kids = new Map();
  const parent = new Map();
  for (const r of rows) {
    parent.set(r.pid, r.ppid);
    if (!kids.has(r.ppid)) kids.set(r.ppid, []);
    kids.get(r.ppid).push(r.pid);
  }
  const own = new Set();
  for (const stack = [self]; stack.length > 0;) {
    const p = stack.pop();
    if (own.has(p)) continue;
    own.add(p);
    stack.push(...(kids.get(p) ?? []));
  }
  for (let p = parent.get(self), n = 0; p !== undefined && p !== null && n < 32 && !own.has(p); p = parent.get(p), n++) own.add(p);
  const groups = new Map();
  let others = 0;
  for (const r of rows) {
    if (own.has(r.pid) || r.pid === 0 || typeof r.cpu0 !== "number" || typeof r.cpu1 !== "number") continue;
    const used = (r.cpu1 - r.cpu0) / (ms / 1000);
    if (!(used > 0)) continue;
    others += used;
    const label = r.cmd ? shortCommand(r.cmd) : r.name;
    const g = groups.get(label) ?? { label, count: 0, cores: 0 };
    g.count++;
    g.cores += used;
    groups.set(label, g);
  }
  const named = [...groups.values()].filter((g) => g.cores >= LIST_CORES).sort((a, b) => b.cores - a.cores);
  return { measured: true, cores, others, busy: others >= BUSY_CORES, named };
}

export function sampleLoad(self = process.pid) {
  if (process.platform !== "win32") return Promise.resolve({ measured: false, reason: "Windows only" });
  return new Promise((resolve) => {
    const script = Buffer.from(SCRIPT, "utf16le").toString("base64");
    const ps = spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand", script], { windowsHide: true });
    let out = "";
    const timer = setTimeout(() => ps.kill(), 20000);
    ps.stdout.on("data", (d) => { out += d; });
    ps.on("error", () => { clearTimeout(timer); resolve({ measured: false, reason: "PowerShell didn't start" }); });
    ps.on("close", () => {
      clearTimeout(timer);
      try {
        const j = JSON.parse(out);
        resolve(summarize(j.rows, j.ms, self));
      } catch {
        resolve({ measured: false, reason: "PowerShell gave no sample" });
      }
    });
  });
}

export function describeLoad(s, when = "") {
  const head = `machine${when ? ` ${when}` : ""}:`;
  if (!s.measured) return `${head} not measured (${s.reason})`;
  const total = `other processes use ${s.others.toFixed(1)} of ${s.cores} cores`;
  if (s.named.length === 0) return `${head} quiet (${total})`;
  const list = s.named.slice(0, 8).map((g) => `  ${g.cores.toFixed(1)} cores: ${g.count > 1 ? `${g.count}x ` : ""}${g.label}`);
  return [`${head} ${s.busy ? "busy" : "light"} (${total})`, ...list].join("\n");
}
