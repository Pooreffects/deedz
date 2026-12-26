# Skill Routing Map

Installed skills live in `.agents/skills/<id>/SKILL.md`. Load the smallest relevant set **before** implementing; follow loaded instructions; report skills actually used. IDs below match the `name` frontmatter of each `SKILL.md`. User-invoked skills (`disable-model-invocation: true`) load only when the user asks.

## Design

| Skill ID | Purpose | Load when | Skip when |
|---|---|---|---|
| `frontend-design` | Distinctive, intentional visual direction; typography/composition choices | New pages/sections, visual reshaping, art-direction decisions | Logic-only work, bugfixes with no visual change, copy tweaks |
| `web-design-guidelines` | Review UI code against Web Interface Guidelines | UI/UX audits, "review my UI" requests | Building from scratch (use `frontend-ui-engineering`), non-UI work |

## Implementation

| Skill ID | Purpose | Load when | Skip when |
|---|---|---|---|
| `frontend-ui-engineering` | Production-quality accessible responsive UI; design-system adherence | Building/modifying any user-facing interface (DEEDZ default for UI work) | Backend/scripts/docs-only changes |
| `incremental-implementation` | Deliver in thin verifiable slices | Multi-file features, picking up the next task from a plan, large one-shot changes | Single-file small fixes |
| `source-driven-development` | Ground framework/library decisions in official docs, cited | Next.js/React/Tailwind/Framer APIs where correctness matters | Trivial edits; patterns already established in this codebase |
| `prototype` | Throwaway code to answer a design question | Owner asks to sanity-check a UI or state model | Production implementation; settled designs |

## Testing & Accessibility

| Skill ID | Purpose | Load when | Skip when |
|---|---|---|---|
| `test-driven-development` | Red–green–refactor; failing test first | Implementing logic, fixing bugs, changing behaviour | Visual-only or docs work (note: no test runner is currently installed in `apps/web` — do not install one speculatively; verify via build + browser) |
| `accessibility-engineering` | WCAG 2.2 AA audit and remediation | Dedicated a11y audits, pre-ship accessibility checks, contrast/screen-reader concerns | Non-UI tasks (routine UI a11y basics live in `frontend-ui-engineering`) |

## Debugging

| Skill ID | Purpose | Load when | Skip when |
|---|---|---|---|
| `debugging-and-error-recovery` | Systematic root-cause triage instead of guessing | Failing builds/tests, regressions, unexpected runtime behaviour | Planned feature work proceeding normally |

## Architecture & Context

| Skill ID | Purpose | Load when | Skip when |
|---|---|---|---|
| `domain-modeling` | Sharpen terminology; write/edit `GLOSSARY.md` and ADRs | Terminology decisions, recording an ADR | Merely reading the glossary (a habit, not this skill) |
| `context-engineering` | Curate agent context/rules setup | Agent output degrades, session/task switching, configuring rules files | Ordinary tasks with working context |

## Documentation

| Skill ID | Purpose | Load when | Skip when |
|---|---|---|---|
| `writing-for-agents` | Writing agent-facing docs (skills, `AGENTS.md`, pointers) | Editing `AGENTS.md`/`CLAUDE.md`, skills, or agent documentation | Human-facing product documentation |
| `handoff` *(user-invoked)* | Compact conversation into a handoff for another agent | Only when the user asks for a handoff | Never auto-invoke |

## Planning & Shipping

| Skill ID | Purpose | Load when | Skip when |
|---|---|---|---|
| `planning-and-task-breakdown` | Ordered, verifiable task decomposition with acceptance criteria | Large specs, estimation, parallelizable work | Single-step tasks; already-decomposed milestone briefs |
| `code-review-and-quality` | Multi-axis review (correctness, readability, architecture, security, performance) | Before committing/merging; reviewing any diff or PR, including your own | Mid-implementation iterations (use lint/build/browser checks instead) |
| `setup-matt-pocock-skills` *(user-invoked, one-time)* | Scaffolds issue-tracker/domain-doc configuration | First-time repo setup only | Normal work — this repo is already configured (`docs/agents/`) |
| `grill-with-docs` *(user-invoked)* | Relentless interview to sharpen a plan/design while creating ADRs/glossary | Only when the user asks to be grilled | Normal implementation — **currently impaired:** it delegates to a `grilling` skill that is not installed; report, don't improvise |
