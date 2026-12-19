# AutoOps AI — AI Engineer

## Resume bullets

- Built a Groq decision agent for onboarding failures that returns 3 recovery actions and falls back to operator hints when inference fails.
- Converted meeting transcripts into 5 structured task fields using Llama 3.3 and normalized missing owners, priorities and dependencies before dashboard review.
- Bounded meeting analysis retries at 4 attempts with 5-second waits on rate limits and cached normalized transcripts to reuse successful results.
- Coordinated 6 simulated onboarding steps with a separate planning prompt and timestamped execution logs, giving operators a reviewable recovery history.

## Design interview questions

### 1. Who decides what to retry?

The model proposes an action with reasoning. Code checks the action and the engine owns execution. This keeps recovery predictable when the provider returns malformed text, but a fallback still depends on the operator’s classification.

[backend/workflowGroqAgents.js:90-120](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L90-L120) · [backend/workflowEngine.js:707-716](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L707-L716)

### 2. Why cache normalized text?

Whitespace changes should not force duplicate inference. Collapsing whitespace makes keys reusable but discards formatting cues and retains transcript text in memory. Add tenant scope and expiry before handling client transcripts.

[backend/meetingGroq.js:6-20](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L6-L20) · [backend/meetingGroq.js:142-157](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L142-L157)

### 3. What separates planning from extraction?

The orchestrator describes coordination and watchouts. The meeting prompt emits a list of tasks. Independent contracts permit focused evaluation but add maintenance and inference cost.

[backend/workflowGroqAgents.js:5-22](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L5-L22) · [backend/meetingGroq.js:1-13](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L1-L13)

## ATS keywords

| Keyword | Source |
|---|---|
| Groq | [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) |
| llama-3.3-70b-versatile | [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) |
| system | [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) |
| JSON.parse | [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) |
| temperature | [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) |
| max_tokens | [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) |
| confidence | [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) |
| dependencies | [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) |
| WebSocket | [frontend/src/hooks/useWebSocket.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/hooks/useWebSocket.js) |
| Express | [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) |
| n8n | [frontend/src/config/endpoints.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js) |
| Map | [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js) |

## Evidence and scope

[autoops_ai at a3fcbd3](https://github.com/charan270469/autoops_ai/tree/a3fcbd3371419cf3034503be27346d43a8c7e4e5) · 35 tracked files · 2 commits reachable from the audited revision. The commit dates span 2026-06-03 to 2026-06-03. Total development time is **NOT FOUND**.

Onboarding is a simulation. `README.md:275-282` claims onboarding fell from 8 to 2 days, manual coordination from 68% to near zero and auditability from 0% to 100%. Measurement methodology and supporting observations were NOT FOUND. Exclude these claims from resume results. The step assignments in `backend/mockAgents.js` do not establish real payroll or account provisioning. `frontend/src/config/endpoints.js` points to n8n test webhooks. Customer adoption, deployment uptime, time saved and autonomous recovery rate are **NOT FOUND**.

### Bullet sources

1. [backend/workflowGroqAgents.js:3-19](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L3-L19) · [backend/workflowEngine.js:707-716](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L707-L716)
2. [backend/meetingGroq.js:1-39](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L1-L39) · [backend/routes/meeting.js:131-176](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js#L131-L176)
3. [backend/meetingGroq.js:9-19](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L9-L19) · [backend/meetingGroq.js:142-214](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L142-L214)
4. [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [backend/workflowEngine.js:511-542](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L511-L542) · [backend/agentLogger.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/agentLogger.js)

### Role-specific findings

| Capability | File path | What it proves |
|---|---|---|
| Model selection | [backend/workflowGroqAgents.js:3-22](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L3-L22) · [backend/workflowGroqAgents.js:82-111](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L82-L111) · [backend/workflowGroqAgents.js:161-170](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L161-L170) · [backend/meetingGroq.js:157-176](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L157-L176) | Groq defaults to llama-3.3-70b-versatile with GROQ_MODEL override. Decision and coordination use temperature 0.2 and caps of 500 and 400 tokens. Meeting analysis uses 0.3 and 1,000. |
| Prompt contract | [backend/meetingGroq.js:1-39](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L1-L39) · [backend/workflowGroqAgents.js:5-31](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L5-L31) · [backend/workflowGroqAgents.js:90-121](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L90-L121) | System and user messages request JSON. Fence stripping, parsing, action normalization and bounded reasoning text provide application checks. Demonstration pairs, strict provider JSON Schema and native tool calls are NOT FOUND. |
| Context and retrieval | [backend/meetingGroq.js:142-176](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L142-L176) · [backend/workflowGroqAgents.js:50-93](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L50-L93) · [backend/workflowEngine.js:320-340](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L320-L340) | Inputs come from the current transcript or workflow state. Cache keys collapse whitespace. Chunking, embeddings, vector retrieval, reranking, source citations and long-term conversational memory are NOT FOUND. |
| Uncertainty | [backend/workflowGroqAgents.js:5-14](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js#L5-L14) · [backend/workflowEngine.js:707-716](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L707-L716) | The prompt asks for confidence between 0.7 and 0.95. This is an instructed range. Statistical calibration and a verified hallucination rate are NOT FOUND. |
| Agent execution | [backend/workflowEngine.js:511-543](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L511-L543) · [backend/workflowEngine.js:707-716](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L707-L716) · [backend/server.js:27-58](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js#L27-L58) | Explicit control flow invokes coordination and recovery. WebSocket transports state events. Open-ended planning, MCP, model token streaming and autonomous external tool execution are NOT FOUND. |
| Reliability and price | [backend/meetingGroq.js:142-214](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L142-L214) · [backend/routes/meeting.js:131-176](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js#L131-L176) | Successful analyses use an in-process Map. HTTP 429 retries are bounded at 4 attempts with 5-second delays. Request budgets, cache eviction and a global spending cap are NOT FOUND. |
| Evaluation | [backend/agentLogger.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/agentLogger.js) · [frontend/src/components/AuditLog.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/AuditLog.jsx) · [backend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/package.json) · [frontend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/package.json) | Human-readable logs and an audit interface exist. A labeled test set, automated model evals, distributed traces and persisted latency or token percentiles are NOT FOUND. |
| Onboarding model | [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [backend/workflowEngine.js:320-340](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L320-L340) | Six mock assignments cover HR data, email, IT setup, payroll, compliance and manager tasks. Each run has a UUID, status, step index, execution lock, epoch, recovery session and audit trail. |
| Recovery boundary | [backend/workflowEngine.js:205-294](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L205-L294) · [backend/workflowEngine.js:543-543](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L543-L543) · [backend/workflowEngine.js:707-716](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L707-L716) | Transient, dependency and hard faults are distinct. The simulated transient path schedules up to 3 retries with 2-second waits. Session and active-state checks reject outdated callbacks. Model failure can use the operator hint. |
| Human controls | [backend/routes/workflow.js:80-182](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js#L80-L182) · [backend/agentLogger.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/agentLogger.js) | Routes accept retry, reordering and escalation requests. Step entries carry timestamp, level and message. Durable audit retention is NOT FOUND. |
| Meeting contract | [backend/meetingGroq.js:1-39](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L1-L39) · [backend/routes/meeting.js:131-176](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js#L131-L176) | Task, owner, deadline, priority and dependencies are normalized. Empty transcripts return 400 and missing Groq credentials return 503. A cache hit skips a second analysis-store write. |
| Runtime | [backend/server.js:10-58](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js#L10-L58) · [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) · [backend/meetingStore.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingStore.js) | Express uses port 3001 and permits the localhost frontend on 3000. Browser localStorage and in-process server state have different lifetimes. Shared database, signed-in tenant boundaries, Docker and CI are NOT FOUND. |
| Integration scope | [frontend/src/config/endpoints.js:1-21](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js#L1-L21) · [frontend/src/App.jsx:278-299](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx#L278-L299) · [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) | The client defines 3 n8n test URLs and handles an optional onboarding plan. README describes a tunnel. External workflow execution and deployment status are NOT FOUND. |

## Measurements and reproduction

### Transcript benchmark

With the backend running and Groq configured, use a fresh synthetic transcript. The first call may incur provider charges. A repeated cache hit measures reuse, not model latency.

```powershell
$body = @{transcript="Pilot $([guid]::NewGuid()). Alex will send the plan Friday. High priority."} | ConvertTo-Json
1..2 | ForEach-Object {
  $sw=[Diagnostics.Stopwatch]::StartNew()
  $r=Invoke-RestMethod -Uri http://localhost:3001/api/meeting/analyze -Method Post -Body $body -ContentType application/json
  [pscustomobject]@{ms=$sw.ElapsedMilliseconds;source=$r.source;tasks=$r.totalTasks;high=$r.highPriorityCount}
}
```

For each labeled transcript, match normalized task and owner pairs against a human key. Report precision, recall and deadline agreement separately. Record SDK usage at the completion calls in `backend/meetingGroq.js` and `backend/workflowGroqAgents.js`. Sum input and output tokens times the respective per-million prices, divide by a million, then multiply mean per-request cost by 1,000. Prices and usage totals are **NOT FOUND**. Count avoided completions by comparing SDK call counts across repeated inputs with and without caching. Retrieval Hit@1 has no defined retriever here.

Commands are proposed checks from the audited checkout unless stated otherwise. No live provider, deployment or customer benchmark was run for this report. Use synthetic inputs and test accounts.

## Gaps and smallest fixes

| Gap | Evidence boundary | Proposed first change |
|---|---|---|
| Evaluation | [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) · [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) | Add synthetic transcripts with expected owners and a decision matrix for each failure type. |
| MCP | [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) | Expose workflow status as a read-only tool after adding access checks. |
| Tracing and cost | [backend/agentLogger.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/agentLogger.js) · [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) | Record run ID, model, elapsed time, cache source and token usage without raw transcripts. |
| Guardrails | [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) · [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) | Validate all task fields with a schema and require approval for consequential external actions. |

## Repository inventory

[Tracked tree](https://github.com/charan270469/autoops_ai/tree/a3fcbd3371419cf3034503be27346d43a8c7e4e5). NOT FOUND means the audited snapshot did not establish the claim. Stored results, implementation defaults and proposed measurements are distinct.

<details><summary>HTTP declarations by source file</summary>

Router paths are shown before mounting. Separate entry points can duplicate paths.

- [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) — POST `/tasks`
- [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) — GET `/tasks`
- [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) — PATCH `/tasks/:taskId`
- [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) — GET `/analysis-store`
- [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) — POST `/analyze`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — POST `/n8n-plan`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — GET `/n8n-plan/:workflowId`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — POST `/retry`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — POST `/reorder`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — POST `/escalate`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — GET `/escalations`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — POST `/start`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — GET `/:id`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — POST `/:id/next`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — POST `/:id/fail`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — GET `/:id/audit`
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — GET `/:id/health`
- [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) — GET `/healthz`

</details>

<details><summary>Physical lines by source file</summary>

Includes comments and blanks. Excludes generated distributions, dependencies, styles and data files.

- [backend/agentLogger.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/agentLogger.js) — 15
- [backend/env-bootstrap.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/env-bootstrap.js) — 6
- [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) — 239
- [backend/meetingStore.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingStore.js) — 61
- [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) — 22
- [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) — 177
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — 251
- [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) — 72
- [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js) — 1022
- [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) — 220
- [frontend/postcss.config.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/postcss.config.js) — 6
- [frontend/src/App.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx) — 608
- [frontend/src/components/AgentFeed.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/AgentFeed.jsx) — 90
- [frontend/src/components/AuditLog.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/AuditLog.jsx) — 288
- [frontend/src/components/HealthMonitor.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/HealthMonitor.jsx) — 333
- [frontend/src/components/MeetingIntelligence.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/MeetingIntelligence.jsx) — 221
- [frontend/src/components/WorkflowPanel.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/WorkflowPanel.jsx) — 451
- [frontend/src/config/endpoints.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js) — 24
- [frontend/src/hooks/useWebSocket.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/hooks/useWebSocket.js) — 34
- [frontend/src/hooks/useWorkflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/hooks/useWorkflow.js) — 13
- [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) — 58
- [frontend/src/main.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/main.jsx) — 10
- [frontend/tailwind.config.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/tailwind.config.js) — 19
- [frontend/vite.config.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/vite.config.js) — 10

</details>

<details><summary>Numeric reference by file</summary>

Distinct short numeric tokens from selected source and documentation, including configuration and example values. Signs, units and compound literals require the linked context. These are not measured outcomes. The command below lists every digit run in tracked text, including lockfiles and notebook metadata, locally.

```sh
git grep -nI -o -E "[0-9]+([.][0-9]+)?" HEAD --
```

- [PROGRESS.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/PROGRESS.md) — 0, 1, 2, 2.1, 2.2, 2.3, 2.4, 2.5, 3, 3.3, 4, 5, 18, 201, 400, 404, 3000, 3001
- [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) — 0, 1, 2, 3, 3.3, 4, 5, 6, 8, 18, 68, 80, 100, 400, 2026, 3000, 3001, 4096
- [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) — 0, 0.3, 1, 2, 3.3, 4, 140, 160, 200, 400, 429, 1000, 5000
- [backend/meetingStore.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingStore.js) — 0
- [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) — 0, 0.92, 400, 404, 502, 503
- [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) — 0, 201, 400, 404
- [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) — 1, 3000, 3001
- [backend/steps.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/steps.md) — 80, 3001
- [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js) — 0, 0.25, 0.7, 0.82, 0.95, 0.99, 1, 3, 60, 1000, 2000
- [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) — 0, 0.2, 0.7, 0.82, 0.88, 0.95, 1, 3.3, 10, 400, 500, 1000, 2000
- [frontend/src/App.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx) — 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 9, 10, 14, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950, 2800, 10000
- [frontend/src/components/AgentFeed.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/AgentFeed.jsx) — 0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 15, 20, 40, 60, 80, 100, 200, 300, 400, 500, 600
- [frontend/src/components/AuditLog.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/AuditLog.jsx) — 0, 1, 1.5, 2, 3, 3.5, 4, 5, 8, 20, 25, 40, 50, 60, 70, 100, 200, 300, 400, 500, 600, 700, 900, 950
- [frontend/src/components/HealthMonitor.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/HealthMonitor.jsx) — 0, 0.35, 0.45, 0.5, 0.55, 0.75, 1, 1.5, 2, 3, 3.5, 4, 16, 25, 30, 33, 34, 36, 40, 50, 60, 66, 68, 80, 90, 100, 129, 185, 191, 200, 239, 251, 300, 400, 500, 600, 800, 900, 950, 1000, 5000
- [frontend/src/components/MeetingIntelligence.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/MeetingIntelligence.jsx) — 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 6, 9, 14, 20, 28, 30, 40, 50, 60, 80, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950
- [frontend/src/components/WorkflowPanel.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/WorkflowPanel.jsx) — 0, 0.12, 0.5, 1, 1.5, 2, 3, 3.5, 4, 5, 6, 8, 10, 11, 14, 15, 20, 25, 30, 40, 50, 59, 60, 80, 90, 100, 130, 200, 246, 300, 400, 500, 600, 700, 800, 900, 950, 3000
- [frontend/src/config/endpoints.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js) — 3001
- [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) — 0
- [frontend/tailwind.config.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/tailwind.config.js) — 0, 0.4, 0.6, 1, 2
- [frontend/vite.config.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/vite.config.js) — 3000

</details>
