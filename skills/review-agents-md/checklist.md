# AGENTS.md checklist

Sources: Anthropic's CLAUDE.md guidance and opencode's rules documentation. Everything needed is in this file and SKILL.md; no network access is needed. The advice is about instruction files in general, not one model. Severity is a default; change it when context justifies it and say why.

## Keep (P): belongs in an always-loaded file

| ID | Keep when the line is… |
|---|---|
| P1 | An exact verification command: install, build, test, run one test file, lint, typecheck. The most useful line in the file |
| P2 | A place where the code misleads: an old pattern new code must not copy, a folder that looks unused but isn't, generated files not to edit |
| P3 | A decision not visible in the repo: which helper the team chose, how deploys work, what needs review |
| P4 | A convention that differs from the language or tool default |
| P5 | Something the person has had to correct more than once |

## Cut (K)

| ID | Cut when the line is… | Severity |
|---|---|---|
| K1 | A folder tree or file layout the agent can list | Major |
| K2 | A dependency list, tech stack or version list readable from manifest files | Major |
| K3 | An architecture overview the code already shows. Keep only the non-obvious part (one or two lines) | Major |
| K4 | Generic advice any capable model follows: "write clean code", "use meaningful names", "handle errors", "be careful" | Major |
| K5 | A restatement of linter, formatter or compiler settings that tools already enforce | Minor |
| K6 | A long code sample. Point to a real file that shows the pattern instead | Minor |
| K7 | History or time-bound text: "we migrated from X in 2023", "until the Q3 release" | Minor |
| K8 | A duplicate: the same rule twice, or in both the global and a project file | Minor |
| K9 | Vague enough that nobody could check it: "keep things organized", "test your changes". Rewrite to a concrete line (Q1) or cut | Major |

## Move (M): useful, but not on every task

| ID | Move when… | To | Severity |
|---|---|---|---|
| M1 | It applies to one folder or package | A nested `AGENTS.md` in that folder (loads only when the agent works there) | Major |
| M2 | It is a procedure used sometimes: release, migration, new service, incident | A skill in `.opencode/skills/<name>/SKILL.md` with a description saying when to use it (only name and description load until needed) | Major |
| M3 | It is reference material: API conventions, style guide, glossary | A doc file, linked with when to read it: "Before changing the public API, read docs/api-style.md" | Major |
| M4 | It must never be broken, with no exceptions: "never push to main", "never edit migrations/" | An opencode `permissions` deny or ask rule in `opencode.json`. Prose rules are followed most of the time, not always | Major |
| M5 | It applies to one kind of task (reviewing, writing docs) | A skill, as in M2 | Minor |
| M6 | It is a personal preference, not a team rule | `~/.config/opencode/AGENTS.md` | Minor |
| M7 | A file in the `instructions` config pulls in a large doc (CONTRIBUTING.md, a whole docs folder) every session | Remove from `instructions`; link it as in M3 | Major |

Note: splitting a file and pulling the parts back in through `instructions` does not shorten anything. Those files still load every session.

## Quality (Q)

| ID | Check | Severity |
|---|---|---|
| Q1 | Specific and checkable: "Use 2-space indentation", not "format code nicely"; "Run `pnpm test` before committing", not "test your changes" | Major |
| Q2 | No contradictions within a file or across global, root, nested and `instructions` files. opencode combines them and does not pick a winner | Major |
| Q3 | Every path, script and command named still exists. Check with glob, read and the manifest files | Major |
| Q4 | No piles of emphasis (IMPORTANT, CRITICAL, ALL CAPS, repeated NEVER). Current models over-apply emphasized rules. If a rule keeps being missed, the file is too long or it belongs in M4 | Minor (Major if widespread) |
| Q5 | No old prompting tricks: "You are a world-class engineer", "think step by step", "take a deep breath", rewards or threats | Minor |
| Q6 | Grouped under headers with short bullets, not long paragraphs. Suggested sections: Commands, Conventions, Gotchas | Minor |
| Q7 | No instructions for tools or features this agent does not have: another product's tool names, or `@path` imports (Claude Code expands them; opencode's docs don't say AGENTS.md does, so the agent may see plain text). Use an M3 link instead | Major |
| Q8 | Not both `AGENTS.md` and a different `CLAUDE.md` in one folder: opencode reads only `AGENTS.md` there, so the other drifts. Keep one, or make one a symlink | Minor |
| Q9 | Says what to do, not only what not to do. "Use `src/lib/errors.ts` helpers" beats "Don't throw raw strings" alone | Minor |
