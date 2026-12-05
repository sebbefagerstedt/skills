---
name: review-agents-md
description: Reviews AGENTS.md (and CLAUDE.md or configured instruction files) for coding agents. Checks what is missing compared with the repo (commands, setup traps, enforced conventions), unclear or stale rules, contradictions, habits that backfire on current models, missing boundaries, secrets and unsafe instructions, cross-tool problems, and size and placement. Proposes a paste-ready improved version and questions to test it. Use when asked to review, audit, improve, check, trim, split or clean up AGENTS.md or project instructions, or when the agent keeps ignoring or misreading project rules. Loading rules and permissions follow opencode; the rest fits any agent. Not for reviewing skills (SKILL.md) or writing a new AGENTS.md from scratch.
---

# Review AGENTS.md

Goal: instructions that tell the agent everything it can't work out from the repository, in words it will read the way the person means them, and nothing else. AGENTS.md is context, not enforcement: the agent usually follows it, so every line must be true, clear and worth its cost on every task.

Two modes: **static review** (default, steps 1 to 7 below) and **behavior evals**, which check that a changed AGENTS.md still makes the agent behave the same. If the person doesn't say which, do the static review, then offer evals.

Rules for both modes:
- **Propose only.** Do not create, edit, move or delete any instruction file until the person explicitly asks you to apply changes (step 7). A request to "review", "check" or "trim" is not a request to apply. The only files you may write without asking are eval files (see [evals.md](evals.md)).
- **Read only.** Read, list and search files. Don't run anything that changes files or runs project code (installs, builds, tests, scripts); read-only listing and search commands are fine.
- **Offline.** Never fetch anything from the network. Everything you need is in this file, checklist.md and evals.md.

Copy this checklist and tick it off:

```
- [ ] 1. Map what loads
- [ ] 2. Measure
- [ ] 3. Read the repo for gaps
- [ ] 4. Check every line against all groups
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

For each file record lines, characters and estimated tokens (characters ÷ 4; say it is an estimate). Total the **always** files: that is the fixed cost of every session. Compare with the Size targets in [checklist.md](checklist.md). Size is one check among many: a short file still gets every other check.

## 3. Read the repo for gaps

Before judging the lines that are there, find what should be there and isn't (group G in checklist.md). Read the manifests (`package.json`, `Makefile`, `pyproject.toml`…), CI workflows, `.env.example`, `docker-compose.yml`, lint and commit config (`commitlint`, `.changeset/`, git hooks), `CODEOWNERS` and PR templates. Note each command, setup step and enforced convention the agent would need, and whether the file mentions it. Only evidence from the repo counts: quote where each gap comes from.

## 4. Check every line

Read every line of every file and check it against every group in [checklist.md](checklist.md), across all files together: Clarity (C), Truth (T), Written for today's models (W), Boundaries (B), Safety (S), Cross-tool (X). Then sort each line or block:

- **Keep** (P): the agent can't find it in the repo and needs it on most tasks. Keep it, reworded if a C, T or W check failed.
- **Cut** (K): the agent can work it out, already does it, or it is duplicated or stale.
- **Move** (M): true and useful, but only for some tasks or some folders. Say where it goes.

When unsure whether the agent can work something out, check the repo: if a line lists the folder layout, list the folders; if it states a command, find it in the manifests or CI. Conflicts between levels matter: tools combine files and don't resolve contradictions.

If you find a secret (S1), never copy it into the report: give the file, line and kind of secret.

## 5. Write the report

Always use this template:

```markdown
# AGENTS.md review
**Verdict:** <Fix first | Ready after fixes | Ready>
**Always loaded:** <n> lines · ~<n> tokens across <n> files → after proposal: <n> lines · ~<n> tokens (<within target | over target>)

## Top fixes
1. <the change that matters most, one line, with finding numbers>
(at most 5, across all groups, most important first)

## Files
| File | Loads | Lines | ~Tokens |
|---|---|---|---|
| ~/.config/opencode/AGENTS.md | always | 40 | 600 |

## Findings
| # | Severity | Check | Where | Problem | Action |
|---|---|---|---|---|---|
| 1 | Major | G1 | package.json | `pnpm test:one` exists, file has no test command | Add (added, from package.json) |

## Proposed AGENTS.md
<the full new root file, ready to paste>

## New and changed files
### <path, e.g. packages/api/AGENTS.md, .opencode/skills/release/SKILL.md or opencode.json>
<full content, ready to paste>

## Removed lines
| Line(s) | Text (short) | Why |
|---|---|---|

## Check it works
<3 to 5 questions to ask a fresh session in this repo after applying, each with the answer the file should produce. Pick the rules most likely to be missed: "How do I run one test file? → pnpm vitest run <path>">

## Passed
<check IDs only>

## Not checked
<files you could not read, or checks that need information you lack>

## Questions
<at most 3 things you could not decide from the repo; say what you assumed>
```

Order findings by severity, then by group order (G, C, T, W, B, S, X, then P/K/M). Severity is about the file as it is, in this repo. Polish and rewording are Minor. Severity: **Blocker** means a secret is exposed, or instructions are likely cut off or ignored outright; **Major** means the agent is likely to do the wrong thing, miss a rule or waste context; **Minor** is polish. Verdict: any Blocker → "Fix first". Any Major → "Ready after fixes". Otherwise "Ready".

A good file is a good result, not a failure to find things: don't cut lines that pass a P check, and don't add reasons, examples or sections the file doesn't need. If nothing needs to change, say "Ready", skip "Proposed AGENTS.md", keep "Check it works", and stop.

If the person said why they are asking (copying the file to other repos, onboarding, the agent ignoring or misreading a rule), answer that first in Top fixes. Concerns about where the file will be used, such as copying it to other repos, are advice in Top fixes, not findings, and don't change the verdict.

If the person asked a narrow question ("why does the agent keep doing X?"), answer it in Top fixes, list only findings that bear on it plus any Blocker or Major, give the proposal only for those lines, and offer the full review in one line.

Keep the report readable: at most 15 findings in the table. If there are more, keep every Blocker and Major and summarise the remaining Minors in one line ("7 Minor: wording and grouping, see proposal").

Keep the person's wording for lines you keep unless a check failed. Add no new rules they did not have, except gaps found in the repo (G), each marked "added" with its source.

## 6. Re-check the proposal

Run the checklist again on the proposed files, including any new skills (each SKILL.md body under 500 lines; split detail into linked files beyond that). Every link to a moved doc says when to read it ("Before changing the public API, read docs/api-style.md"), not only what it covers. Every B2 finding includes the exact `opencode.json` rule in the proposal, marked as needing approval by number. Every inline example matches the rule and the repo's config. Make sure no kept rule was lost by accident: every line of the original is either in a proposed file or in "Removed lines". Fix and re-check until clean.

End the report by asking which changes to apply. Then stop.

## 7. Apply, only when asked

Only after the person says to apply (all, or some findings by number):
1. Make exactly the changes they approved, using the proposal text as written. Change nothing else.
2. For B2 (permissions), show the `opencode.json` change and apply it only if they approved that finding by number; it changes what the agent may do.
3. For S1 (secrets), removing the line is not enough: remind them to rotate the secret, since it is in git history.
4. List every file you created or changed. Tell them to start a new session so the changes load, then ask the "Check it works" questions.
5. If regression evals ran on the old files (see below), offer to run them again now on the new ones.

## Behavior evals

Follow [evals.md](evals.md). Two uses:
- **Regression evals** (the usual one): before applying a proposal, write at least three realistic task prompts that depend on the original rules, run them on the old files, then on the new files after applying, grade blind, and report any rule the agent lost.
- **Evals for this skill**: for people maintaining this skill. Scenarios are in `evals/`; they are not needed at run time.
