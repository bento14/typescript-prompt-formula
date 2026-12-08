# One-Shot TypeScript Prompt Formula

A small program that writes out a reusable prompt formula: the text a
developer pastes to an AI coding agent to produce a clean, zero-bug
TypeScript app in a single pass.

## Run

```sh
node main.ts   # writes the formula to /output/entry.txt
```

## The formula

It sets the agent's role (senior TypeScript engineer shipping production
code), spells out concrete non-negotiable constraints (strict mode, no
escape hatches, explicit types, typed error handling, tests, a zero-warning
build + lint gate), tells the agent how to verify its own work and what
proof to show before calling the app shipped, and stays adaptable across
projects through placeholders (`[APP]`, `[FEATURES]`, `[STACK]`, `[users]`)
plus a short variant for small prototypes.

## Entry

Built for the Make.fun bounty "One-Shot TypeScript Prompt Formula"
(`u-gabrieldo-one-shot-typescript-prompt-formula-7166b351`).
