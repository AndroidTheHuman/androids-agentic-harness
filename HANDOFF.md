# Session handoff — 2026-12-07 · G001 founded (a new game project on the kit's lite tier) and the 2026-11-11 handoff merged · Opus 5.5

The owner asked for a new game project, G001, to be started with the kit. Its work lives in its own repo, `C:\Users\xande\G001` (`e659984`, docs only): a direction, a resource assessment, a design exploration, the v1 plan (brief 001) and the M1 brief (002), all waiting for the owner's review. This repo changed only for the start-of-session merge.

## Files changed
| File | Change | Type |
|---|---|---|
| `PROJECT_CONTEXT.md`, `docs/archive/CHANGELOG.md` | The 2026-11-11 handoff's proposed lines merged, with `<this commit>` set to `bfc7767` | docs |
| `HANDOFF.md` → `docs/archive/2026-11/HANDOFF_2026-11-11_readme-meta-response.md` | Archived after merging | docs |
| `docs/SESSION_LEDGER.md`, `docs/session-ledger.json` | `npm run sessions -- --current` | generated |

## Verification status

### The previous handoff's Check first items
**Status**: VERIFIED.
- `npm run check` (PowerShell) → 32/32 in 5 files, typecheck clean.
- `git log -1 --stat` → `bfc7767` holds the 8 files that handoff named.
- The README's paragraph "What the check proves, and when a session fails", read against `skills/session-handoff/SKILL.md` lines 26–43 and `templates/CLAUDE.lite.md:20,28`: the labels, the per-item check, the precedence order and "don't start the next brief" all match. The sentence about an oversized package rests on KNOWN INCOMPLETE ("partial") in step 2.

**Risk**: Low.

### The gate after this handoff was written
**Status**: VERIFIED. `npm run check` → 32/32 (run after this file was written; the docs budget counts it). **Risk**: Low.

## Check first next session
- [ ] `npm run check` → 32/32 in 5 files.
- [ ] `git -C C:/Users/xande/G001 log --oneline -1` → `e659984`, a docs-only founding commit.

## Known open issues
- G001's ledger command (`npm --prefix C:/Users/xande/agentic-harness run sessions -- --project=C:/Users/xande/G001 --ledger=C:/Users/xande/G001/docs --current`, in G001's `CLAUDE.md`) is untested. G001's first own session will run it. This founding session ran from this folder, so its row is in this repo's ledger.
- The game repo has moved on to `a8f735c`. Its two untracked files (`docs/DESIGN_NOTEBOOK.md`, `docs/ui/`) were there before this session and are unchanged. `evidence/NUMBERS.md` is still measured from `636f378`.
- Not pushed. `origin/main` is behind by `bfc7767` and this commit.

## Judgment calls
- **Merge the old handoff in a session about another repo, or leave it:** merged. The read order requires it before new work, and its checks were cheap.
- **Where G001 lives: inside the kit, or its own repo:** its own repo, as package C was. The owner named a dedicated folder.
- **G001's gate and ledger:** the gate is `npm run check` wrapping Godot's headless tests; the ledger runs from this clone (README, "Lite tier", the non-Node route). The handoff skill's copy in G001 names that command at its step 6.

## Questions for the owner
- Push `bfc7767` and this commit?
- Still open from 2026-11-11, for this repo's next step: another `meta/` review, the case study's third-person rewrite, or package D (deferred)?

## Session cost
`d7139070`: 45 calls, peak 208k, re-read 9.7M (sub-agents: 2 (4.3M, ≤159k)), 1 gates, 1/57 tool errors, 2 big reads. Flags: none · opus-5.5 xhigh · $7.39 (run before this file and G001's commit).
No flags.

[PROPOSED — not yet confirmed]
## Proposed changelog line
- 2026-12-07: The 2026-11-11 handoff merged (`<this commit>`). G001, a Godot game project, adopted the kit's lite tier in its own repo (`C:\Users\xande\G001`, `e659984`), the kit's first adopter that isn't Node: its gate wraps Godot's headless tests in `npm run check`, and its ledger runs from this clone.

## Proposed PROJECT_CONTEXT.md changes
- Now, new line after the README line: "- G001, a Godot game project, adopted the kit's lite tier on 2026-12-07 in `C:\Users\xande\G001` (`e659984`). It is the kit's first adopter that isn't Node: its gate wraps Godot's headless tests in `npm run check`, and its ledger runs from this clone with `--project`."
- Now, replaces "- The game repo is at commit `636f378` and clean; `evidence/NUMBERS.md` is measured from that commit." with "- `evidence/NUMBERS.md` is measured from the game repo's commit `636f378`. The game repo has moved on (`a8f735c` on 2026-12-07)."

---

# Addendum — 2026-12-09 · `investigative-inquiry` skill ported from G001 · Opus 5.5

Made by a subagent of a G001 session on 2026-12-09, after the owner answered "Yes, copy it to the kit" there. Its cost is in G001's ledger, not this repo's. The handoff above is unmerged and unchanged.

## Files changed
| File | Change | Type |
|---|---|---|
| `skills/investigative-inquiry/SKILL.md` | New: G001's skill @ `6e08d37`, generalized; "The capability" (the owner's specification) verbatim | docs |
| `README.md`, `CLAUDE.md`, `templates/CLAUDE.md` | The skill named in the `skills/` row, a full-tier row, and a skills-table row in each `CLAUDE.md` | docs |
| `docs/IDEAS.md` | `outside-review` with `codex exec --ephemeral` | docs |

## Verification status
**Status**: VERIFIED. `npm run check` → 32/32 in 5 files, typecheck clean (run after this section was written). "The capability" and the frontmatter compared byte for byte with G001's file: identical. `grep -n G001` on the skill → the port header and examples labelled G001. **Risk**: Low.

## Judgment calls
- **Header placement:** an HTML comment after the title, as the kit's other skills do, worded `Ported from … Changes:` (owner rule 4).
- **Description:** unchanged; it names no G001 document.
- **Kept, generalized, dropped:** G001's lessons stay as labelled examples; its paths, commands and decision rows became slots or generic statements; its owner's choice to commit returns stays only as the default.
- **`templates/CLAUDE.lite.md`:** not listed; it names only the two core skills.

[PROPOSED — not yet confirmed]
## Proposed changelog line
- 2026-12-09: `skills/investigative-inquiry` ported from G001 (`.claude/skills/investigative-inquiry/SKILL.md` @ `6e08d37`, `<this commit>`) at the owner's word: the owner's specification verbatim, G001's operating detail generalized into slots with its lessons as labelled examples; listed in the README, `CLAUDE.md` and `templates/CLAUDE.md`; `docs/IDEAS.md` parks `codex exec --ephemeral` for `outside-review`.

## Proposed PROJECT_CONTEXT.md changes
- The kit, replaces "- `skills/` holds session-handoff, brief-spec, preflight-check, outside-review, design-critique and typed-playtest; this repo's sessions read them by path." with "- `skills/` holds session-handoff, brief-spec, preflight-check, outside-review, design-critique, typed-playtest and investigative-inquiry; this repo's sessions read them by path."
- The kit, new line: "- `skills/investigative-inquiry` is ported from G001 @ `6e08d37` (2026-12-09); its "The capability" section is the owner's specification, kept verbatim."

---

# Addendum — 2026-12-14 · `tools/machineLoad.mjs` from G001 · Opus 5.5

Made by a G001 session on 2026-12-14, after the owner approved "written once in the kit and adopted by both" (G001 and the game repo) there: "yes, build it once part C commits". Its cost is in G001's ledger. The handoff and addendum above are unmerged and unchanged.

## Files changed
| File | Change | Type |
|---|---|---|
| `tools/machineLoad.mjs` | New: the canonical copy of G001's `tools/machine_load.mjs` (G001 `e65e1f4`, DIRECTION D92), byte-identical: samples every process's CPU for about a second outside the caller's own tree; busy from 3 cores | tool |
| `tools/machineLoad.d.mts`, `tests/machineLoad.test.ts` | New: its types for TypeScript callers; 5 tests of the own tree, the window, the threshold, the command lines and the report | tool, test |
| `README.md` | The `tools/` row names it | docs |

## Verification status
**Status**: VERIFIED. `npm run check` → typecheck clean, 37/37 in 6 files. SHA-256 of this `tools/machineLoad.mjs` and G001's copy match (`e80d44f4b68b05bd…`). The PowerShell side was run in G001: quiet 1.6 of 12 cores; beside an 11-thread burner, busy at 6–7 cores, the burner named. **Risk**: Low.

## Judgment calls
- **No port header:** owner rule 4 covers a file taken from another project. This file is the kit's own, written for both projects at once, and every copy stays byte-identical, so its header names the kit as canonical instead.
- **Plain `.mjs` with a `.d.mts`, not `.ts`:** G001's tools are plain Node, and importing `.ts` there would need type stripping and print its warning on every gate.

[PROPOSED — not yet confirmed]
## Proposed changelog line
- 2026-12-14: `tools/machineLoad.mjs` from G001 (`e65e1f4`, `<this commit>`) at the owner's word: what else uses the machine's CPU, so a gate beside another project's session can say so; `machineLoad.d.mts` and 5 tests; listed in the README.

## Proposed PROJECT_CONTEXT.md changes
- The kit, new line: "- `tools/machineLoad.mjs` (2026-12-14, from G001's D92) samples the machine's other CPU load outside the caller's process tree; projects copy it byte for byte (G001 `tools/machine_load.mjs`), with `machineLoad.d.mts` for TypeScript."
