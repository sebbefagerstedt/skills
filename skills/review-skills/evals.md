# Evals

## Contents
- 0. New skill? Start with the gaps
- 1. Write behavior evals
- 2. Write trigger evals
- 3. Run behavior evals
- 4. Run trigger evals
- 5. Grade blind
- 6. Report
- 7. Iterate

Work offline. Don't add scripts to the target skill or its evals: they stay markdown and JSON. Keep run outputs in a workspace folder next to the skill (`<skill>-workspace/iteration-<n>/`), never inside the skill folder.

## 0. New skill? Start with the gaps

If the skill is not written yet, or is a rough draft, write the evals first. Run 3 realistic tasks with no skill (step 3, baseline only), note what the agent got wrong or had to be told, and write scenarios that test exactly those gaps. Then write only enough skill to close them. This keeps the skill from documenting problems nobody has.

## 1. Write behavior evals

Use the user's `evals/evals.json` if it exists. Otherwise draft one from the skill, show it, and go ahead unless they want changes.

Write at least three scenarios: a typical task, a hard or edge case, and one where the right output is short (a good input with little to fix), which catches a skill that over-applies its rules. Write prompts the way users type: casual and precise, with file paths and context.

```json
[
  {
    "id": "extract-all-pages",
    "skills": ["processing-pdfs"],
    "query": "need the text out of evals/files/q3-report.pdf into output.txt, it's two columns",
    "files": ["evals/files/q3-report.pdf"],
    "expected_behavior": [
      "Saves the text to output.txt",
      "output.txt contains text from every page",
      "Keeps the reading order of two-column pages"
    ]
  }
]
```

Assertions (`expected_behavior`):
- 2 to 5 per scenario. Each checks one thing, pass/fail from the output or transcript. Not "does a good job", and not an exact phrase that correct output could word differently.
- At least one per scenario should be something the agent likely misses without the skill. That is what shows the skill's value.
- Leave fine-tuning until after the first run: you often see what "good" looks like only then.

Input files go in `evals/files/`. Make them realistic enough for the checks: if the skill checks that paths exist, give it a small folder, not a lone file.

## 2. Write trigger evals

Save about 20 queries in `evals/trigger-evals.json`: 8 to 10 that should trigger and 8 to 10 that should not.

```json
[
  {"query": "my boss wants a chart from ~/Downloads/sales_final_v2.csv by monday", "should_trigger": true, "set": "train"},
  {"query": "update the formulas in my Excel budget sheet", "should_trigger": false, "set": "validation"}
]
```

- **Should trigger:** vary phrasing (casual, formal, typos), explicitness (some never name the domain), detail and complexity. The useful ones are where the connection isn't obvious from the words.
- **Should not trigger:** mostly near-misses that share keywords with the skill but need something else, especially the user's neighbouring skills. "Write a fibonacci function" tests nothing.
- **Split:** mark about 60% `train` and 40% `validation`, with positives and negatives in both. Keep the split fixed.

## 3. Run behavior evals

Run each scenario in two configurations, each in a fresh context so only the skill's text guides it:
- **with_skill:** the current skill.
- **Baseline:** `without_skill` (no skill) for a new skill. When improving an existing skill, also run `old_skill`: copy the old version to `<workspace>/skill-snapshot/` before editing and point the run there.

Evaluate a copy of the skill that is not installed, so the baseline cannot load it on its own.

**With subagents:** start one fresh subagent per run, in parallel, each with its own output folder `<workspace>/iteration-<n>/<id>/<config>/`:
- With skill: "Read `<skill-path>/SKILL.md` and follow it to do this task: `<query>`. Input files: `<files>`. Write outputs to `<out>`. End by listing what you did and every file you read."
- Baseline: "Do this task: `<query>`. Input files: `<files>`. Write outputs to `<out>`. Do not read anything under `<skill-path>`. End by listing what you did."

Ask each run to save its reply to the user as `<out>/reply.md`, separate from its list of files read: graders get only the reply and output files, so paths and file lists can't reveal the configuration.

If the tool shows tokens and time per run, record them: a skill that doubles cost for a small gain may not be worth it.

**Models:** repeat with_skill for each model the team uses, smallest included. A small model shows where the skill gives too little guidance; a large one shows where it over-explains.

**Repeats:** one run per configuration is enough to start. If with_skill and baseline differ by one assertion or less, run each twice more before drawing conclusions.

**Without subagents:** ask the user to run the prompts in new sessions and paste the results back. If they would rather not, run the baseline yourself first, then read the skill and run it again, and mark results "same-context, likely biased".

**Navigation notes** from the with_skill runs: files read in an unexpected order, links not followed, bundled files never read, or one file read over and over (maybe it belongs in `SKILL.md`).

## 4. Run trigger evals

Best: in the user's own agent with the skill installed, send each query in a new session and note whether the agent loaded the skill's `SKILL.md`. The user may need to do this.

Fallback: give a fresh subagent one query at a time with the names and descriptions of the skills the user has installed (or 4 to 6 plausible neighbours) and ask which skill it would load, if any. This approximates real selection; say so in the report.

Run each query 3 times. Trigger rate = loads ÷ runs. A should-trigger query passes above 0.5; a should-not query passes at 0.5 or below. Change the description using `train` failures only; judge the change by the `validation` pass rate. Name the concept a failed query represents rather than adding its exact words.

## 5. Grade blind

For each scenario, give a fresh grader subagent the `expected_behavior` list and the outputs labelled A, B (and C) in random order, without saying which used the skill. For each assertion it answers PASS or FAIL with a short quote as evidence. Tell it:
- PASS needs concrete evidence; no benefit of the doubt. A heading with nothing useful under it is a FAIL.
- Note assertions that are too easy (pass everywhere), too hard, or can't be checked from the output.

Then map the labels back. The skill's template may reveal which output used it; assertion grading still holds, since each item needs evidence. Without subagents, grade yourself and quote evidence for every PASS.

Show the user the outputs next to the grades and ask for one line of feedback per scenario. "Missing the verdict" is useful; "looks bad" is not; blank means fine.

## 6. Report

Use this format:

```markdown
# Eval results: <skill> · <model(s)> · <date>
| Scenario | with_skill | old_skill | without_skill |
|---|---|---|---|
| extract-all-pages | 3/3 | 2/3 | 1/3 |

**Total:** with_skill <x>/<y> · old_skill <x>/<y> · without_skill <x>/<y>
**Trigger:** train <x>/<y> · validation <x>/<y> · failures: <queries>
**Cost (if known):** with_skill ~<tokens>, <s> · without_skill ~<tokens>, <s>

## Failures
- <scenario> · "<assertion>" · <what happened> · likely cause: SKILL.md:<line> · fix: <change>

## Assertions to change
<pass in every configuration (tell nothing: replace), fail in every configuration (broken or too hard: fix)>

## Where the skill adds value
<assertions that pass with the skill and fail without>

## Navigation notes and user feedback
```

## 7. Iterate

Offer to apply fixes. When fixing:
- Fix the general cause, not the one test case: the skill will see many other prompts.
- Keep it lean. If transcripts show wasted work, remove the instruction behind it. If scores plateau as rules pile up, try removing some.
- Explain the why in the skill rather than adding ALWAYS or NEVER.

Then run every scenario again in a new `iteration-<n+1>/` with fresh contexts, never the context that wrote the fix. Stop when feedback is empty, or scores stop improving.
