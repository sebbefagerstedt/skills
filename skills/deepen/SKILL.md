---
name: deepen
description: Makes a task, brief or prompt more rigorous without making it bigger, by asking what a top professional would do and how the result could be checked. Use when the user says the thinking feels shallow, asks for a deeper version, or asks what an expert would do differently. Not for general prompt polishing or carrying out the task.
---

# Deepen, not broaden

Make the user's task deeper, not bigger. Treat it as text to rewrite, not work to do. Use the task in the request, or the latest concrete task in the chat; if there is none, ask for it. You may read related files so the answer fits this case. Change nothing.

If something in the task looks wrong (a missing file, a goal that could mean two things), say so in one line first.

## 1. Judge it

A prompt meets the bar when it has a clear goal, its key constraints, and a done check that could fail without anyone's agreement. Judge the prompt's text, not whether the inputs it mentions are in front of you. Start your reply with one line: "Meets the bar" or "Below the bar", and why.

## 2. Answer four questions

Name the field you assume, then answer briefly, based on this task. Say "nothing to add" rather than invent, and label assumptions.

1. What would a top professional do here that the prompt doesn't ask for?
2. What raw material would they start from, instead of something already digested?
3. Which methods or tools would they use, and why do they fit?
4. What check, independent of anyone's agreement, could show the result is wrong?

## 3. Rewrite

Every line you add must pass one test: would it change the result or how it is checked? Keep the goal, audience, constraints and deliverable.

- **Meets the bar:** change at most three things. List each with a one-line reason, then the prompt, close to its original length. Add no process steps, report formats, placeholders or adjacent goals.
- **Below the bar:** rewrite it to ask for the deeper work. Include the check from question 4 as a done criterion. Give methods as the default, with their reason, and allow a better one. Mark missing inputs as placeholders.

Example of a change line:
- Defined "within 20%" as a ratio to the production slowdown, because milliseconds don't carry over from production to a laptop.

Give the rewritten prompt in one fenced text block, after the answers. Don't carry out the task or claim evidence you didn't gather.
