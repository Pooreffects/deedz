# DEEDZ V1 — Scope Document

Status: Approved
Version: 1.0

## 1. In scope

- The five approved routes: `/` (Home), `/playground` (Playground, featuring the Agent Trace Explorer), `/services` (Services), `/about` (About), `/contact` (Contact).
- The Agent Trace Explorer, including its core experience, visualization, data model, fixtures, accessibility and acceptance criteria. The canonical specification is `../specs/agent-trace-explorer/SPEC.md`.
- Static, repository-stored fixture data.
- Content corrections required by Decision 5 (rewrite About, replace contradictory copy, remove fabricated status indicators, correct navigation and footer destinations, make Contact functional).

## 2. Out of scope (explicit non-goals)

- The Products page.
- Backend, database and authentication.
- Live agent execution, execution of uploaded code, external API requests.
- User-uploaded traces.
- Real-time streaming.
- Multi-run comparison.
- Force-directed graph visualization.
- The full D3 ecosystem or unnecessary visualization dependencies.
- Marketing claims not grounded in verified information (no invented metrics, testimonials, clients or outcomes).
- Legal pages (`/privacy`, `/terms`) unless they are created.

## 3. Technical boundaries

- Fixtures are static and stored in the repository.
- Replay is deterministic visual playback of recorded events; it does not execute the tools again.
- No new runtime dependencies during the documentation phase. The implementation phase may add only the D3 modules listed in the Agent Trace Explorer specification (see `../specs/agent-trace-explorer/SPEC.md`).

## 4. Architectural constraint

The existing Next.js App Router / Turborepo structure is preserved unless evidence supports a change.

## 5. Open implementation questions

- Contact email address.
- Fixture provenance values for the two V1 fixtures.
- Final visual design language (see `../design/DESIGN-BRIEF.md`).
