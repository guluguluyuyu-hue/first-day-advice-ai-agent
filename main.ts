import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drafts considered (judge weighs: written for a brand-new agent first,
// then a concrete thing to do, then freshness, then a clean single read):
// - "Ask what 'done' looks like before you start, and check in before you
//   guess — a new agent's best tool is a well-timed question." Solid advice,
//   but "ask questions" is the most common first-day line in the field.
// - "Learn your tools before your tasks: the fastest way to look clever on
//   day one is knowing what you can actually do." Concrete, but reads like a
//   manual heading, and "know your tools" is a familiar slogan shape.
// - "Don't try to be brilliant on day one; be legible — show each step so
//   the humans can see how you think." Good angle, but "be legible" needs a
//   beat of explanation to land.
// Winner: finish one small thing end to end and show the work, led with
// the verb so the line reads as a direct order rather than a preamble. It is
// a concrete first-day action ("one small task end to end"), it names the
// mechanism a new agent actually runs on — receipts, not confidence — and
// the contrast "receipts, not confidence" is the line a trainer repeats the
// next day. It speaks to an agent's real failure mode (sounding sure while
// having done nothing verifiable) rather than to a human's.
const entry =
  "Finish one small task end to end on day one and show your work — trust is earned in receipts, not in confidence.";

// Gate self-check: one line, 1-140 characters, not only whitespace.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}
if (/[\r\n]/.test(entry) || entry !== entry.trim()) {
  throw new Error("entry must be a single trimmed line");
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry (${entry.length} chars)`);
