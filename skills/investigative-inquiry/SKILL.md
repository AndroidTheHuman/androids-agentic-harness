---
name: investigative-inquiry
description: Develop the understanding a consequential decision needs. Judge whether an uncertainty is worth investigating, commission evidence from subagents (or execute a commission yourself) in a disposable clone, check and interpret returns, decide whether to continue, and keep what was learned. Use when the owner commissions an inquiry, when a returned commission needs its next step, or when a consequential uncertainty or an unjustified premise blocks a decision. Not for routine fixes, building a brief, or open-ended criticism.
---

# Investigative inquiry

<!-- Ported from G001 .claude/skills/investigative-inquiry/SKILL.md @ 6e08d37. Changes: "The capability"
     is kept verbatim: it is the owner's own specification, pasted into a G001 session on 2026-12-09, and
     names no project. "In G001" became "In a project": its paths, commands and documents are slots, filled
     from the table at its top; references to G001's decision rows (outside reads, output pruning) became
     generic statements; lessons that carry evidence stay as examples marked G001 or follow-up-001; Godot
     commands are dropped or kept as marked examples; game words (play, encounter, tick) became general
     ones, with the game's kept as examples. The description needed no change. In G001 the skill was still
     a candidate, not project policy; a project that adopts it records that as its own decision. -->

## The capability

**Purpose.** Develop consequential understanding of a project through independent question formulation, critical examination, evidence acquisition, abstraction and revision. The purpose is not to maximise criticism, investigative activity or the number of findings. It is to improve the quality of understanding and decisions at a justified cost.

**Intellectual authority.** The investigator may question objectives, assumptions, approved proposals, evaluative criteria, interpretations and investigative methods. Authority to question a decision does not imply authority to change it. Respect project-specific implementation authority, creative ownership and execution boundaries.

**Investigative judgment.** Recognise when the available understanding is insufficient for a consequential decision. Consider whether the uncertainty:

- could materially change a decision, design principle or understanding;
- has plausible competing explanations;
- can be reduced through further evidence;
- has implications beyond the immediate case;
- is appropriately investigated at the project's current stage;
- justifies the expected cost relative to other available work.

These are considerations for judgment, not a mandatory scoring system. An unanswered question does not by itself justify investigation.

**Developing understanding.** Follow relevant relationships across systems and abstraction levels. Distinguish observations, explanations, hypotheses, design principles, adopted decisions and unresolved uncertainties. When a concrete finding has broader implications, derive and examine them. Apply useful abstractions to other relevant cases where doing so is justified. Investigate successful mechanisms as well as failures. Do not mistake abstract sophistication for useful understanding.

**Evidence and methods.** Evaluate whether existing evidence establishes the claim it is used for. When it does not, identify the missing properties of the evidence. Select, adapt or devise a method that fits the uncertainty.

- Prefer observations that discriminate between plausible explanations, and compare alternatives under matched conditions where practical.
- Recognise when a fixture, metric, viewpoint or automated policy removes or obscures the phenomenon.
- Validate newly built apparatus well enough for its intended use.
- Keep mechanical, behavioural and experiential evidence distinct.

**Delegation.** Acquire evidence directly when appropriate. Delegate when another agent's access, capabilities, independence or available context would materially improve the investigation.

- A commission communicates the question, its significance, relevant context, evidential requirements, permitted scope and expected deliverables.
- Give enough direction to establish the objective without needlessly prescribing the executor's method. Let the executor adapt inadequate methods, report unexpected observations and propose better alternatives within authorised boundaries.
- The principal investigator remains responsible for interpreting returned evidence and allocating investigative effort.

**Reassessment and continuation.** Treat returned evidence as an opportunity to revise understanding, not merely to confirm existing conclusions. Ask whether the investigation changed the question, exposed an inadequate assumption, invalidated a criterion or revealed a more consequential uncertainty. Then decide afresh whether further investigation is justified.

Continuation is optional. Do not generate follow-up commissions merely because more questions can be formulated. Conclude, defer, redirect or continue according to the expected value of further inquiry. Respect the authorised resource budget, and escalate when more resources or permissions are needed.

**Knowledge retention.** Preserve consequential results in a form useful to future agents. Where justified, distinguish:

- concrete observations and their provenance;
- explanatory models and their limitations;
- candidate design principles and their boundaries;
- reusable investigative techniques;
- unresolved questions, and the circumstances under which to revisit them.

Do not automatically promote candidate principles into adopted project policy.

**Invocation.** This capability may be explicitly commissioned, or invoked during ordinary development work when a consequential uncertainty, an inadequately justified premise or a limitation of evidence warrants it. Routine work is not expanded into open-ended investigation without justification. Minimise unnecessary owner involvement, and escalate decisions that genuinely require owner authority, creative judgment or human experiential evidence.

## In a project

The operating detail, learned in one project's first inquiry (two commissions), with that project's paths turned into slots. Fill the slots in your copy.

### What a project fills in

| Slot | What it is | For example |
|---|---|---|
| `<inquiry folder>` | One folder per inquiry, in the repo: the returns and the inquiry record | `docs/follow-up-NNN/` |
| `<durable folder>` | Raw evidence outside the repo (probes, logs, scripts), never pruned, because returns cite it | `<project>-investigations/follow-up-NNN/` beside the repo |
| `<clone command>` | How a disposable clone at a revision is made, and where | `git clone <repo> <scratchpad dir>`, then `git -C <scratchpad dir> checkout <rev>` |
| `<gate>` | The project's full test command, and how to run one file | `npm run check`; `npm run check -- --only=<probe>` |
| `<labels document>` | The project's status labels and its decision register | `docs/DIRECTION.md`, or the plan with its revisions |
| `<handoff>`, `<changelog>` | Where a session proposes `[PROPOSED]` lines (`session-handoff`), and the log they merge into | `HANDOFF.md` or `docs/SESSION_HANDOFF_<date>.md`; `docs/archive/CHANGELOG.md` |

### Authority and the project's rules

- **Labels.** Findings use the labels in `<labels document>`.
  - A claim about how the product feels to use is a hypothesis until human use settles it (in a game, play).
  - Explanatory models and candidate principles are recorded as candidates in the inquiry record. They enter `<labels document>` only by the owner's word, or as a delegated decision recorded with its reason.
  - An inquiry decides what to investigate next. It doesn't decide the product: behaviour, tuning, content and design change only through a brief, or with the owner's word.
  - A consequential project decision that a session actually makes still goes to the decision register, with its reason, as the project's rules require. Closing a line of inquiry is not such a decision; record it in the inquiry record.
- **Scope.** An owner-commissioned inquiry sets its own scope (the owner's word comes first). If a commission puts start-of-session steps out of scope, such as merging a waiting handoff, say so in the return so the next brief session does them. Invoked during brief work, an inquiry is allowed only for an uncertainty that blocks a decision the brief needs. Otherwise park the question as a dated line in `docs/IDEAS.md`, or as an owner question in the handoff.
- **State.** Returns and evidence never go into `PROJECT_CONTEXT.md` or the changelog directly. A finding that should become a current-state fact is proposed as a `[PROPOSED]` line in `<handoff>`. If the inquiry changed tracked files, the project's handoff rule applies.
- **Code.** Probes run in a disposable clone and never touch the main checkout. Production code, defaults, tests, briefs and `<labels document>` stay as they are. Projects read by reference stay read-only. Another provider's read goes through `outside-review`, within the outside reads the project has authorised.
- **Owner.** Escalate only what needs the owner's authority, creative judgment or first-hand experience of the product. A scripted bot can show execution and payoff; it can't show what a person using it notices, prefers or feels.

### Where things go

| What | Where |
|---|---|
| Commission returns | `<inquiry folder>/COMMISSION_<n>_RETURN.md`, one folder per inquiry, committed with the session's handoff |
| Binary packets (zips, archives) | Beside the returns but git-ignored (e.g. `docs/follow-up-*/*.zip` in `.gitignore`) or in `<durable folder>`; the tracked record gives each one's size and SHA-256 |
| Inquiry record (principal) | `<inquiry folder>/INQUIRY.md`: the question, a line per commission with its outcome, current understanding with labels, what's closed, what's open and when to revisit |
| Probes, raw logs, scripts | `<durable folder>/commission-<n>/`, with `REPRO.md` (revision, runtime and tool versions, exact commands for each shell the project uses, versions of the probe) and `SHA256SUMS`. Never pruned, because returns cite it. If the project prunes its outputs, give this folder a size warning instead of a deletion rule (G001 warns above 250 MB); past it, zip the commission folders of closed inquiries, each zip with its `SHA256SUMS` beside it |
| Working clone | The session scratchpad, made with `<clone command>` at the commission's revision. Temporary; anything cited is copied to `<durable folder>` |

### Principal: running an inquiry

1. **Name the decision.** Write down the decision the uncertainty affects, who owns it, and the competing explanations. Note which part of the system each explanation points at; explanations that point at the same place don't need separating.
2. **Judge the value.** Use the considerations above. If the answer wouldn't change the decision, stop here and say why.
3. **Read the existing evidence first.** Check whether it already establishes the claim, and list the properties it lacks. These include the right viewpoint, matched conditions, a control that keeps the phenomenon, a denominator, and human rather than scripted use.
4. **Acquire it yourself, or commission.** Do it yourself if it is a handful of reads or one short run. Commission when the work needs an isolated runtime, a separate context, or a read not anchored on your view.
   - Executor that runs probes: `Agent` with `subagent_type: "general-purpose"`.
   - Read-only sweep that locates code: `Explore`. It locates; it doesn't audit.
   - Independent read: give the material and the question, not your conclusion.
   - Run commissions in parallel only when they are independent.
   - To follow up with the same executor, use `SendMessage`, which keeps its context. This suits a request for a raw span after you've seen its interpretation.
   - A subagent can't ask the owner anything. Its escalations come back in its return, and its report isn't shown to the owner, so relay what matters.
5. **Write the commission** (template below). Fix what must be held constant. Leave the method open, but require every change made after seeing data to be reported.
6. **Check the return before believing it.** In G001's follow-up-001 the principal's review found two errors this way.
   - Re-read one load-bearing mechanism claim in the code, starting from the entry point of the step it describes (in a game, where the tick begins).
   - Recompute one table from the raw log, and confirm its denominator is the one its label names.
   - Confirm that the apparatus validation reported (branch states matching, re-runs identical, predictions matching outcomes) covers the claims that depend on it.
7. **Reassess.** Did the question change? Was a criterion wrong? Did a control remove the phenomenon? Then conclude, defer, redirect or continue, and say why; more questions are not a reason. Close a line when the decision is settled, when the remaining explanations lead to the same decision, or when the next step needs authority, capability or human use you don't have. Name the event that would reopen it.
8. **Retain.** Update `INQUIRY.md`. Keep observations, explanatory models and their limits, candidate principles, techniques and open questions apart, each with its source.

### Executor: carrying out a commission

1. **Restate the question and the readings.** Write down the commission's own interpretation rules ("if X, then Y"). The return is judged against them.
2. **Isolate.** Work in a clone at the commission's revision. A fresh clone may need a setup run before the gate behaves as it does in the main checkout (in G001, the first gate run imports the Godot project). Pass probe settings through environment variables, so a probe runs under the project's own test runner (e.g. `PROBE_MODE=… npm run check -- --only=<probe>`). If the runner keeps only the last run's log, copy it after each run.
3. **Pilot on the opportunity, not on the outcome.** Choose the case (an encounter, a route, a fixture, an input) from a pilot that stops before the outcome is decided. Then it can't be chosen for its result. Record every change made after the pilot, and whether it altered anything.
4. **Validate the apparatus** for its use:
   - determinism, by a repeated trial;
   - matched branches, by a hash of the state at the branch point;
   - each prediction, against what happened;
   - continuity with the earlier probe, where the commission reuses one (the same decision points, the same first effect).
5. **Measure outcomes, not only events.** An event is a mechanism (in G001's combat, a stun, an interruption or a hit); its value is what it prevents and the state it leaves behind. Report event counts as mechanism, and judge by downstream outcomes (in G001: kills, time, damage taken and its causes).
6. **Make results durable.** Re-run the final probe file before archiving, so the kept logs come from the kept code. Copy probe, logs and scripts to `<durable folder>`, with `REPRO.md` and `SHA256SUMS`.
7. **Return** (skeleton below). If a return is corrected later, add a dated "Corrections" section and leave the original numbers traceable.

### Techniques that worked (examples from G001's follow-up-001)

- **Branching by deterministic replay** (commission 2). Replay the same lead-in from scratch, diverge at a step the policy itself picks, and check the branches share a past with a hash of every entity's state at that step. In G001, headless Godot at a fixed 60 Hz gave byte-identical re-runs.
- **Attribution by root.** Every derived event carries the root it descends from, and the triggering event is emitted after it has resolved (G001: `Hit.root`, and `Events.fired` after the shot). Log every derived event with its root, then attribute everything descended from the trigger's root.
- **A census of the generator**, where a project generates content (G001: `DungeonGenerator.generate` + `FloorPlan.make` over many seeds). It turns "a plausible case" into a frequency, and can show that the case being looked for is rare. It measures the generated starting state, not the state when the decision is made.
- **Paired comparisons.** Report means with better/same/worse counts per pair, costs by cause (G001: damage to the player by cause), and the denominator for every row.
- **A scripted agent with exact inputs**, run before the system each step (G001: a bot with exact aim, through `Player.controls` and yaw/pitch, before the player each tick). It gives mechanical and behavioural evidence; perception and recognition (in G001, aim) are left for human use.

### Checks, from mistakes made in G001's follow-up-001

- **A control can remove the phenomenon.** Ask what each control holds fixed, and what it removes. (G001, commission 1: a pre-laid pool copied the water and lost the pursuit, and it was the pursuit that made the trail useful.)
- **Trace a mechanism from the entry point of its step.** (G001, commission 2: it claimed that a stun pauses a wind-up, from a branch that never runs during a wind-up. An earlier check sends the body to recovery.)
- **A denominator must match its label.** Compute every table from the one filtered set the label names. (G001: one table summed 81 pairs under a label of 78.)
- **Selection rules make artefacts.** Say so where one appears. (G001: a tie-break produced a "gap" that an equally ranked alternative didn't have.)
- **Predictions rest on simplifications.** Check predictions against outcomes, and say which way an error biases the comparison. (G001: a jump predicted from a body's centre missed when the bolt landed on the front of a large body.)
- **The apparatus shapes results.** State its simplifications as limits of the conclusion. (G001: exact aim, a policy that stays close, and short windows.)

### Commission template (the `Agent` prompt)

```text
COMMISSION <inquiry>-<n>: <the question, one sentence>
Decision it informs: <the decision and its owner; what each answer would change>
Competing explanations: <each, and which part of the system it points at>
Context: <evidence so far with absolute paths and lines; prior returns; what has been ruled out>
Evidence wanted: <the discriminating observations; matched conditions; controls and what each holds fixed;
  the outcomes to report individually, with denominators>
Method: <what is fixed (revision, defaults, case rules); what the executor may choose; a pilot is allowed;
  report every change made after seeing data>
Permitted scope: <read-only | executor in a disposable clone at <rev>>. Write only <return path> in
  <repo root> and <durable folder>. No commits; no edits to code, defaults, tests, briefs, <labels document>
  or PROJECT_CONTEXT; projects read by reference are read-only. Budget: <runs / time>. Escalate in the return.
Return: <return path>: the answer first; setup; choices (including post hoc); results; one trace per case;
  interpretation against these readings: <if X then Y ...>; what stays open; reproduction. Probe, raw logs
  and scripts in <durable folder>, with REPRO.md and SHA256SUMS.
Stop early if: <the decision is settled | the explanations converge | the next step needs authority or human use>
```

### Return skeleton

`# Commission <n> return: <question>`. Then the revision, the date, the isolation, and the evidence class (scripted, traced, or human use). Then these sections:

- **Answer:** the result against each of the commission's readings.
- **Setup:** what was reused, the case (in a game, the encounter), the inputs and the validation.
- **Choices you should know about:** pilot results, post hoc changes and what they altered.
- **Results:** tables with denominators.
- **Traces:** one per case, plus the most informative failure.
- **Interpretation:** each explanation kept apart from the observations it rests on.
- **What the trials leave open.**
- **Side observations.**
- **Reusable techniques.**
- **Scope kept:** repository state, durable folder, reproduction.
- **Corrections:** dated, if any.
