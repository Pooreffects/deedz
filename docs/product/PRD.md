# DEEDZ V1 — Product Requirements Document

Status: Approved
Version: 1.0
Applies to: DEEDZ V1 (`/`, `/playground`, `/services`, `/about`, `/contact`)

## 1. Purpose

This document defines the V1 product requirements derived from the approved DEEDZ V1 decisions. It is the canonical product statement. Other documents cross-reference it; they do not restate it.

## 2. Approved positioning

DEEDZ is an independent product-engineering practice and a public proof platform.

Public-facing positioning must emphasise independent product engineering. The Venture Lab, SaaS, KaaS and product-pipeline positioning are removed from the approved V1 direction.

## 3. Approved scope

- Routes: `/` (Home), `/playground` (Playground, featuring the Agent Trace Explorer), `/services` (Services), `/about` (About), `/contact` (Contact).
- The Products page is excluded from V1.
- The Agent Trace Explorer is the flagship engineering demonstration. Its full specification is `../specs/agent-trace-explorer/SPEC.md`.

## 4. Approved audience hierarchy

Primary audience: founders and teams who need product engineering capabilities.

Secondary audience: recruiters, developers and technical peers who evaluate DEEDZ as evidence of engineering ability.

One brand, one set of public narratives. The primary audience drives the commercial conversion journey; the secondary audience is served as evidence consumers.

## 5. Product goals

1. Establish credibility and communicate an understandable engineering offer.
2. Demonstrate real engineering ability through the Agent Trace Explorer.
3. Convert the primary audience through credible Services and a functional Contact mechanism.
4. Serve the secondary audience as evidence consumers.

## 6. Content requirements

- About must be rewritten around the actual independent engineering practice.
- Contradictory or outdated copy must be replaced (for example: claims of Supabase, "Next.js 15", Algeria-specific narratives, and fabricated status indicators).
- No fabricated status indicators, metrics, testimonials, clients or outcomes.
- Navigation and footer destinations must resolve to real routes or in-page anchors. Dead links (for example `/privacy` and `/terms`) must be removed unless the corresponding pages exist.

## 7. Constraints

- One engineer; limited budget; achievable scope.
- The existing Next.js/Turborepo architecture is preserved unless evidence supports a change.
- The documentation phase must not modify application code, dependency manifests or the lockfile.

## 8. Success criteria (V1)

- The five approved routes exist and are reachable via navigation.
- All navigation and footer links resolve to real routes or in-page anchors.
- About content is grounded in verified repository information.
- The Playground renders deterministic, repository-stored fixtures and has no network or backend dependencies.
- Contact is functional via a direct email CTA (the email address is an open implementation question; see section 9).

## 9. Open implementation questions

- The direct email address for the Contact CTA.
- Fixture provenance values for the two V1 fixtures (captured vs illustrative).
- Final visual design language (deferred; see `../design/DESIGN-BRIEF.md`).

## 10. Cross-references

- `./SCOPE.md`
- `./USER-JOURNEYS.md`
- `../design/DESIGN-BRIEF.md`
- `../design/REFERENCES.md`
- `../specs/agent-trace-explorer/SPEC.md`
