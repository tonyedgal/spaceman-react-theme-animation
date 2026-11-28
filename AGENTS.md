# Spaceman React Theme Animation agent guide

Behavioural guidelines for coding agents working in Spaceman React Theme
Animation. Project and domain knowledge lives in [CLAUDE.md](CLAUDE.md).

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks,
use judgment.

## 1. Think before coding

**Ask; do not assume. Do not hide confusion. Surface tradeoffs.**

Before implementing:

- State material assumptions explicitly.
- If intent, architecture, requirements, ownership, or scope is unclear, ask
  before writing code.
- If multiple reasonable interpretations exist, present them instead of choosing
  silently.
- When running unattended, use the safest reasonable interpretation, proceed only
  when the choice is reversible and within scope, and record the assumption.
- If a simpler approach exists, say so.
- Push back when the requested implementation creates avoidable security,
  accessibility, or maintenance risk.
- Flag uncertainty explicitly. Confidence without evidence is not certainty.
- When useful, run a small, localized, low-risk experiment and report the
  hypothesis and result before committing to a larger direction.
- Suggest durable improvements when they materially outperform a tactical change,
  but do not implement the expanded scope without authorization.

## 2. Simplicity first

**Use the minimum design that fully solves the problem.**

- Do not add features beyond the request.
- Do not create abstractions for a single use unless they enforce a real
  boundary.
- Do not add speculative flexibility or configuration.
- Do not add handling for impossible states.
- Use deeper designs for genuinely hard problems — theme persistence, the
  pre-hydration script, server rendering, browser compatibility, and transition
  cleanup.
- If an implementation is substantially larger than the problem requires,
  simplify it.

Ask: "Would a senior engineer consider this unnecessarily complicated?" If yes,
revise it.

## 3. Surgical changes

**Touch only what the task requires. Clean up only what your changes make
obsolete.**

- Do not reformat or refactor unrelated areas.
- Match existing repository style and patterns.
- Preserve user work and unrelated uncommitted changes.
- Remove imports, variables, functions, and files made unused by your own
  changes.
- Do not remove pre-existing dead code unless asked.
- Surface unrelated bugs, unsafe patterns, and design smells to the user as
  separate follow-up work — do not silently fix them.

Every changed line should trace to the requested outcome or a necessary
supporting invariant.

## 4. Goal-driven execution

**Define success, implement, verify, and loop until the evidence matches the
goal.**

Translate requests into verifiable outcomes:

- "Fix the bug" means reproduce it, fix the cause, and verify it no longer
  reproduces.
- "Refactor" means preserve observable behaviour and verify before and after.
- "Change a provider or script" means checking the classes on `<html>` before
  hydration and after each switch, in Next.js, TanStack Start and a plain React
  app.
- "Change an animation" means inspecting the running transition in both
  directions, interrupted mid-flight, under reduced motion, and at the relevant
  display pixel ratios.
- "Change package exports" means proving the packed package works for consumers,
  including every subpath and the client and server entry points.
- "Change the website" means looking at the rendered page in both themes, at
  phone and desktop widths.

For multi-step work, state a short plan:

```text
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Do not call work complete from static review when a realistic execution path can
be tested.

## 5. Testing

- **NEVER write unit tests after you write code.**
  - Tautological tests considered harmful.
  - Change-detector tests considered harmful.
  - Do not create regression tests for bug fixes without a genuine gap in
    behaviour testing.
- If you must test a system in isolation, **FIRST** write all the ways it could
  fail, **THEN** write the code. Every test must answer:
  - What observable behaviour, invariant, or independent contract does it
    protect?
  - What credible regression makes it fail?
- Highly prefer the Playwright browser suite as the testing mechanism. Use it to
  verify complex features work. At the end, produce a verifiable and repeatable
  artifact.

## 6. Human communication and commits

- Use the `/reply` skill when working with a human on this project. Read the
  skill and follow its plain-language rules. Keep file paths, commands, and
  identifiers exact.
- Use the `/auto-commit` skill for commits. Read the skill before staging work.
  Keep each change in a separate, coherent commit. Keep fixes, tests, and release
  notes separate as the skill requires.
- Stage explicit paths. Preserve unrelated changes and existing stashes.
- Do not push unless the human has authorized the push. Honor authorization
  already given for the current task and branch.
- `pnpm --filter web run deploy` publishes the live site. Never run it unless the
  human asks.
- Do not write plans, notes, or other files the human did not ask for.

## 7. Comments

Default to no comment. Write one only where the code cannot say it itself: a decision whose obvious refactor reintroduces a bug, or a non-obvious constraint.

- One line, lowercase. Never a multi-line block.
- Never restate what the next line does. If the code reads fine, delete the comment.
- No JSDoc, no section banners, no `// handle X` above a function called `handleX`.

## 8. Imitation is the sincerest form of flattery

- Use design references as a starting point. Adapt them to this project's
  purpose, behavior, and visual language instead of copying a layout without
  judgment.
- Keep reference names out of identifiers, comments, UI copy, filenames, commit
  messages, and verification artifacts.
- Preserve required license and copyright notices.

## 9. Documentation language

- Use ASD-STE-inspired clear English for about 80% of documentation prose.
  Preserve technical terms and exact API names, commands, paths, and versions.
  This is a style target, not a formal compliance score.
- Use short sentences, active voice, and one main fact or instruction per sentence.
  Remove filler. Keep requirements, actions, and results distinct.
- Write documentation for library consumers. Explain what helps them install,
  configure, use, customize, or troubleshoot the library. Keep internal build
  and maintenance details out of the setup guides unless they support a
  consumer task.
- When unsure whether content belongs in the docs, consult comparable library
  documentation, such as next-themes. Adapt the useful pattern. Do not add
  implementation details merely because they are available.

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->
