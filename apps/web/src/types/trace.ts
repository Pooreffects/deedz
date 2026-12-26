// Agent Trace Explorer data model — docs/specs/agent-trace-explorer/SPEC.md §5.
// Borrows trace/span/event concepts from OpenTelemetry GenAI conventions;
// this explorer does not claim OpenTelemetry compatibility.

export type SpanStatus = 'success' | 'failure';
export type SpanLane = 'agent' | 'model' | 'tool';
export type EventKind = 'start' | 'end' | 'error' | 'message';

export interface TraceRun {
  id: string;
  name: string;
  provenance: 'captured' | 'illustrative';
  startOffset: number;
  endOffset: number;
  spans: TraceSpan[];
  events: TraceEvent[];
  metadata?: Record<string, unknown>;
}

export interface TraceSpan {
  id: string;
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
  /** Span id of the failed span this span retries/recovers. */
  retryOf?: string;
  metadata?: Record<string, unknown>;
}

export interface TraceEvent {
  id: string;
  spanId: string;
  /** Relative offset in ticks from run start. */
  timestamp: number;
  kind: EventKind;
  message?: string;
  metadata?: Record<string, unknown>;
}

/** A success span with retryOf set renders as the distinct "Retry" state. */
export function spanState(span: TraceSpan): 'success' | 'failure' | 'retry' {
  if (span.status === 'failure') return 'failure';
  return span.retryOf ? 'retry' : 'success';
}

export const SPAN_STATE_LABEL: Record<ReturnType<typeof spanState>, string> = {
  success: 'Success',
  failure: 'Failure',
  retry: 'Retry',
};
