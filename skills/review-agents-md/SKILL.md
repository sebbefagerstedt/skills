---
name: review-agents-md
description: Reviews AGENTS.md (and CLAUDE.md or configured instruction files) for coding agents, with a focus on files that are too long. Measures what loads every session, finds lines to cut, moves the rest to nested AGENTS.md files, skills or permissions, flags conflicts and stale references, and proposes a paste-ready shorter version. Use when asked to review, audit, trim, shorten, split or clean up AGENTS.md or project instructions, or when the agent keeps ignoring project rules. Loading rules and permissions follow opencode; the cut and move advice fits any agent. Not for reviewing skills (SKILL.md) or writing a new AGENTS.md from scratch.
---

# Review AGENTS.md

Goal: the smallest set of instructions that still tells the agent what it cannot work out from the repository. Every line in an always-loaded file costs attention on every task, whether it is relevant or not.

Two modes: **static review** (default, steps 1 to 7 below) and **behavior evals**, which check that a shorter AGENTS.md still makes the agent behave the same. If the person doesn't say which, do the static review, then offer evals.

Rules for both modes:
- **Propose only.** Do not create, edit, move or delete any instruction file until the person explicitly asks you to apply changes (step 7). A request to "review", "check" or "trim" is not a request to apply. The only files you may write without asking are eval files (see [evals.md](evals.md)).
- **Read only.** Read, list and search files. Don't run anything that changes files or runs project code (installs, builds, tests, scripts); read-only listing and search commands are fine.
- **Offline.** Never fetch anything from the network. Everything you need is in this file, checklist.md and evals.md.

Copy this checklist and tick it off:

```
- [ ] 1. Map what loads
- [ ] 2. Measure
- [ ] 3. Sort every line: keep, cut, move
- [ ] 4. Check quality items in checklist.md
- [ ] 5. Write the report and the proposal
- [ ] 6. Re-check the proposal
- [ ] 7. Apply, only when asked
```

## 1. Map what loads

If the person named a file, review that file, but still map what else loads with it. Otherwise find all of these (opencode's loading rules):

- **Global:** `~/.config/opencode/AGENTS.md`. If it does not exist, `~/.claude/CLAUDE.md` loads instead. If you cannot read files outside the project, list it under "Not checked".
- **Upward:** every `AGENTS.md` from the working directory up to the project root. In a directory with no `AGENTS.md`, its `CLAUDE.md` loads instead.
- **Nested:** `AGENTS.md` files below the working directory. These load only when the agent reads or lists something in that directory.
- **Configured:** the `instructions` array in `opencode.json`, `opencode.jsonc` and `~/.config/opencode/opencode.json(c)`. Expand globs. These load every session, after AGENTS.md. Do not fetch URL entries; list them under "Not checked" and note that they load every session.

Label each file **always** (global, upward, configured) or **on demand** (nested).

## 2. Measure

For each file record lines, characters and estimated tokens (characters ÷ 4; say it is an estimate). Then total the **always** files: that is the fixed cost of every session.

Targets:
- Each always-loaded file under 200 lines (Major if over). Root file ideally under 100.
- Always-loaded total under 300 lines.
- Hard ceiling: any instruction file, skill or linked doc over 500 lines must be split into several files. Blocker.
- A file over 40,000 characters may be cut off by some tools. Blocker.

## 3. Sort every line

Read every line of every file. Put each line or block in one bucket, using the K, M and P items in [checklist.md](checklist.md):

- **Keep** (P): the agent cannot find it in the repo and needs it on most tasks.
- **Cut** (K): the agent can work it out, already does it, or it is duplicated or stale.
- **Move** (M): true and useful, but only for some tasks or some folders. Say where it goes.

When unsure whether the agent can work something out, check the repo: for example, if a line lists the folder layout, list the folders; if it states a command, find it in `package.json`, `Makefile`, `pyproject.toml` or the CI config.

## 4. Check quality

Check every Q item in [checklist.md](checklist.md), across all files together. Conflicts between levels matter: opencode combines files and does not resolve contradictions.

## 5. Write the report

Always use this template:

```markdown
# AGENTS.md review
**Verdict:** <Too long | Ready after fixes | Ready>
**Always loaded:** <n> lines · ~<n> tokens across <n> files → after proposal: <n> lines · ~<n> tokens

## Files
| File | Loads | Lines | ~Tokens |
|---|---|---|---|
| ~/.config/opencode/AGENTS.md | always | 40 | 600 |

## Findings
| # | Severity | Check | Where | Problem | Action |
|---|---|---|---|---|---|
| 1 | Major | K1 | AGENTS.md:12-58 | Folder tree the agent can list itself | Cut |

## Proposed AGENTS.md
<the full new root file, ready to paste>

## New and changed files
### <path, e.g. packages/api/AGENTS.md or .opencode/skills/release/SKILL.md>
<full content, ready to paste>

## Removed lines
| Line(s) | Text (short) | Why |
|---|---|---|

## Passed
<check IDs only>

## Not checked
<files you could not read, or checks that need information you lack>

## Questions
<at most 3 lines you could not classify; say what you assumed>
```

Severity: **Blocker** means instructions are likely cut off or ignored outright; **Major** means wasted context or a rule likely to be missed or misapplied; **Minor** is polish. Verdict: always-loaded total over target, or any Blocker → "Too long". Any Major → "Ready after fixes". Otherwise "Ready".

A lean file is a good result, not a failure to find things: don't cut lines that pass a P check just to show a smaller number. If nothing needs to change, say "Ready", skip "Proposed AGENTS.md", and stop.

If the person said why they are asking (copying the file to other repos, onboarding, the agent ignoring a rule), answer that in the report too.

Keep the person's wording for lines you keep. Do not add new rules they did not have, except an exact verification command you found in the repo (P1), marked "added".

## 6. Re-check the proposal

Run the checklist again on the proposed files, including any new skills (each SKILL.md body under 500 lines; split detail into linked files beyond that). Every link to a moved doc says when to read it ("Before changing the public API, read docs/api-style.md"), not only what it covers. Every M4 finding includes the exact `opencode.json` rule in the proposal, marked as needing approval by number, rather than only mentioning it as an option. Make sure no kept rule was lost by accident: every line of the original is either in a proposed file or in "Removed lines". Fix and re-check until clean.

End the report by asking which changes to apply. Then stop.

## 7. Apply, only when asked

Only after the person says to apply (all, or some findings by number):
1. Make exactly the changes they approved, using the proposal text as written. Change nothing else.
2. For M4 (permissions), show the `opencode.json` change and apply it only if they approved that finding by number; it changes what the agent may do.
3. List every file you created or changed. Tell them to start a new session so nested AGENTS.md changes load.
4. If regression evals ran on the old files (see below), offer to run them again now on the new ones.

## Behavior evals

Follow [evals.md](evals.md). Two uses:
- **Regression evals** (the usual one): before applying a proposal, write at least three realistic task prompts that depend on the original rules, run them on the old files, then on the new files after applying, grade blind, and report any rule the agent lost.
- **Evals for this skill**: for people maintaining this skill. Scenarios are in `evals/`; they are not needed at run time.
