# AutoOps AI — Full Stack Developer

## Resume bullets

- Connected a React operations dashboard to 18 Express routes, combining onboarding workflows, meeting tasks and service health in one interface.
- Streamed status for 6 simulated onboarding steps over WebSocket so operators could inspect agent activity and audit history without manual page refreshes.
- Mapped meeting transcripts into 5 structured task attributes and exposed task creation, listing and status updates through Express routes.
- Added operator controls for 3 failure categories and preserved dashboard workflow references across refreshes using browser localStorage.

## Design interview questions

### 1. Why send updates over WebSocket?

A shared listener provides live status while HTTP covers commands. Connection state is tracked, but on closure the hook only switches state. Add reconciliation by workflow ID after reconnect.

[backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) · [frontend/src/hooks/useWebSocket.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/hooks/useWebSocket.js) · [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js)

### 2. What should survive a refresh?

Browser persistence restores dashboard references and accepts legacy storage keys. Server maps reset on restart, so validate restored IDs against the backend before rendering them as active.

[frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) · [backend/workflowEngine.js:55-61](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L55-L61)

### 3. How should duplicate transcripts behave?

The route can return a cached analysis without adding another stored batch. Reuse avoids duplicate entries but needs a refresh policy when models change.

[backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) · [backend/routes/meeting.js:146-163](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js#L146-L163)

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

1. [frontend/src/App.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx) · [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) · [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) · [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js)
2. [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) · [frontend/src/hooks/useWebSocket.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/hooks/useWebSocket.js) · [frontend/src/components/AuditLog.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/AuditLog.jsx)
3. [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) · [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js)
4. [backend/workflowEngine.js:543](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L543) · [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) · [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js)

### Role-specific findings

| Capability | File path | What it proves |
|---|---|---|
| Frontend stack | [frontend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/package.json) · [frontend/src/App.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx) · [frontend/src/components/WorkflowPanel.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/WorkflowPanel.jsx) | frontend/package-lock.json resolves React 18.3.1 and Vite 5.4.21. App state and tabs compose workflow, audit, health, feed and meeting components. URL routing is NOT FOUND. |
| Interaction and performance | [frontend/src/App.jsx:349-445](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx#L349-L445) · [frontend/src/components/AuditLog.jsx:150-162](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/AuditLog.jsx#L150-L162) · [frontend/src/hooks/useWebSocket.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/hooks/useWebSocket.js) | Memoized tabs and filtered log rows, dialog semantics and responsive utilities are present. Lazy chunks, verified keyboard coverage and accessibility scores are NOT FOUND. |
| Contracts | [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) · [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) · [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) | backend/package-lock.json resolves Express 4.22.1 and ws 8.20.0. There are 12 workflow routes, 5 meeting routes and healthz. HTTP commands update in-memory state and socket broadcasts notify clients. GraphQL and general paging are NOT FOUND. |
| Forms and errors | [frontend/src/components/MeetingIntelligence.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/MeetingIntelligence.jsx) · [backend/routes/meeting.js:131-176](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js#L131-L176) · [backend/routes/workflow.js:183-200](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js#L183-L200) | The transcript must be a nonblank string. Missing workflow IDs return 404. Creation returns 201. The UI and route contracts should be tested together. |
| Persistence | [backend/workflowEngine.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js) · [backend/meetingStore.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingStore.js) · [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) | Run IDs and task batch IDs organize server memory. Browser JSON preserves workflow references. Persistent indexes, database migrations and transactional deduplication are NOT FOUND. |
| Authentication and delivery | [backend/server.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js) · [backend/env-bootstrap.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/env-bootstrap.js) · [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) | CORS permits the local Vite origin with credentials. This is not evidence of OAuth, JWT or session authorization. The backend loads environment configuration. General HTTP throttling and a verified live deployment are NOT FOUND. |
| Onboarding model | [backend/mockAgents.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/mockAgents.js) · [backend/workflowEngine.js:320-340](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L320-L340) | Six mock assignments cover HR data, email, IT setup, payroll, compliance and manager tasks. Each run has a UUID, status, step index, execution lock, epoch, recovery session and audit trail. |
| Recovery boundary | [backend/workflowEngine.js:205-294](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L205-L294) · [backend/workflowEngine.js:543-543](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L543-L543) · [backend/workflowEngine.js:707-716](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/workflowEngine.js#L707-L716) | Transient, dependency and hard faults are distinct. The simulated transient path schedules up to 3 retries with 2-second waits. Session and active-state checks reject outdated callbacks. Model failure can use the operator hint. |
| Human controls | [backend/routes/workflow.js:80-182](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js#L80-L182) · [backend/agentLogger.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/agentLogger.js) | Routes accept retry, reordering and escalation requests. Step entries carry timestamp, level and message. Durable audit retention is NOT FOUND. |
| Meeting contract | [backend/meetingGroq.js:1-39](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js#L1-L39) · [backend/routes/meeting.js:131-176](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js#L131-L176) | Task, owner, deadline, priority and dependencies are normalized. Empty transcripts return 400 and missing Groq credentials return 503. A cache hit skips a second analysis-store write. |
| Runtime | [backend/server.js:10-58](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/server.js#L10-L58) · [frontend/src/lib/workflowPersistence.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/lib/workflowPersistence.js) · [backend/meetingStore.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingStore.js) | Express uses port 3001 and permits the localhost frontend on 3000. Browser localStorage and in-process server state have different lifetimes. Shared database, signed-in tenant boundaries, Docker and CI are NOT FOUND. |
| Integration scope | [frontend/src/config/endpoints.js:1-21](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/config/endpoints.js#L1-L21) · [frontend/src/App.jsx:278-299](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx#L278-L299) · [README.md](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/README.md) | The client defines 3 n8n test URLs and handles an optional onboarding plan. README describes a tunnel. External workflow execution and deployment status are NOT FOUND. |

## Measurements and reproduction

### Local service and latency

In an isolated checkout, run `cd backend; npm ci; npm start` in PowerShell. Use a separate terminal for `cd frontend; npm ci; npm run dev`. See `backend/package.json` and `frontend/package.json`. The following uses localhost and creates in-memory demo runs. Restart the isolated test process afterward. Health responses and workflow creation have different costs.

```powershell
npx --yes autocannon -c 5 -d 10 http://localhost:3001/healthz
@'
import json,time,urllib.request as u,math
times=[]
for i in range(30):
    t=time.perf_counter()
    with u.urlopen(u.Request("http://localhost:3001/api/workflow/start",data=b"{}",headers={"Content-Type":"application/json"}),timeout=10) as r:
        assert r.status==201 and json.load(r)["workflowId"]
    times.append(1000*(time.perf_counter()-t))
print("serial RPS",1000*len(times)/sum(times),"p95 ms",sorted(times)[math.ceil(.95*len(times))-1])
'@ | python -
```

Production throughput, p95, error rate and concurrency ceiling are **NOT FOUND**.

### Frontend measurements

Run in the frontend package directory with the local backend and synthetic fixtures ready. Review the installed package scripts first. Run the browser audit in a second terminal with the preview URL printed by Vite. Keep the same screen and fixture between runs.

```powershell
npm ci
npm run build
(Get-ChildItem dist -Recurse -File | Measure-Object Length -Sum).Sum
git grep -nE '^(export (default )?)?(function|const) [A-Z]' -- '*.jsx' '*.tsx'
npm run preview
```
```powershell
$url=Read-Host 'Local preview URL'
npx --yes lighthouse $url --output=json --output-path=./lighthouse.json --chrome-flags="--headless"
(Get-Content ./lighthouse.json -Raw | ConvertFrom-Json).categories.PSObject.Properties | ForEach-Object { $_.Name; $_.Value.score * 100 }
```

Use Vite’s raw and gzip columns for bundle sizes. Inspect declaration matches for JSX returns before counting components. Count distinct HTTP method and mounted path pairs from the route table below. Lighthouse scores, bundle measurements and production API timings are **NOT FOUND**.

Commands are proposed checks from the audited checkout unless stated otherwise. No live provider, deployment or customer benchmark was run for this report. Use synthetic inputs and test accounts.

## Gaps and smallest fixes

| Gap | Evidence boundary | Proposed first change |
|---|---|---|
| Testing | [frontend/src/components/WorkflowPanel.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/components/WorkflowPanel.jsx) · [backend/routes/meeting.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/meeting.js) | Add browser coverage for start, failed step and a cached transcript submission. |
| Typing | [frontend/src/App.jsx](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/src/App.jsx) · [backend/routes/workflow.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/routes/workflow.js) | Define shared TypeScript request and response types plus runtime validators. |
| Cache | [backend/meetingGroq.js](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/meetingGroq.js) | Use a bounded tenant-scoped cache with expiry. |
| CI and design | [backend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/backend/package.json) · [frontend/package.json](https://github.com/charan270469/autoops_ai/blob/a3fcbd3371419cf3034503be27346d43a8c7e4e5/frontend/package.json) | Build both packages in CI and persist runs before horizontal scaling. |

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
