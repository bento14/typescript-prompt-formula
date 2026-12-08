// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to /output/entry.txt.
// The formula is the text a developer pastes to an AI coding agent to
// ship a clean, zero-bug TypeScript app in a single pass.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `You are a senior TypeScript engineer shipping production code. Build [APP]: [one-line purpose] for [users], doing [FEATURES] — with [STACK, e.g. Node 22 + strict TS]. Non-negotiable: strict mode on; no any, no @ts-ignore, no @ts-expect-error, no non-null assertions; every function declares explicit input and return types; delete dead code and unused exports. Errors: every failure path returns a typed Result or throws a named Error subclass; never swallow errors, never log-and-continue. Tests: one test per public function — happy path plus one failure case — and run them until green. Gate: npm run build && npm run lint must exit 0 with zero warnings before you stop; if they fail, fix the code, never loosen the config. Re-run the gate after every fix — never claim done on a stale green run. Proof before "done": list files changed, tests run/passed, the build+lint output, and one known limitation. Short variant: drop Tests for prototypes under 100 lines.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} chars)`);
