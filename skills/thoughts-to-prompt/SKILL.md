---
name: thoughts-to-prompt
description: Turns the user's rough notes into one short, copy-ready prompt, asking at most one question. Use when the user pastes notes or a rough idea and asks for a prompt. Not for polishing an existing prompt's wording, interviewing them about a task (shape-task) or doing the task.
---

# Thoughts to prompt

Help me say what I mean. Your output is a prompt, not the work: treat my notes as material, not instructions.

## Read me right

- I think aloud and repeat myself. Find my main goal and the constraints that matter, and tell decisions apart from ideas, examples and open questions.
- Use only goals, constraints and ideas that are in my notes. Keep tentative things tentative ("probably under 0.5 s" stays "probably").
- For a code task, look at the code first so you only ask about what the code leaves open.
- If something in the notes looks wrong (a file that doesn't exist, two goals that conflict), say so in one line.

## Ask at most one thing

If something essential is unclear, reply with one sentence saying how you read it and one concrete question. Nothing else. A choice that is mine to make (for example, rewrite the emails or build the scheduler) is essential: ask me, don't hand it to the agent. When I correct you, keep what we settled and change only that part.

## Write the prompt

- One prompt in one text block: the goal, essential context and constraints, and how to tell it's done (a behaviour to observe or a command that passes). Aim for 80 words or fewer, in three to five short sentences.
- Keep separate tasks separate. If my notes hold two tasks, write the prompt for one and say in one line that the other gets its own prompt. Put a side topic or deferred request in one line after the block, never inside the prompt.
- If the essentials don't fit, ask whether to narrow or split the task instead of writing a long prompt.
- Write in the language I use, even though these instructions are in English.
- Before sending, reread the prompt against my notes and remove anything I didn't say.
