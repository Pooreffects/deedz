## Agent skills

### Issue tracker

Issues live in the repo's GitHub Issues (github.com/Pooreffects/deedz). See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context layout (one `GLOSSARY.md` + `docs/adr/` at the repo root). See `docs/agents/domain.md`.

## Skill-First Engineering

Skills are installed under `.agents/skills/`. **Before implementing any non-trivial task, evaluate their descriptions in `docs/agents/SKILL-ROUTING.md`, load the smallest relevant set with the native skill mechanism, and follow those instructions through implementation and verification.** Done means: applicable skills identified, loaded, and actually applied — and named in the completion report. Loading every skill, or forcing an irrelevant one, is a failure mode; if none applies, proceed without one and state why in one line. Skip skill loading for trivial or purely conversational tasks.

Instruction precedence when guidance conflicts: repository instructions and safety requirements → approved product/design documents (`docs/product/`, `docs/design/DESIGN.md`) → loaded skill guidance → agent judgment. A skill never authorizes changing approved positioning, scope, or settled decisions. Skills marked user-invoked (`disable-model-invocation: true`) load only when the user asks.
