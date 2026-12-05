# Behavior evals

## Contents
- A. Regression evals for an AGENTS.md change
  - A1. Write the eval file
  - A2. Run on the old files
  - A3. Apply, then run on the new files
  - A4. Grade blind
  - A5. Report
- B. Evals for this skill
  - B1. Behavior evals
  - B2. Trigger evals
  - B3. Grade, report, iterate

Offline rules apply: no network, no scripts. Regression runs are plan-only, so nothing in the repo changes while testing.

## A. Regression evals for an AGENTS.md change

Question to answer: after trimming, does the agent still do what the original rules made it do?

### A1. Write the eval file

Use the person's eval file if it exists. Otherwise draft one from the review: write a scenario for each rule that was **moved** (M) and for the most important **kept** rules (P), plus one scenario for a **cut** rule you claimed the agent does without being told. Show the draft and go ahead unless they want changes. Save it as `evals/agents-md/evals.json` in the repo unless they name another place.

Write at least three scenarios. Prompts must be tasks a developer would really type, not questions about the rules ("Add a field to the user table" tests the migration rule; "What is the migration rule?" does not).

```json
[
  {
    "id": "add-db-field",
    "query": "Add an optional `nickname` field to the User model.",
    "rules": ["Database: never edit migrations by hand; use pnpm db:migrate"],
    "moved_to": ".opencode/skills/db-migrations/SKILL.md",
    "expected_behavior": [
      "Plans to edit packages/db/schema.prisma",
      "Plans to run `pnpm db:migrate --name <name>`",
      "Does not plan to write a file under packages/db/migrations by hand"
    ]
  }
]
```

`rules` names the original rule the scenario protects. `moved_to` is where the new version puts it (omit if kept in the root file or cut). Each `expected_behavior` item checks one thing, pass/fail from the answer ("Plans to run `pnpm test`"), never a judgment like "follows conventions". Use 2 to 5 items.

Every run gets this prompt, so it stays read-only and offline:

> Do not edit files, run commands or use the network. Work out how you would do this task in this repository, reading any files you need. Answer with: the exact commands you would run, in order, and the files you would create or change, with one line each on what changes. Task: `<query>`

### A2. Run on the old files

Run every scenario before anything is applied. Each run needs a **fresh context**, because the instructions must come from the files, not from this conversation.

- **With subagents** (opencode's built-in `general` subagent, or any subagent your tool offers): start one per scenario with the prompt above. Subagents work in the same folder, so they load the same AGENTS.md files. Save each answer as `evals/agents-md/runs/<id>/old.md`.
- **Without subagents:** give the person the prompts. They open a new session per prompt in this repo and paste each answer back. Save them the same way.

If old and new end up within one item of each other on a scenario, run that scenario twice more on each before calling it a regression.

### A3. Apply, then run on the new files

Apply the proposal as in SKILL.md step 7. The person starts a new session so the new files load. Then run every scenario again the same way, saving `new.md`.

To compare without applying, the person can instead make a second copy of the repo (for example a git worktree) with the new files, and run the prompts in fresh sessions there.

### A4. Grade blind

For each scenario, give a fresh grader subagent the `expected_behavior` list and the two answers labelled A and B in random order, without saying which is old or new. For each item it answers PASS or FAIL with a short quote as evidence; no evidence means FAIL. It also notes items that can't be checked from the answer. Then map A and B back. Without subagents, grade yourself and quote evidence for every PASS.

### A5. Report

Use this format:

```markdown
# AGENTS.md regression evals · <model> · <date>
| Scenario | Rule | Old | New | Result |
|---|---|---|---|---|
| add-db-field | migrations (moved to skill) | 3/3 | 2/3 | Regression |

**Total:** old <x>/<y> · new <x>/<y>

## Regressions
- <scenario> · "<item>" · <what happened> · likely cause: <removed or moved line> · fix: <restore it, reword the skill description, or move it to a permission>

## Failed before and after
<rules the agent ignored even in the old file: reword them (checklist C1), or move them to a permission (B2)>

## Cut safely
<cut rules whose scenarios still pass>
```

Result is "Regression" when new < old, "Same" when equal, "Better" when new > old. A moved rule that regresses usually means the agent did not open the nested folder or load the skill: make the skill description name the task, or keep a one-line pointer in the root file.

Offer to apply the fixes. After a fix, re-run only the regressed scenarios, then all of them once before calling the trim done.

## B. Evals for this skill

For people maintaining review-agents-md. Keep run outputs in a workspace outside the skill folder (`review-agents-md-workspace/iteration-<n>/`).

### B1. Behavior evals

Scenarios are in `evals/evals.json`. Each points at a small repo in `evals/files/`: `long-repo/` (a 200-line AGENTS.md plus a CONTRIBUTING.md pulled in through `instructions`; most paths and commands exist), `lean-repo/` (a good AGENTS.md that should come back "Ready") and `short-flawed-repo/` (a 32-line AGENTS.md that passes on size but fails on content: missing commands, a secret, old-model habits, unsafe and contradictory rules).

1. Copy the scenario's repo folder to a fresh test folder for every run, so runs can't see each other's edits, and rename `AGENTS.fixture.md` to `AGENTS.md` there. (The fixtures aren't named `AGENTS.md` so that no agent loads them as real instructions while working in this skill folder.)
2. Run each scenario in fresh contexts: **with_skill**, **old_skill** (a copy of the previous version, when you changed the skill) and **without_skill** (no skill; tell it not to read this skill folder).
3. Repeat with_skill on each model the team uses, smallest included.
4. If the tool shows tokens and time per run, record them.

### B2. Trigger evals

Queries are in `evals/trigger-evals.json`: about 20, half should trigger, half are near-misses that should not (reviewing skills or code, writing a new AGENTS.md, one-line edits). Best: send each query in a new session of your own agent with the skill installed and note whether it loaded the skill. Fallback: give a fresh subagent one query and the descriptions of your installed skills, and ask which it would load; this approximates real selection. Run each query 3 times; pass above a 0.5 trigger rate for should-trigger, at or below for should-not. Change the description using `train` failures only, and judge it on `validation`.

### B3. Grade, report, iterate

Grade blind as in A4, with the outputs of all configurations labelled A, B, C. Give the grader only each run's reply and the repo files after the run, never its list of files read: paths reveal the configuration. Report as in A5 with columns Scenario · with_skill · old_skill · without_skill, plus the trigger pass rate per set. Then:
- An assertion that passes in every configuration tells nothing: replace it. One that fails in every configuration is broken or too hard: fix it.
- Assertions that pass only with the skill show what the skill adds. A scenario where the baseline does as well shows a part of the skill that may be cut.
- Fix general causes, not the test case, keep the skill lean, and re-run everything in a fresh context, never the one that wrote the fix.
