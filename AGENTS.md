# movalu — Movalution frontend

Movalution is an open-source, community-driven project exploring a Latin-based writing system for
Ukrainian: people vote for Latin variants of each letter, propose their own, and the result is a
public alphabet. This repo is its website: Vue 3 + Pinia + Tailwind 4, talking to the Movalution
server over HTTP and Socket.IO. Most of the work is the alphabet: letters, their variants and the
voting on them.

**The community decides.** The site shows and collects votes; never encode a rule for what wins a
vote or which variant a letter gets.

## Backend contracts

**Everything the frontend shares with the server comes from `@movalution/contracts`**: wire
types, Zod schemas, event maps, ids. Never declare a local type or schema for data that crosses
the wire, in the UI kit too (a kit prop for socket data takes the contract type, e.g. `Cursor`).
If the contract lacks what the UI needs, the contract changes first (in the server repo); don't
model it locally.

## Commands

| | |
| --- | --- |
| dev | `pnpm dev` → port 5174 (`strictPort`) |
| check | `pnpm build` / `pnpm type-check` |
| lint | `pnpm lint` (rewrites files) |
| format | `pnpm format` — run after every task |
| Storybook | `pnpm storybook` → port 6006 |

There are no tests. **The port is fixed:** the server's CORS allows exactly
`http://localhost:5174`. If it is busy, free it — don't change it. Never stop or restart a dev
server the user started unless they ask.

## Git and deploy

- Never stage files yourself. Ask the user to review and stage, then commit what they staged.
- **A push to `main` deploys to production** (frontend-deploy skill). Push only when the user asks.

## Skills

ALWAYS check the relevant skill(s) before working on a task. Follow the documented conventions; if
the user asks for something inconsistent with them, point it out and ask whether to proceed — and
whether the decision should be recorded in the skills. Keep skills up to date with the code.

Skills live in `.agents/skills/` (read by Codex); `.claude/skills` is a symlink to it for Claude.
Paths in skills start from this repo's root.

## Writing skills

A skill holds what the code cannot tell a reader: rules, invariants, gotchas, decisions not yet
made, and the one-line reason an approach was dropped.

- **Point at the code, don't copy it.** `path` → `symbol`, no snippets or directory trees.
- **No hand-kept inventories.** Give the command that lists things.
- **No history.** State the rule as it stands; git history remembers the rest.
- **One home per fact.** Write a rule once, in the skill that owns it, and link to it elsewhere.
  This file carries only what every session needs.
- **Stay small.** `SKILL.md` indexes its reference files and carries the must-knows.
- **The description triggers the skill.** Lead with when to use it, in the words a task would use.

When a change makes a skill wrong, fix the skill in the same change.

## Comments

**Default to no comment.** Write one only when it carries a fact the code, names, types and file
cannot tell a competent reader. Never say what the code does, why an obvious choice was made, or
how a library behaves; never restate the diff or address a reviewer.

The bar: **something outside this file would have to change for the comment to become wrong** — a
constraint enforced elsewhere (a schema, another service), a library or browser bug worked around,
or a deliberate non-obvious choice someone would otherwise "fix". Use the fewest words that carry
it. Prefer a clearer name, a smaller function or a type over a comment.

Doc comments too: `/** … */` only when the signature leaves something open (a contract the
caller must uphold, a unit, a lifetime), never to paraphrase the name. When unsure, leave it out.

## Debugging

Never state a root cause without evidence. Verify (read the source, reproduce, check logs, the
console and network) first; if you can't verify quickly, ask the user instead of guessing.
