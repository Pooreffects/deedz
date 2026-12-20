# DEEDZ V1 — Design Brief

Status: Approved for structure; final visual design language deferred
Version: 1.0

## 1. Approved design requirements for the Agent Trace Explorer

These requirements come from the approved Agent Trace Explorer scope. The canonical, detailed specification is `../specs/agent-trace-explorer/SPEC.md`.

### 1.1 Primary visualization

- The primary visualization is a chronological execution waterfall rendered using React and SVG.
- D3 is used as a computational visualization library only, not as a competing DOM renderer.
- Preferred D3 modules: `d3-scale` (map elapsed time to horizontal positions), `d3-shape` (relationship connectors and paths), `d3-array` (extent and grouping calculations).
- `d3-hierarchy` is optional, only if a justified hierarchical view is introduced.
- The entire D3 ecosystem or unnecessary visualization dependencies are out of scope.
- A force-directed graph is out of scope for V1.

### 1.2 Required waterfall elements

- Horizontal elapsed-time axis.
- Execution lanes for agents, model invocations and tools.
- Duration bars for spans.
- Timestamped event markers.
- Parent-child relationships.
- Distinct visual states for success, failure and retry.
- Selection and hover states.
- Timeline updates during recorded playback.

### 1.3 Accessibility and responsiveness requirements

- Keyboard-accessible controls.
- Visible focus states.
- A textual event-list alternative.
- Status indications that do not rely on colour alone.
- Reduced-motion behaviour.
- Desktop and mobile layouts.
- A usable mobile event-inspector experience.

## 2. Deferred: final visual design language

The final visual design language (art direction, visual research, design system, exact visual treatment) requires visual research, art direction and human approval.

The root `DESIGN.md` is intentionally not created in V1.

This is an OPEN IMPLEMENTATION QUESTION, not an unresolved product decision.

## Cross-references

- `../design/REFERENCES.md`
- `../specs/agent-trace-explorer/SPEC.md`
- `../product/PRD.md`
