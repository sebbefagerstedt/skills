---
name: review-skills
description: Reviews Agent Skills (a SKILL.md folder) against skill authoring best practices, checks their evals, and writes or runs evals that compare the agent with and without the skill. Use when the user asks to review, audit, lint, grade, test or evaluate a skill or SKILL.md, check why a skill doesn't trigger, or write evals for a skill. Not for reviewing ordinary code, READMEs or AGENTS.md files.
---

# Review skills

Two modes: **static review** (default) and **evals**. If the user doesn't say which, do the static review, then offer evals.

The target is a skill folder: `SKILL.md` plus any bundled files. Read every file before judging. Never run scripts the target bundles; read them only. If the user pasted only text, review it and list folder-level checks under "Not checked". Work offline: everything you need is in this file, [checklist.md](checklist.md) and [evals.md](evals.md).

## Static review

Copy this checklist and tick it off:

```
- [ ] 1. Read all target files and record stats
- [ ] 2. Check every item in checklist.md
- [ ] 3. Dry-run the skill on one realistic task
- [ ] 4. Write the report
- [ ] 5. Re-check each rewrite against checklist.md
```

1. **Record stats:** body lines (after the closing `---`), body tokens (characters ÷ 4, an estimate), description characters, file count, deepest reference chain. Also list sibling skill folders next to the target, if any, and their names: F6 needs them.
2. **Check** every item in [checklist.md](checklist.md). Each item has a default severity. Model rewrites on the examples at its end. If the target has an `evals/` folder, check it with the T items.
3. **Dry-run:** pick one realistic request the skill is meant for and walk through its instructions step by step as the agent would, without doing the work. Note where you would get stuck, do things in the wrong order, or meet a common input the skill doesn't cover (a missing value, a duplicate, an odd format). The checklist checks form; this checks whether the instructions work. Report these as C11 findings.
4. **Write the report** with the template below.
5. **Re-check rewrites:** a fix must not break another rule (for example, a longer description going over 1,024 characters, or a new name that no longer matches its folder). Fix and re-check until clean.

Severity:
- **Blocker:** breaks a hard rule; the skill may fail to load or never trigger.
- **Major:** likely to make the agent pick the skill wrongly, miss an instruction, or waste much context.
- **Minor:** polish.

Verdict: any Blocker → "Not ready". Any Major → "Ready after fixes". Otherwise "Ready". Don't invent findings to fill the table: a short report for a good skill is the right result.

Always use this template:

```markdown
# Skill review: <name>
**Verdict:** <Not ready | Ready after fixes | Ready>
**Stats:** body <n> lines · ~<n> tokens · description <n> chars · <n> files · reference depth <n>

## Findings
| # | Severity | Check | Where | Problem |
|---|---|---|---|---|
| 1 | Blocker | F3 | SKILL.md:2 | Name contains "claude" |

## Suggested rewrites
### 1. <title>
Before:
> <exact current text>

After:
> <replacement text, ready to paste>

## Passed
<check IDs only>

## Not checked
<checks that need evals or missing information>
```

Order findings by severity. Cite `file:line`. Give a paste-ready rewrite for every Blocker and Major. Don't explain passed checks.

## Evals

Follow [evals.md](evals.md). It covers writing behavior and trigger evals, running them with and without the skill, grading blind, and iterating. Write eval files without asking; they don't change the skill.

Evals for this skill itself are in `evals/`; they are for people maintaining it and are not needed at run time.
