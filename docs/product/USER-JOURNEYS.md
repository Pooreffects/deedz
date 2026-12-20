# DEEDZ V1 — User Journeys

Status: Approved
Version: 1.0

## 1. Journey: Primary — Founder or team needing product engineering

Actor: founder or team evaluating DEEDZ as an independent product-engineering practice.

Entry point: Home (`/`).

Steps:

1. Arrive at Home and read the positioning: independent product engineering and public proof platform.
2. Open Services (`/services`) to review credible, specific engineering capabilities (not generic agency promises).
3. Open the Playground (`/playground`) and use the Agent Trace Explorer to evaluate real engineering ability.
4. Select a trace fixture, inspect spans and events, and observe failure/retry behaviour in the recorded fixtures.
5. Use Contact (`/contact`) via the direct email CTA to initiate a conversation.

Exit / value: the evaluator can determine from public artifacts whether DEEDZ can product-engineer their needs.

## 2. Journey: Secondary — Recruiter, developer or technical peer

Actor: recruiter, developer or technical peer evaluating DEEDZ as evidence of engineering ability.

Entry point: Playground (`/playground`).

Steps:

1. Arrive at the Playground and review the available recorded fixtures.
2. Select a fixture and inspect the chronological execution waterfall, lanes, spans, events and parent-child relationships.
3. Select individual spans and events to inspect recorded inputs, outputs, metadata and errors.
4. Use playback controls (play, pause, step forward, step backward, reset) to review recorded execution.
5. Verify deterministic replay: the same fixture produces the same trace on repeated inspection.

Exit / value: the evaluator can verify DEEDZ's engineering ability from public artifacts.

## 3. Journey: Content correction and navigation

Actor: visitor of the DEEDZ site.

Entry point: any route.

Steps:

1. Navigate using the navbar and footer links.
2. Confirm that all destinations resolve to real routes or in-page anchors.
3. Read About and confirm the content reflects the independent engineering practice, with contradictory or outdated copy removed.
4. Use Contact via the direct email CTA.

Exit / value: the site is navigable and its content is grounded in verified information.

## Cross-references

- `./PRD.md`
- `./SCOPE.md`
- `../specs/agent-trace-explorer/SPEC.md`
