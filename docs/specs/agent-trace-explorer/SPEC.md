# Agent Trace Explorer Specification (DEEDZ V1)

Status: Approved
Version: 1.0
Canonical specification for the Agent Trace Explorer. Cross-references: `../../product/PRD.md`, `../../product/SCOPE.md`, `../../product/USER-JOURNEYS.md`, `../../design/DESIGN-BRIEF.md`.

## 1. Overview

The Agent Trace Explorer is the flagship experience of the DEEDZ V1 Playground (`/playground`). It is a visual execution-inspection and recorded-replay workbench. It inspects recorded execution fixtures and never executes the recorded tools.

It goes beyond a static event list: the primary visualization is a chronological execution waterfall rendered with React and SVG, with selective D3 modules used for computation.

## 2. Non-goals (explicit)

- No backend, database or authentication.
- No live agent execution.
- No execution of uploaded code.
- No external API requests.
- No user-uploaded traces.
- No real-time streaming.
- No multi-run comparison.
- No force-directed graph visualization.
- No use of the entire D3 ecosystem or unnecessary visualization dependencies.
- No marketing claims not grounded in verified information (no invented metrics, token counts, costs, latencies or outcomes).

## 3. User experience

### 3.1 Core experience

A user must be able to:

1. Select a recorded execution fixture.
2. Inspect its chronological execution timeline.
3. Select individual spans and events.
4. Inspect recorded inputs, outputs, metadata and errors.
5. Play, pause, step forward, step backward and reset playback.
6. Observe failures, retries and successful recovery.

### 3.2 Fixture selection

- The Playground presents the available fixtures as a list (for example, "Successful execution" and "Failure and recovery").
- Selecting a fixture loads that trace into the workbench.
- Fixture provenance must be visible (captured or illustrative).

### 3.3 Span and event selection

- Spans are selectable via their duration bar in the waterfall and via the textual event list.
- Events are selectable via their timestamped markers in the waterfall and via the textual event list.
- Selecting a span or an event updates the event inspector.
- Hovering a selectable element shows a text preview (for example, span name and operation type).

### 3.4 Event inspector contents

Selecting a span or an event must display:

- Span name and operation type.
- Actor, model or tool (the span's lane).
- Status.
- Start and end offsets.
- Duration (`endOffset - startOffset`).
- Parent span.
- Input and output previews, when available.
- Error details, when the span or event has an error.
- Retry relationship, when the span is a retry.
- Provider, model and token metadata, when recorded.

Selecting an event must display:

- Event kind (start, end, error or message).
- Event timestamp (relative offset).
- Message, when recorded.
- The span the event belongs to.

Sensitive data must not appear in public fixtures.

### 3.5 Playback interactions

Playback controls must provide:

- Play: advance through the recorded events in timestamp order.
- Pause: freeze playback at the current position.
- Step forward: advance to the next recorded event.
- Step backward: return to the previous recorded event.
- Reset: return to the start (offset 0).

During recorded playback, the elapsed-time axis shows a playhead at the current offset, and the timeline reflects the current position. The current selection may follow the playhead.

### 3.6 Playback state

Playback state comprises:

- `currentOffset`: the current relative offset (ticks).
- `isPlaying`: whether playback is running.
- The currently selected span or event, if any.

Controls mutate this state: play/pause toggle `isPlaying`; step forward and step backward move `currentOffset` to the next and previous event timestamp; reset sets `currentOffset` to 0.

## 4. Trace visualization

### 4.1 Layout

The primary visualization is a horizontal timeline:

- A horizontal elapsed-time axis on top.
- Execution lanes below the axis, one lane per kind: agent, model invocation, tool.
- Spans are drawn as duration bars positioned by their start and end offsets.
- Events are drawn as markers positioned at their timestamp offsets.
- Parent-child relationships are drawn as connectors between the parent span and its child spans.
- A playhead shows the current playback offset.

### 4.2 Coordinate system

- Offsets are relative to the run start (0) and use a single time unit (ticks).
- Span start and end offsets define a span's horizontal extent.
- The elapsed-time axis maps offset values to pixel positions using `d3-scale`.
- Duration bars use the span's start and end offsets for positioning and width.
- Event markers use the event's timestamp offset for positioning.

### 4.3 Lanes

Lanes exist for agents, model invocations and tools. Spans are assigned to a lane by their lane value.

### 4.4 Span duration bars

Each span renders a bar from `startOffset` to `endOffset`. The bar's width is proportional to the span's duration relative to the maximum span duration in the trace.

### 4.5 Timestamped event markers

Each event renders a marker at its timestamp offset.

### 4.6 Parent-child relationships

Parent-child relationships are drawn as connectors between the parent span and its child spans. A span's parent is identified by its `parentId`.

### 4.7 Status visual states

Each span has a state: success, failure, or retry. Success, failure and retry must be visually distinct and must not be conveyed by colour alone. Each state also has a text label. A retry span is a span with status `success` and a non-null `retryOf`.

### 4.8 Selection and hover states

Selectable elements (span bars, event markers) must have hover and selection states, with visible focus for keyboard users.

### 4.9 Timeline updates during recorded playback

During playback, the playhead moves along the elapsed-time axis, and the visible window of the timeline updates to reflect the current offset.

### 4.10 Implementation technology

- React manages application state (selection, playback state, current offset) and renders the SVG elements.
- D3 is used only for computation: scale, shape and array utilities.
- Preferred D3 modules: `d3-scale`, `d3-shape`, `d3-array`.
- `d3-hierarchy` is optional, only if a justified hierarchical view is introduced.
- No force-directed graph in V1.

## 5. Data model

The model borrows useful trace/span/event concepts from OpenTelemetry GenAI semantic conventions, but the Agent Trace Explorer does not claim OpenTelemetry compatibility.

### 5.1 Type definitions

```ts
type SpanStatus = 'success' | 'failure';
type SpanLane = 'agent' | 'model' | 'tool';
type EventKind = 'start' | 'end' | 'error' | 'message';

interface TraceRun {
  id: string;            // stable identifier
  name: string;
  provenance: 'captured' | 'illustrative';
  startOffset: number;
  endOffset: number;
  spans: TraceSpan[];
  events: TraceEvent[];
  metadata?: Record<string, unknown>;
}

interface TraceSpan {
  id: string;            // stable identifier
  runId: string;
  parentId: string | null;
  name: string;
  operation: string;
  status: SpanStatus;
  lane: SpanLane;
  startOffset: number;
  endOffset: number;
  inputPreview?: string;
  outputPreview?: string;
  error?: string;
  retryOf?: string;     // span id of the failed span this span retries/recovers
  metadata?: Record<string, unknown>; // provider, model and token metadata, when recorded
}

interface TraceEvent {
  id: string;            // stable identifier
  spanId: string;
  timestamp: number;     // relative offset
  kind: EventKind;
  message?: string;
  metadata?: Record<string, unknown>;
}
```

### 5.2 Relationships

- Spans reference their run via `runId`.
- A span's parent is identified by `parentId`; a span may have no parent (`parentId: null`).
- An event references the span it belongs to via `spanId`.
- A retry span has `retryOf` pointing to the failed span id.
- A retry span is a span with status `success` and a non-null `retryOf`.

### 5.3 Timestamps

All offsets are relative to the run start and use a single time unit (ticks). Spans define `startOffset` and `endOffset`; events define `timestamp`.

### 5.4 Provenance

Each trace carries an explicit provenance: `captured` or `illustrative`.

### 5.5 Metadata rule

Metadata fields are optional and are used only when recorded. No token counts, costs, latencies or execution metrics are invented.

### 5.6 Error and retry relationships

- A span with status `failure` has an error (via its `error` field, when recorded, or via an event of kind `error`).
- A retry span is a span with status `success` and a non-null `retryOf` pointing to the failed span id.
- A failed tool invocation is followed by a retry span, and the successful retry is followed by a tool result span and then the final response.

## 6. Fixtures

Fixtures are static and stored in the repository. They are deterministic: the same fixture data always produces the same trace.

### 6.1 Fixture 1: successful execution

Steps: agent → model invocation → tool invocation → tool result → final response.

| # | Span | Lane | Operation | Status | Offsets |
| --- | --- | --- | --- | --- | --- |
| s1 | agent | agent | agent.start | success | 0–1 |
| s2 | model invocation | model | model.invoke | success | 1–3 |
| s3 | tool invocation | tool | tool.execute | success | 3–5 |
| s4 | tool result | tool | tool.result | success | 5–6 |
| s5 | final response | agent | run.final | success | 6–7 |

Parent-child relationships: s1 is the root; s2's parent is s1; s3's parent is s2; s4's parent is s3; s5's parent is null.

### 6.2 Fixture 2: failure and recovery

Steps: agent → model invocation → tool failure → retry → successful result → final response.

| # | Span | Lane | Operation | Status | Offsets | Retry of |
| --- | --- | --- | --- | --- | --- | --- |
| s1 | agent | agent | agent.start | success | 0–1 | — |
| s2 | model invocation | model | model.invoke | success | 1–3 | — |
| s3 | tool invocation (failed) | tool | tool.execute | failure | 3–4 | — |
| s4 | tool invocation (retry) | tool | tool.execute | success | 4–6 | s3 |
| s5 | tool result | tool | tool.result | success | 6–7 | — |
| s6 | final response | agent | run.final | success | 7–8 | — |

s3 has an error; s4 is the retry of s3 and succeeds.

### 6.3 Provenance rules

- If a fixture is authored rather than captured from an actual execution, its provenance is `illustrative`.
- Simulated tool executions must never be presented as live or production executions.

## 7. Technical boundaries

- Static, repository-stored fixtures.
- No backend, database or authentication.
- No live agent execution.
- No execution of uploaded code.
- No external API requests.
- No user-uploaded traces.
- No real-time streaming.
- No multi-run comparison in V1.
- Replay means deterministic visual playback of recorded events. It does not execute the tools again.

## 8. Accessibility and responsiveness

- Keyboard-accessible controls (play, pause, step forward, step backward, reset).
- Visible focus states.
- A textual event-list alternative (a list of spans and events readable without the visualization).
- Status indications that do not rely on colour alone (for example, text labels "Success", "Failure", "Retry").
- Reduced-motion behaviour.
- Desktop and mobile layouts.
- A usable mobile event-inspector experience.

## 9. Performance considerations

- Fixtures are small and static; no virtualization is required in V1.
- Scale and shape computations (offset to position mapping, connector paths) must be memoized so they do not recompute on every render.
- Only the approved D3 modules may be added as dependencies.

## 10. Acceptance criteria

Testable criteria:

1. Fixture selection: each fixture in the fixture list is selectable and loads its trace.
2. Span and event selection: selecting a span bar or event marker updates the event inspector; selecting an entry in the textual event list does the same.
3. Timeline positioning: offset values map to correct horizontal positions; duration bars have correct extents; event markers sit at their timestamp offsets.
4. Playback controls: play advances through recorded events; pause freezes; step forward and step backward move one event at a time; reset returns to the start.
5. Deterministic replay: replaying the same fixture twice yields an identical trace.
6. Error and retry relationships: a failed span shows error details; a retry span is linked to the failed span via `retryOf`; successful recovery is visible.
7. Responsive layouts: the event inspector remains usable on mobile.
8. Accessibility: controls are keyboard operable; focus states are visible; a textual event-list alternative exists; status is conveyed without colour alone; reduced motion is respected.
9. No network or backend dependencies: the workbench makes no network requests and no backend routes exist.

## 11. Cross-references

- `../../product/PRD.md`
- `../../product/SCOPE.md`
- `../../product/USER-JOURNEYS.md`
- `../../design/DESIGN-BRIEF.md`
- `../../design/REFERENCES.md`

## 12. Open implementation questions

- Contact email address (owned by the product docs).
- Fixture provenance values for the two V1 fixtures (captured vs illustrative).
- D3 dependency versions and the exact dependency set (only the approved modules may be added).
- Final visual design language (deferred; see `../../design/DESIGN-BRIEF.md`).
