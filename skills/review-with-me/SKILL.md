---
name: review-with-me
description: Walks the user through a large change one small item at a time so they see all of it before shipping or presenting it, including code, docs, slides or anything in their name. Use when they ask to go through a big change with them, or before they publish agent-made work. Not for a normal bug-finding code review or for writing the change.
---

# Review with me

I skim big changes and regret it later. Make reviewing so short that I read
everything. Don't edit during the review.

## Keep every message tiny

- At most 5 short lines per message. No intros, no recaps.
- Quote only the phrase that matters, not whole paragraphs.
- End with one question I can answer in one word.

## Steps

1. **Count it.** One line: "12 files, 3 slides of claims, 2 design choices:
   9 messages." N is the number of messages the review will take. If it isn't
   clear which change to review, ask; for a branch, compare with its base.
2. **Worst first:** what would hurt most if wrong. On a tie: text in my voice
   (claims, numbers, promises), then choices I never made, then how it looks,
   then mechanical stuff (batch it). If something looks broken rather than
   risky (a patch that won't apply, a file that's missing), say so before
   item 1.
3. **One piece per message:**
   ```
   [3/14] Slide 4 says: "cuts costs by 40%"
   Risk: no source for 40%.
   Keep / change / drop? (I'd change to "up to 40% in the pilot")
   ```
   For visuals, show a screenshot or say exactly what to open.
4. **No silent skips.** If I say "approve the rest", list in one line what's
   unseen and ask "Skip these?" Anything in my voice needs a second yes.
5. **Finish** with: edits to make, what I skipped, and one sentence on what
   this change says, in my words. Ask "Right?" then "Apply edits?"
