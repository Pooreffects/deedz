# DEEDZ V1 — Design References

Status: Approved
Version: 1.0

This list records the external references that inform the V1 design and specification. All URLs are canonical, publicly documented URLs.

| Reference | URL | Role in V1 |
| --- | --- | --- |
| React | <https://react.dev> | Application state management and React rendering of SVG elements in the Agent Trace Explorer. |
| SVG | <https://www.w3.org/TR/SVG2/> | Vector graphics for the waterfall, lanes, duration bars, event markers and connectors. |
| D3 | <https://d3js.org> | Computational visualization library. |
| d3-scale | <https://d3js.org/d3-scale/> | Maps elapsed time to horizontal positions in the waterfall. |
| d3-shape | <https://d3js.org/d3-shape/> | Creates relationship connectors and paths. |
| d3-array | <https://d3js.org/d3-array/> | Calculates extents and groupings. |
| d3-hierarchy | <https://d3js.org/d3-hierarchy/> | Optional; only if a justified hierarchical view is introduced. |
| OpenTelemetry GenAI semantic conventions | <https://opentelemetry.io/docs/specs/semconv/gen-ai/> | Source of borrowed trace/span/event concepts; the Agent Trace Explorer does not claim OpenTelemetry compatibility. |

Internal references:

- `../product/PRD.md`
- `../product/SCOPE.md`
- `../specs/agent-trace-explorer/SPEC.md`
