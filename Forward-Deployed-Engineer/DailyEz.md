# DailyEz — Forward Deployed Engineer

## Resume bullets

- Unified Gmail and WhatsApp triage in one dashboard by mapping 2 message streams into searchable conversations, natural-language watchlists and live alerts.
- Recovered 9 missed Gmail matches with 0 deferrals by replaying 9 message–signal pairs after retiring a keyword filter that suppressed relevant mail.
- Made triage errors reviewable across 120 labeled pairs by recording verdicts, confidence and filter decisions and reporting false positives and missed alerts separately.
- Enabled 7 voice action paths for inbox users by connecting Whisper transcription to validated intent routing, including email search, summaries and watchlist creation.

## Customer-scenario interview stories

These are scenarios grounded in product behavior and engineering decisions. Customer meetings, contracts and production rollouts are NOT FOUND.

### How would you recover missed opportunities without flooding the inbox?

**Problem.** A keyword gate had rejected relevant Gmail messages. **Ambiguity.** Were the misses caused by model reasoning or by a rule that prevented inference? **Decision.** Inspect persisted paths, mark legacy keyword verdicts for reconsideration and replay affected pairs while preserving domain blocks. **Outcome.** All 9 targeted misses became high-confidence true positives with 0 deferrals. The log says 105 legacy verdicts remained outside the replay. This cannot establish overall recall. See `DECISIONS.md:12-35`, `server/agents/signalMatching.js:78-113`, `server/gmail/fetchMessages.js:738-796`.

### How would you clarify what a job seeker means by a job alert?

**Problem.** A phone-verification message mentioned jobs and recruiters. **Ambiguity.** Blocking its sender could also hide genuine openings. **Decision.** Define relevance by the message’s primary purpose and requested action, then show contrasting examples. **Outcome.** The recorded targeted check returned a low-confidence non-match after verification. The saved verdict was unchanged. Broader false-positive reduction is NOT FOUND. See `DECISIONS.md:4-11`, `server/agents/matchSignal.js:102-127`.

### How would you make a local demo survive a restart without overriding user intent?

**Problem.** Repeated WhatsApp pairing interrupts the workflow. **Ambiguity.** A backend restart, logout and explicit disconnect represent different intentions. **Decision.** Restore a saved session on startup, retain the login choice and keep explicit disconnect separate. **Outcome.** The startup path attempts restoration without issuing a new pairing code. A logged-out session still needs pairing. Reconnection success rate is NOT FOUND. See `DECISIONS.md:136-141`, `server/index.js:135-144`, `src/components/SettingsTab.tsx:84-119,450`.

## ATS keywords

| Keyword | Implementation |
|---|---|
| React | `src/App.tsx` |
| TypeScript | `tsconfig.json`, `src/types.ts` |
| Node.js | `package.json` |
| Express | `server/index.js` |
| MongoDB | `server/db.js` |
| OAuth2 | `server/auth.js` |
| Gmail API | `server/gmail/fetchMessages.js` |
| WhatsApp | `server/whatsapp/connection.js` |
| Server-Sent Events | `server/messagesRoutes.js:13-21` |
| JSON Schema | `server/agents/matchSignal.js:33-61,176-180` |
| Whisper | `server/voiceRoutes.js:14,107-129` |
| Gemini | `server/agents/parsePdfAttachment.js:11,113-123` |

## Evidence and delivery assessment

[DailyEz at ef47ce4](https://github.com/charan270469/dailyez/tree/ef47ce4627b934154c7f214a797e08c2742f22f3) is a local personal inbox application. Paths refer to this revision. The bullets describe project outcomes. Claim personal ownership only for work you performed or directed.

### Bullet verification

| Bullet | Evidence |
|---|---|
| Unified triage | `README.md:1-24`, `src/components/InboxFeed.tsx`, `src/components/MatchedTab.tsx:159-188` |
| Recovered matches | `DECISIONS.md:12-19`, commits `2f4284c` and `debf5f5` |
| Reviewable errors | `DECISIONS.md:20-28`, `scripts/eval-triage.js:175-249`, `server/agents/signalMatching.js:164-181` |
| Voice actions | `server/voiceRoutes.js:107-174`, `server/agents/routeVoiceIntent.js:26-56`, `server/agents/executeVoiceAction.js:22-75` |

### 1. User and workflow

| Capability | File path | What it proves |
|---|---|---|
| Intended user | `README.md:1-24,235-260`, `server/agents/groqBudget.js:1-9` | An individual monitoring a personal Gmail and WhatsApp inbox. Google access is described as testing-mode access for approved users. Named paying customer, organization, adoption and user interviews are NOT FOUND. |
| Workflow | `README.md:99-112`, `src/features/dashboard/DashboardLayout.tsx:12-53` | A user defines a signal, reviews matches and can inspect the full inbox or archive. This could replace switching apps and repeatedly checking senders. A measured before-and-after workflow is NOT FOUND. |
| Concrete use case | `DECISIONS.md:4-28` | Job-opening and hackathon monitoring examples distinguish relevant events from generic promotions and account messages. They establish example tasks, not a customer demographic. |

### 2. Integrations and messy data

| Capability | File path | What it proves |
|---|---|---|
| Google authorization | `server/authRoutes.js:179-240`, `server/auth.js:83-130` | Offline consent, Gmail read-only and profile scopes, callback code exchange, refresh-token persistence and Google People profile lookup. |
| Gmail connector | `server/index.js:63-87`, `server/gmail/fetchMessages.js:32-36,74-172,264-292` | Scheduled fetches with overlap protection, Base64URL decoding, recursive MIME traversal, plain-text preference, HTML cleanup and whitespace normalization. |
| WhatsApp connector | `server/whatsapp/connection.js:990-1080,1424-1662,2091-2118,2574-2654` | Baileys session state, message events, identity mapping, upserts and grouping by chat. Filters system events and synthetic previews. Incoming HTTP webhooks are NOT FOUND in `server/*Routes.js`. |
| Shared data contract | `server/gmail/fetchMessages.js:462-489`, `server/whatsapp/connection.js:1424-1662`, `server/agents/signalMatching.js:164-190` | Maps source identifiers, sender, content and timestamps into messages with signal references, explanations and outcomes. |
| Attachment context | `server/agents/parsePdfAttachment.js:11-15,89-123`, `server/agents/orchestrator.js:109-128` | Checks PDF type and size before Gemini processing. Only opted-in signals receive parsed attachment text. |
| Live delivery | `server/matchedEvents.js`, `src/components/MatchedTab.tsx:159-188` | SSE pushes matches, the browser deduplicates IDs and visible-tab polling reconciles missed events. |

### 3. Delivery speed and ambiguity

| Capability | File path | What it proves |
|---|---|---|
| Delivery chronology | `DECISIONS.md:4-35`, git history from `21ae2b5` to `ef47ce4` | Five main-branch commits dated November 22, 2026 span 13:08:40 to 17:14:53 UTC+05:30. The earliest revision already contains the application. Build duration, time to MVP and customer onboarding duration are NOT FOUND. |
| Scope control | `DECISIONS.md:9,140,193,257` | Narrow prompt replay, startup-specific restoration, one canonical API client and SSE for one-way delivery. Full WebSocket infrastructure was rejected as unnecessary for this workflow. |
| MVP and extension path | `README.md:1-24,235-260`, `ROADMAP.md` | Demonstrable core is local monitoring and review. Voice, PDF and summaries extend it. Multi-user access, hosting and vector search appear as planning topics. The roadmap also records Discord removal. Original MVP chronology is NOT FOUND. |

### 4. Deployment and onboarding

| Capability | File path | What it proves |
|---|---|---|
| Runtime | `SETUP.md`, `package.json:6-13`, `vite.config.ts`, `server/config/env.js:21` | Setup documents Node 18+, npm, MongoDB and Google Cloud. Vite on port 3000 proxies to Express on 3001. Exact compatibility across Node versions is NOT FOUND. |
| Secrets | `.env.example`, `.gitignore`, `server/config/env.js:73-81`, `server/index.js:16` | Startup requires MongoDB URI, Google client ID and secret, and Groq key. Environment files and WhatsApp auth state are excluded from Git. Gemini is needed for PDF processing. |
| Deployment boundary | `README.md:235-260`, `PRE-DEPLOY-CHECKLIST.md`, `ROADMAP.md` | The WhatsApp socket depends on the local server. Vercel and Railway appear in planning. Docker, confirmed hosting, a public service URL, VPC deployment and customer installation records are NOT FOUND. |

**Local setup for a technical operator.** Install dependencies with `npm install`, copy `.env.example` to a new `.env`, configure required credentials, and register `http://localhost:3001/auth/google/callback` in Google Cloud. Run `npm run dev:server` and `npm run dev` in separate terminals. Open `http://localhost:3000`. See `SETUP.md`, `README.md`, `vite.config.ts` and `server/config/env.js`. No live account connection was performed during this audit.

**Operator handoff for a non-engineer.** After technical setup, open Settings, connect the approved Gmail test account and follow the WhatsApp linked-device pairing instructions. Create a watchlist for current job openings. Compare Matched with All Inbox, inspect explanations and adjust exclusions. Use approved test accounts and synthetic content for a demo. The existing guide assumes someone can provision credentials and MongoDB. See `src/components/SettingsTab.tsx`, `WatchlistPanel.tsx`, `MatchedTab.tsx` and `InboxFeed.tsx` under `src/components/`.

### 5. Trust and compliance

| Capability | File path | What it proves |
|---|---|---|
| Decision review | `server/agents/signalMatching.js:164-181`, `scripts/eval-triage.js:254-280` | Saves verdict, confidence, rationale, optional verification rationale, route, block reason and timestamp. Immutable audit trail and full model lineage are NOT FOUND. |
| Human control | `server/signalsRoutes.js:169-240`, `server/messagesRoutes.js:147-217`, `scripts/eval-triage.js:320-336` | Users can change/delete rules, archive/restore and request rechecks. Offline labeling exists. Per-decision approval and automatic learning from corrections are NOT FOUND. |
| Access boundary | `server/authRoutes.js:189-240`, `server/accountGuard.js:1-8`, `server/index.js:20-31` | Google read-only Gmail scope, default user identity, account-switch guard and browser-origin allowlist. Enterprise SSO, tenant-scoped authorization and compliance certification are NOT FOUND. |
| Data handling | `server/auth.js`, `server/whatsapp/connection.js:2091-2118`, `server/agents/extractionAgent.js:121-158`, `server/agents/parsePdfAttachment.js:89-123` | Refresh tokens are stored in MongoDB and WhatsApp credentials use local files. Hosted providers receive selected content. The extractor logs structured facts. Application-level encryption at rest and redaction guarantees are NOT FOUND. |
| Retention | `server/index.js:89-100`, `server/auth.js:35-49` | An archive cleanup job removes qualifying archived messages. Disconnect and data purge have distinct paths. A comprehensive retention policy is NOT FOUND. |

### 6. Demo readiness

| Capability | File path | What it proves |
|---|---|---|
| Walkthrough | `README.md:99-112,225-260`, `SETUP.md`, `src/features/dashboard/DashboardLayout.tsx:33-49` | README explains flow and limitations. Its tab list mentions Analytics, while the audited dashboard selects Matched, All Inbox, Archive, Settings or Help. Demonstrate the implemented tabs. |
| Sample material | `scripts/eval-triage.test.js`, `server/tests/multiAgentPipeline.test.js`, `server/tests/whatsappIngestion.test.js`, `.gitignore:35-36` | Synthetic fixtures exist for tests. A verified end-to-end demo seed, published walkthrough video and public live demo are NOT FOUND. The labeled evaluation and results files are ignored. |
| Demo risks | `src/components/InboxFeed.tsx:231`, `src/components/QuickAlertButton.tsx:36-37`, `package.json:6-13` | Earlier isolated build succeeded, but type checking reported 5 errors involving disconnect refresh and alert fields. Test those paths before presenting. |

**Suggested demo.** Use a genuine opening and a verification request as synthetic examples from the same sender. Demonstrate the watchlist, both messages in All Inbox, the classifier explanation and a rule adjustment. Keep an offline fixture available when a provider is unavailable. Expected behavior follows `server/agents/matchSignal.js:102-127`. This walkthrough has not been run against a customer environment.

### 7. AI framed as user outcomes

| Capability | File path | What it proves |
|---|---|---|
| Attention management | `server/agents/orchestrator.js:365-423,452-490` | Deterministic rules resolve eligible sender alerts. GPT-OSS extracts and classifies other messages, and uncertain results can receive verification. Overall noise reduction and time saved are NOT FOUND. |
| Less manual reading | `server/agents/summarizeEmails.js`, `server/agents/summarizeWhatsApp.js`, `server/agents/generalAnswer.js:28-56` | Summaries and inbox-grounded answers provide a shorter review path. Minutes saved and user satisfaction are NOT FOUND. |
| Error recovery | `DECISIONS.md:4-28` | Documents a targeted recovery of missed mail and a separate phone-verification check. Population precision, recall and prevented false-positive count are NOT FOUND. |

### 8. Numbers and measurement plan

| Verified number | Interpretation | Evidence |
|---|---|---|
| 2 platforms, 2-minute cron, 50 requested results | Connector scope and scheduler settings | `server/index.js:63-87` |
| 30 days Gmail, 3 days WhatsApp | Default history windows | `server/gmail/fetchMessages.js:32-36`, `server/config/env.js:61-65` |
| 4 seconds | Visible-tab fallback polling interval, not a delivery SLA | `src/components/MatchedTab.tsx:175-188` |
| 20 MiB | PDF input cap | `server/agents/parsePdfAttachment.js:15` |
| 7 | Voice action branches | `server/agents/executeVoiceAction.js:22-75` |
| 120 pairs, 9 recovered, 0 deferrals, 105 legacy verdicts outside replay | Historical sample and targeted replay, with labeling attributed to Copilot. No independent holdout result. | `DECISIONS.md:12-28` |
| 4 RPM and 1,000 calls per model daily | Default matcher pacing and Groq daily budget. Extraction is outside shared pacing. | `server/config/env.js:46`, `server/agents/groqBudget.js:12`, `server/agents/orchestrator.js:390-395` |

[Complete numerical inventory](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/numbers.csv) · [Historical inventories](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/history-numbers.zip). Values such as identifiers and technical defaults are not performance results.

| Metric | Current value | How to measure |
|---|---|---|
| Processing time per item | NOT FOUND | From a configured DailyEz checkout, run `node ../audit-tools/measure.mjs triage` with the linked script saved in a sibling folder named audit-tools. This sends synthetic content to Groq and may cost money. Record filtered and unfiltered milliseconds separately. For end-to-end delivery, time from test ingestion to visible match, including queue delay. See `server/agents/orchestrator.js:365-423` and `src/components/MatchedTab.tsx:159-188`. |
| Manual steps removed | NOT FOUND | Give the same user equivalent tasks with the two native inboxes and DailyEz. Count clicks, searches and context switches separately. Alternate workflow order. Compare successful runs using baseline actions minus DailyEz actions. See `README.md:99-112`. |
| False positives blocked | NOT FOUND | Blind-label the same synthetic cases independently of predictions. Replay both revisions, join by message and signal IDs, count irrelevant cases changing from positive to negative, and separately count new false positives and missed positives. Use `node scripts/eval-triage.js score --input eval-labels.json --out eval-results.md` per labeled run. See `scripts/eval-triage.js:254-371`. |
| Setup time | NOT FOUND | Start a stopwatch on a clean test device. Mark dependency installation, OAuth provisioning, pairing and first visible test match. Report active operator time and external approval wait separately. See `SETUP.md` and `server/config/env.js:73-81`. |
| User time saved | NOT FOUND | Time the same triage workload with and without DailyEz, include corrections, and compare median paired differences only after checking completion quality. See `src/components/MatchedTab.tsx` and `src/components/InboxFeed.tsx`. |

### 9. FDE gaps and smallest additions

These are proposals, not shipped features.

| Gap | Existing evidence | Smallest useful addition |
|---|---|---|
| Customer communication | `DECISIONS.md`, `SETUP.md` | Add a discovery brief, one-page workflow map, owner, success criteria and a pilot acceptance checklist. |
| SSO and tenant isolation | `server/authRoutes.js:179-240` | Add application OIDC sessions and scope reads and writes to the authenticated account. Test isolation between accounts. |
| On-premises or VPC delivery | `ROADMAP.md`, `PRE-DEPLOY-CHECKLIST.md` | Package a single-host deployment with persistent storage, health checks, backup instructions and a provider egress diagram. Document which inference still leaves the environment. |
| Monitoring | `server/systemRoutes.js`, `server/index.js:63-100` | Show last successful sync, oldest pending item, provider failures and ingestion-to-display latency. Assign an alert owner. |
| Repeatable demo | `server/tests/whatsappIngestion.test.js`, `scripts/eval-triage.test.js` | Add a synthetic seed, reset command and scripted acceptance walkthrough that needs no personal inbox. |
| Privacy review | `server/agents/extractionAgent.js:158`, `server/auth.js` | Redact logs, map external data flows and document deletion, retention and credential ownership before a client trial. |

**Resume positioning.** Lead with integration delivery, workflow design and documented error recovery. Customer adoption, paid deployments, time-to-value and production SLAs are NOT FOUND.
