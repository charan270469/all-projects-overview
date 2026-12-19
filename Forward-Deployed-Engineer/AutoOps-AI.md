# AutoOps AI — Forward Deployed Engineer

## Resume bullets

- Made 6 simulated onboarding handoffs visible by publishing workflow state and timestamped agent logs to a shared operations dashboard.
- Gave operators 3 recovery choices for failed onboarding steps by combining model recommendations with manual retry, reordering and escalation controls.
- Turned meeting notes into 5 reviewable task fields by normalizing Groq output and surfacing missing owners and deadlines explicitly.
- Kept repeat transcript reviews from duplicating stored analysis by caching successful responses and limiting rate-limit attempts to 4.

## Customer-scenario interview stories

### 1. What if IT provisioning stops mid-onboarding?

**Problem.** The next owner cannot tell if the failure is permanent. **Ambiguity.** Repeating a hard fault wastes time. **Decision.** Simulate transient, dependency and hard faults separately. **Outcome.** The dashboard can expose retries and escalations. Actual IT provisioning is outside the prototype.

[backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js) · [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js)

### 2. What if meeting owners are missing?

**Problem.** A transcript leaves responsibility unclear. **Ambiguity.** A guessed owner can misroute work. **Decision.** Fill missing fields with Unassigned and TBD. **Outcome.** Operators can review gaps before following up. Accuracy remains unmeasured.

[backend/meetingGroq.js:29-39](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L29-L39) · [frontend/src/components/MeetingIntelligence.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/MeetingIntelligence.jsx)

### 3. What if a customer cannot authorize the automation connector?

**Problem.** The demo depends on an external plan. **Ambiguity.** The partner webhook might be offline. **Decision.** Treat the onboarding response as optional. **Outcome.** Local workflow creation remains a separate path, while the external orchestration needs its own acceptance test.

[frontend/src/App.jsx:278-299](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx#L278-L299) · [frontend/src/config/endpoints.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js) · [backend/routes/workflow.js:183-200](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js#L183-L200)

## ATS keywords

| Keyword | Source |
|---|---|
| React | [frontend/src/App.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx) |
| Express | [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) |
| WebSocket | [frontend/src/hooks/useWebSocket.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/hooks/useWebSocket.js) |
| Groq | [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) |
| JSON | [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) |
| n8n | [frontend/src/config/endpoints.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js) |
| localStorage | [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) |
| Vite | [frontend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/package.json) |
| Tailwind CSS | [frontend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/package.json) |
| CORS | [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) |
| Map | [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js) |
| async/await | [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js) |

## Evidence and scope

[autoops_ai at a3fcbd3](https://github.com/charan270469/autoops_ai/tree/a3fcbd3371419cf3034503be27346d43a8c7e4e5) · 35 tracked files · 2 commits reachable from the audited revision. The commit dates span 2026-06-03 to 2026-06-03. Total development time is **NOT FOUND**.

Onboarding is a simulation. `README.md:275-282` claims onboarding fell from 8 to 2 days, manual coordination from 68% to near zero and auditability from 0% to 100%. Measurement methodology and supporting observations were NOT FOUND. Exclude these claims from resume results. The step assignments in `backend/mockAgents.js` do not establish real payroll or account provisioning. `frontend/src/config/endpoints.js` points to n8n test webhooks. Customer adoption, deployment uptime, time saved and autonomous recovery rate are **NOT FOUND**.

### Bullet sources

1. [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) · [backend/agentLogger.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/agentLogger.js) · [frontend/src/App.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx)
2. [backend/workflowGroqAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowGroqAgents.js) · [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) · [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js)
3. [backend/meetingGroq.js:1-39](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L1-L39) · [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) · [frontend/src/components/MeetingIntelligence.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/MeetingIntelligence.jsx)
4. [backend/routes/meeting.js:146-163](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js#L146-L163) · [backend/meetingGroq.js:142-214](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L142-L214)

### Role-specific findings

| Capability | File path | What it proves |
|---|---|---|
| User and replacement | [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) · [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [frontend/src/components/MeetingIntelligence.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/MeetingIntelligence.jsx) | The intended operator coordinates employee onboarding and meeting follow-up. The demo could replace manual status checks and task transcription. Customer research evidence is NOT FOUND. |
| MVP and extension | [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [frontend/src/config/endpoints.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js) · [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js) | A useful pilot is run creation, failure injection and audit review. The extension is a real provisioning adapter with approval. Shipped enterprise actions and an original delivery schedule are NOT FOUND. |
| Onboarding | [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) · [backend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/package.json) · [frontend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/package.json) · [backend/env-bootstrap.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/env-bootstrap.js) | Install dependencies separately in backend and frontend. Start backend with npm start and frontend with npm run dev. Supply GROQ_API_KEY server-side for meeting analysis. README describes n8n and a tunnel. No deployment was verified. |
| Facilitated demo | [frontend/src/components/WorkflowPanel.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/WorkflowPanel.jsx) · [frontend/src/components/HealthMonitor.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/HealthMonitor.jsx) · [frontend/src/components/AuditLog.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/AuditLog.jsx) · [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) | Create a workflow, advance a step, inject a transient failure, then review the audit and escalation queue. Repeat with all retries failing. The UI is demo material. A standalone nontechnical installation guide is NOT FOUND. |
| Trust and acceptance | [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) · [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) · [backend/meetingStore.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingStore.js) | Run only synthetic transcripts. Cache and localStorage retention, shared broadcasts and no demonstrated per-user isolation limit use with real employee data. Count an FP when an unnecessary escalation is raised against a labeled fault scenario. |
| Onboarding model | [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [backend/workflowEngine.js:320-340](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L320-L340) | Six mock assignments cover HR data, email, IT setup, payroll, compliance and manager tasks. Each run has a UUID, status, step index, execution lock, epoch, recovery session and audit trail. |
| Recovery boundary | [backend/workflowEngine.js:205-294](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L205-L294) · [backend/workflowEngine.js:543-543](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L543-L543) · [backend/workflowEngine.js:707-716](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L707-L716) | Transient, dependency and hard faults are distinct. The simulated transient path schedules up to 3 retries with 2-second waits. Session and active-state checks reject outdated callbacks. Model failure can use the operator hint. |
| Human controls | [backend/routes/workflow.js:80-182](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js#L80-L182) · [backend/agentLogger.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/agentLogger.js) | Routes accept retry, reordering and escalation requests. Step entries carry timestamp, level and message. Durable audit retention is NOT FOUND. |
| Meeting contract | [backend/meetingGroq.js:1-39](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L1-L39) · [backend/routes/meeting.js:131-176](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js#L131-L176) | Task, owner, deadline, priority and dependencies are normalized. Empty transcripts return 400 and missing Groq credentials return 503. A cache hit skips a second analysis-store write. |
| Runtime | [backend/server.js:10-58](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js#L10-L58) · [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) · [backend/meetingStore.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingStore.js) | Express uses port 3001 and permits the localhost frontend on 3000. Browser localStorage and in-process server state have different lifetimes. Shared database, signed-in tenant boundaries, Docker and CI are NOT FOUND. |
| Integration scope | [frontend/src/config/endpoints.js:1-21](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js#L1-L21) · [frontend/src/App.jsx:278-299](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx#L278-L299) · [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) | The client defines 3 n8n test URLs and handles an optional onboarding plan. README describes a tunnel. External workflow execution and deployment status are NOT FOUND. |

## Measurements and reproduction

### Pilot measurement protocol

Use approved synthetic fixtures and an observer. Run equivalent tasks in the existing workflow and prototype, alternating order. Keep failed and corrected attempts in the record. Record a row per task in a local CSV with the header below. Use 1 or 0 for false positives, meaning an incorrect positive decision under a pre-agreed human rubric. Mark omissions separately. Measure setup from a clean checkout to the first accepted case, splitting external approval waits from active work.

```text
case_id,before_steps,after_steps,before_seconds,after_seconds,fp_before,fp_after
```
```python
import csv, statistics as st
with open("pilot.csv", newline="", encoding="utf-8-sig") as f:
    rows=list(csv.DictReader(f))
assert rows and len({r["case_id"] for r in rows})==len(rows)
print("median seconds per item", st.median(float(r["after_seconds"]) for r in rows))
for unit in ("steps","seconds"):
    print("median reduction",unit,st.median(float(r["before_"+unit])-float(r["after_"+unit]) for r in rows))
for a,b in [("1","0"),("0","1")]:
    print("FP transition",a,b,sum((r["fp_before"],r["fp_after"])==(a,b) for r in rows))
```

For setup, run `$timer=[Diagnostics.Stopwatch]::StartNew()` in PowerShell before provisioning and `$timer.Stop(); $timer.Elapsed.TotalMinutes` at first acceptance. Processing time per item, steps removed, time saved, false positives prevented and setup time are **NOT FOUND**. The scenarios above are interview exercises drawn from repository behavior. Customer interviews, contracts and field outcomes are **NOT FOUND**.

Commands are proposed checks from the audited checkout unless stated otherwise. No live provider, deployment or customer benchmark was run for this report. Use synthetic inputs and test accounts.

## Gaps and smallest fixes

| Gap | Evidence boundary | Proposed first change |
|---|---|---|
| Customer handoff | [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) | Write a one-page pilot brief with workflow owner, failure modes, acceptance tests and a rollback contact. |
| Enterprise sign-in | [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) | Introduce identity-provider login with separate roles, then test access isolation using two synthetic accounts. |
| Private deployment | [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) | Document a single-host container profile, required outbound connections and a data-flow diagram before a VPC trial. |
| Monitoring | [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) | Track time to first successful task, dependency failures and unresolved cases with a named escalation owner. |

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
