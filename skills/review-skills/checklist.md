# Static review checklist

Based on Anthropic's "Skill authoring best practices", the Agent Skills specification and its guides on evaluating skills and optimizing descriptions. Severity is the default; raise or lower it when the context justifies it, and say why.

## Contents
- Frontmatter (F), Description (D), Structure (S), Content (C)
- Bundled scripts (X), Evals and testing (T)
- Examples for rewrites

## Frontmatter (F)

| ID | Check | Severity |
|---|---|---|
| F1 | `SKILL.md` starts with YAML frontmatter containing `name` and `description` | Blocker |
| F2 | `name`: 1 to 64 characters; only lowercase letters, numbers and hyphens; does not start or end with a hyphen; no `--` | Blocker |
| F3 | `name`: no XML tags; does not contain `anthropic` or `claude` (reserved on Anthropic's platforms) | Blocker |
| F4 | `description`: non-empty, at most 1,024 characters, no XML tags | Blocker |
| F5 | `name` matches the skill's folder name | Major |
| F6 | `name` follows the same pattern as its sibling skills (all gerund like `processing-pdfs`, all verb form like `process-pdfs`, or all noun phrase like `pdf-processing`). With no siblings, gerund is preferred and the others are fine | Major if siblings differ, else Minor |
| F7 | `name` is specific, not vague (`helper`, `utils`, `tools`) or generic (`documents`, `data`, `files`) | Major |
| F8 | Only fields the target agents support. `name` and `description` work everywhere; others (`allowed-tools`, hooks, tool-specific keys) vary by agent. If the skill only makes sense for one agent, the description says so | Minor |

## Description (D)

| ID | Check | Severity |
|---|---|---|
| D1 | Says what the skill does | Major |
| D2 | Says when to use it: concrete triggers, file types, words users would say, including needs that don't name the domain | Major |
| D3 | Third person ("Processes Excel files") or an instruction ("Use when…"), never "I can…" or "You can…" | Major |
| D4 | Specific key terms; not "Helps with documents" or "Processes data" | Major |
| D5 | Scope fits: not so broad it triggers on near-miss tasks (same keywords, different need), not so narrow that natural phrasing misses it. Where a neighbour skill is close, the description says what it is not for. Confirm with trigger evals | Minor |
| D6 | Holds what is needed to choose the skill; how-to detail belongs in the body | Minor |

## Structure (S)

| ID | Check | Severity |
|---|---|---|
| S1 | Body under 500 lines and about 5,000 tokens | Major |
| S2 | `SKILL.md` is an overview; detail only some tasks need is in separate files, each linked with when to read it | Minor (Major if S1 fails) |
| S3 | Every reference file is linked directly from `SKILL.md`; no file reachable only through another reference file | Major |
| S4 | Reference files over 100 lines start with a table of contents | Minor |
| S5 | Files and folders named for their content (`form_validation_rules.md`, `reference/finance.md`), not `doc2.md` or `docs/file1.md` | Minor |
| S6 | No bundled file that nothing references (it will never be read). An `evals/` folder is exempt | Minor |
| S7 | All paths use forward slashes | Major |
| S8 | Multi-step tasks have numbered steps; long ones give a checklist the agent copies and ticks off | Minor (Major if order matters) |
| S9 | Quality-critical tasks have a feedback loop: check, fix, check again. A reference file can be the validator | Minor |
| S10 | Decision points are explicit ("Creating new? → … Editing? → …") | Minor |

## Content (C)

| ID | Check | Severity |
|---|---|---|
| C1 | Concise: nothing a capable model already knows (what a PDF is, how libraries work). Every paragraph earns its tokens. Quote the worst passages and show the trimmed version | Minor (Major if pervasive) |
| C2 | Degrees of freedom fit the task: fragile or exact-sequence steps are prescriptive ("Run exactly…, do not modify"); context-dependent tasks get heuristics, not rigid scripts | Major |
| C3 | One default approach with an escape hatch, not a menu of options | Minor |
| C4 | One term per concept across all files (not "field", "box" and "control" for the same thing) | Minor |
| C5 | No time-sensitive statements ("before August 2025…"); history goes in an "Old patterns" section | Minor |
| C6 | Examples are concrete input/output pairs, not abstract descriptions | Minor |
| C7 | Where output format matters, a template is given, with strictness stated ("ALWAYS use this exact…" or "a sensible default…") | Minor |
| C8 | Rules give their reason ("do X because Y breaks Z"), not piles of ALWAYS/NEVER | Minor |
| C9 | MCP tools use fully qualified names: `ServerName:tool_name` | Major |
| C10 | Required packages and tools are named with how to install them, not assumed | Major |
| C11 | Dry run (SKILL.md step 3): following the steps on a realistic task gives the right result; checks happen before the action they guard; common edge inputs are covered | Major if it gives a wrong result, else Minor |

## Bundled scripts (X), only if the skill has code

| ID | Check | Severity |
|---|---|---|
| X1 | Scripts handle errors themselves instead of failing and leaving it to the agent | Major |
| X2 | No unexplained constants; each value has a reason | Minor |
| X3 | Instructions say whether to run each script or read it as reference | Major |
| X4 | Fragile, deterministic steps use a script rather than asking the agent to generate code | Minor |
| X5 | Batch or destructive operations use plan, validate, execute | Major |
| X6 | Each script's usage and output format are documented | Minor |

## Evals and testing (T)

Check T1 to T6 from the files in the target's `evals/` folder. With no `evals/` folder, report T1 as a Major finding and list the rest under "Not checked".

| ID | Check | Severity |
|---|---|---|
| T1 | At least three behavior scenarios in `evals/evals.json`: a typical task, a hard or edge case, and one where the right output is short (a good input, little to fix) | Major |
| T2 | Prompts are realistic: what a user would type, with paths and context, in varied phrasing; not "process this data" | Minor |
| T3 | Each assertion checks one thing that is pass/fail from the output ("Saves to output.txt"), not a judgment ("does a good job") and not an exact phrase. 2 to 5 per scenario | Major |
| T4 | Input files exist and are realistic enough for the skill's checks (a repo the paths point to, not a lone file) | Minor |
| T5 | Trigger evals exist, about 20 queries: half should trigger, half should not, and most negatives are near-misses (same keywords, different need), not unrelated tasks | Major |
| T6 | Results record a baseline (no skill, or the previous version) and each model the team uses, smallest included | Minor |
| T7 | Tested on real usage, not only synthetic scenarios | Minor |

## Examples for rewrites

**Description** (D1 to D5): what it does, then when to use it, then what it is not for if a neighbour is close.
- Good: `Extracts text and tables from PDF files, fills forms, merges documents. Use when working with PDF files or when the user mentions PDFs, forms, or document extraction.`
- Good: `Generates descriptive commit messages by analyzing git diffs. Use when the user asks for help writing commit messages or reviewing staged changes.`
- Bad: `Helps with documents` · `I can help you process Excel files` · `You can use this to process data`

**Conciseness** (C1): cut what a capable model already knows.
- Bad: "PDF (Portable Document Format) files are a common file format that contains text, images, and other content. To extract text you'll need a library…"
- Good: "Use pdfplumber for text extraction:" followed by a 3-line code sample.

**Degrees of freedom** (C2):
- Fragile, exact sequence (low freedom): "Run exactly `python scripts/migrate.py --verify --backup`. Do not modify the command or add flags."
- Context-dependent (high freedom): "1. Analyze the code structure 2. Check for bugs or edge cases 3. Suggest readability improvements 4. Verify project conventions"

**Default with escape hatch** (C3): "Use pdfplumber for text extraction. For scanned PDFs needing OCR, use pdf2image with pytesseract instead."

**Reference depth** (S3): `SKILL.md` links `advanced.md`, `reference.md` and `examples.md` directly. Never `SKILL.md` → `advanced.md` → `details.md`.

**Old patterns** (C5): put "Current method: v2 endpoint" in the body and the v1 note under an "Old patterns" heading, not "before August 2025 use…".

**Assertions** (T3):
- Good: "Flags the name as a Blocker" · "Writes no file" · "Lists at least 3 findings with file:line"
- Bad: "Gives a good review" (judgment) · "Says exactly 'Verdict: Not ready'" (brittle) · "Flags the name and the description" (two checks in one)

**Trigger near-miss** (T5) for a CSV analysis skill: "update the formulas in my Excel budget" or "write a script that loads a CSV into Postgres", not "write a fibonacci function".
