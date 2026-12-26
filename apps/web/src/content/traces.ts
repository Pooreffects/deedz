import type { TraceRun } from '@/types/trace';

// Static, deterministic fixtures (SPEC §6). Authored for illustration —
// provenance is therefore 'illustrative'. Nothing here executes, is streamed,
// or was captured from a live model; previews are operational summaries only,
// with no token counts, costs, latencies or sensitive data (SPEC §2, §5.5).

export const FIXTURE_SUCCESS: TraceRun = {
  id: 'fixture-success',
  name: 'Successful execution',
  provenance: 'illustrative',
  startOffset: 0,
  endOffset: 7,
  spans: [
    {
      id: 's1', runId: 'fixture-success', parentId: null,
    name: 'agent', operation: 'agent.start', status: 'success', lane: 'agent',
    startOffset: 0, endOffset: 1,
    inputPreview: 'run request (fixture)',
    outputPreview: 'execution plan recorded',
    },
    {
      id: 's2', runId: 'fixture-success', parentId: 's1',
    name: 'model invocation', operation: 'model.invoke', status: 'success', lane: 'model',
    startOffset: 1, endOffset: 3,
    inputPreview: 'prompt: decide the next step',
    outputPreview: 'tool call issued',
    metadata: { provider: 'illustrative', model: 'fixture-model' },
    },
    {
      id: 's3', runId: 'fixture-success', parentId: 's2',
    name: 'tool invocation', operation: 'tool.execute', status: 'success', lane: 'tool',
    startOffset: 3, endOffset: 5,
    inputPreview: 'tool call: lookup()',
    outputPreview: 'tool returned a result',
    },
    {
      id: 's4', runId: 'fixture-success', parentId: 's3',
    name: 'tool result', operation: 'tool.result', status: 'success', lane: 'tool',
    startOffset: 5, endOffset: 6,
    inputPreview: 'tool output received',
    outputPreview: 'result passed to the agent',
    },
    {
      id: 's5', runId: 'fixture-success', parentId: null,
    name: 'final response', operation: 'run.final', status: 'success', lane: 'agent',
    startOffset: 6, endOffset: 7,
    inputPreview: 'tool result + conversation state',
    outputPreview: 'final answer recorded',
    },
  ],
  events: [
    { id: 'e1', spanId: 's1', timestamp: 0, kind: 'start', message: 'Run started.' },
    { id: 'e2', spanId: 's2', timestamp: 1, kind: 'start', message: 'Model invocation started.' },
    { id: 'e3', spanId: 's2', timestamp: 3, kind: 'end', message: 'Model invocation finished; tool call issued.' },
    { id: 'e4', spanId: 's3', timestamp: 3, kind: 'start', message: 'Tool execution started.' },
    { id: 'e5', spanId: 's3', timestamp: 5, kind: 'end', message: 'Tool execution finished.' },
    { id: 'e6', spanId: 's4', timestamp: 6, kind: 'end', message: 'Tool result recorded.' },
    { id: 'e7', spanId: 's5', timestamp: 7, kind: 'end', message: 'Final response recorded. Run complete.' },
  ],
};

export const FIXTURE_FAILURE_RECOVERY: TraceRun = {
  id: 'fixture-failure-recovery',
  name: 'Failure and recovery',
  provenance: 'illustrative',
  startOffset: 0,
  endOffset: 8,
  spans: [
    {
      id: 's1', runId: 'fixture-failure-recovery', parentId: null,
    name: 'agent', operation: 'agent.start', status: 'success', lane: 'agent',
    startOffset: 0, endOffset: 1,
    inputPreview: 'run request (fixture)',
    outputPreview: 'execution plan recorded',
    },
    {
      id: 's2', runId: 'fixture-failure-recovery', parentId: 's1',
    name: 'model invocation', operation: 'model.invoke', status: 'success', lane: 'model',
    startOffset: 1, endOffset: 3,
    inputPreview: 'prompt: decide the next step',
    outputPreview: 'tool call issued',
    metadata: { provider: 'illustrative', model: 'fixture-model' },
    },
    {
      id: 's3', runId: 'fixture-failure-recovery', parentId: 's2',
    name: 'tool invocation (failed)', operation: 'tool.execute', status: 'failure', lane: 'tool',
    startOffset: 3, endOffset: 4,
    inputPreview: 'tool call: lookup()',
    error: 'Tool timed out before returning a result (recorded fixture error).',
    },
    {
      id: 's4', runId: 'fixture-failure-recovery', parentId: 's2',
    name: 'tool invocation (retry)', operation: 'tool.execute', status: 'success', lane: 'tool',
    startOffset: 4, endOffset: 6,
    retryOf: 's3',
    inputPreview: 'tool call: lookup() — retry attempt',
    outputPreview: 'tool returned a result',
    },
    {
      id: 's5', runId: 'fixture-failure-recovery', parentId: 's4',
    name: 'tool result', operation: 'tool.result', status: 'success', lane: 'tool',
    startOffset: 6, endOffset: 7,
    inputPreview: 'tool output received',
    outputPreview: 'result passed to the agent',
    },
    {
      id: 's6', runId: 'fixture-failure-recovery', parentId: null,
    name: 'final response', operation: 'run.final', status: 'success', lane: 'agent',
    startOffset: 7, endOffset: 8,
    inputPreview: 'tool result + conversation state',
    outputPreview: 'final answer recorded after recovery',
    },
  ],
  events: [
    { id: 'e1', spanId: 's1', timestamp: 0, kind: 'start', message: 'Run started.' },
    { id: 'e2', spanId: 's2', timestamp: 1, kind: 'start', message: 'Model invocation started.' },
    { id: 'e3', spanId: 's2', timestamp: 3, kind: 'end', message: 'Model invocation finished; tool call issued.' },
    { id: 'e4', spanId: 's3', timestamp: 3, kind: 'start', message: 'Tool execution started.' },
    { id: 'e5', spanId: 's3', timestamp: 4, kind: 'error', message: 'Tool timed out before returning a result.' },
    { id: 'e6', spanId: 's4', timestamp: 4, kind: 'start', message: 'Retry started — second attempt of the same tool call.' },
    { id: 'e7', spanId: 's4', timestamp: 6, kind: 'end', message: 'Retry succeeded; tool returned a result.' },
    { id: 'e8', spanId: 's5', timestamp: 7, kind: 'end', message: 'Tool result recorded.' },
    { id: 'e9', spanId: 's6', timestamp: 8, kind: 'end', message: 'Final response recorded. Run recovered.' },
  ],
};

export const TRACE_FIXTURES: TraceRun[] = [FIXTURE_SUCCESS, FIXTURE_FAILURE_RECOVERY];
