# DailyEz — AI Engineer resume audit

## Resume bullets

- Engineered a multi-agent messaging pipeline using GPT-OSS 20B for extraction and classification, escalating uncertain predictions to GPT-OSS 120B for verification.
- Recovered 9 previously missed Gmail matches by replaying 9 false negatives after removing legacy keyword filtering, achieving zero deferrals during targeted reevaluation.
- Developed a stratified evaluation harness for 120 labeled message–signal pairs, computing precision, recall, F1 and confidence-level error breakdowns.
- Integrated Whisper transcription, GPT-OSS intent routing and local Kokoro 82M speech synthesis to support 7 voice-action branches across a messaging dashboard.

## Top 3 interview talking points

### 1. Why did you use different models for classification and verification?

**Suggested answer**

> I separated message understanding into extraction, classification and verification. GPT-OSS 20B handles the initial stages, while GPT-OSS 120B critiques uncertain decisions. High-confidence classifications skip verification, and exhausted verification budgets preserve the initial result.

**Design tradeoff:** Selective verification avoids an additional inference call for high-confidence cases. Incorrect but confident classifications can bypass correction, so confidence calibration becomes important.

**Evidence:** `server/agents/orchestrator.js:398-423`, `server/config/env.js:30-35`, `DECISIONS.md:698`.

### 2. Tell me about a real classification failure you fixed.

**Suggested answer**

> A legacy keyword prefilter prevented relevant messages from reaching the LLM. I changed the evaluation flow so affected historical decisions could be reconsidered. A targeted replay recovered all nine identified false negatives with zero deferrals.

**Design tradeoff:** Aggressive deterministic filtering conserves inference capacity but can eliminate relevant messages before semantic classification. Restricting prefiltering to blocked sender domains preserves more candidates at the expense of additional inference.

The evaluation also revealed a phone-verification email being misclassified as a job opening. The subsequent prompt revision introduced contrasting examples and primary-purpose reasoning.

**Evidence:** `DECISIONS.md:4-35`, `server/agents/signalMatching.js:78-108`, `server/agents/matchSignal.js:102-120`, commits `ef47ce4` and `debf5f5`.

### 3. How did you design the system to handle inference failures and provider quotas?

**Suggested answer**

> I implemented per-model request budgets, rolling-window rate limiting, deferred evaluations and stage-specific fallbacks. Extraction failures allow classification using the original message, while verification failures preserve the initial decision.

**Design tradeoff:** Graceful degradation helps maintain processing continuity, although decisions made without extraction or verification may have different quality characteristics. I would track those execution paths separately during evaluation.

**Evidence:** `server/agents/groqBudget.js:53-97`, `server/agents/orchestrator.js:382-423`, `server/agents/extractionAgent.js:111-155`, `server/agents/verificationAgent.js:150-162`.

---

## ATS keywords

| Keyword | Repository evidence |
|---|---|
| 1. Large Language Models (LLMs) | `server/agents/matchSignal.js` |
| 2. Multi-Agent Orchestration | `server/agents/orchestrator.js` |
| 3. Prompt Engineering | `server/agents/matchSignal.js:62-127` |
| 4. Structured Outputs / JSON Schema | `server/agents/matchSignal.js:33-61,176-180` |
| 5. LLM Evaluation | `scripts/eval-triage.js` |
| 6. Groq SDK | `package.json:28` |
| 7. Google Gemini | `server/agents/parsePdfAttachment.js` |
| 8. OpenAI GPT-OSS | `server/config/env.js:30-35` |
| 9. Whisper | `server/voiceRoutes.js:14` |
| 10. MongoDB | `server/db.js` |
| 11. Node.js / Express | `server/index.js`, `package.json` |
| 12. Google OAuth2 | `server/authRoutes.js` |

## Audit details

The supporting files are linked from the original audit commit. To run the commands, save the linked scripts in an audit-tools folder beside your DailyEz checkout.

**Repository:** [charan270469/dailyez](https://github.com/charan270469/dailyez)  
**Audited revision:** [`ef47ce4`](https://github.com/charan270469/dailyez/commit/ef47ce4627b934154c7f214a797e08c2742f22f3)  
**Scope:** 145 tracked files and 5 commits on `main`. No repository changes were made.

DailyEz's strongest AI engineering story is **cost-aware, multi-stage LLM orchestration for cross-platform message intelligence**, supported by structured outputs, confidence-based verification, deterministic filtering and an evaluation framework.

Your strongest documented result is recovering **9 previously missed matches out of 9 targeted cases**, with zero deferrals. This was a targeted replay, so it cannot establish overall classification accuracy.

## Bullet sources

**Bullet evidence**

| Bullet | Source |
|---|---|
| 1 | `server/config/env.js:30-35`, `server/agents/orchestrator.js:365-423` |
| 2 | `DECISIONS.md:12-19,27-35`, commits [`debf5f5`](https://github.com/charan270469/dailyez/commit/debf5f5), [`2f4284c`](https://github.com/charan270469/dailyez/commit/2f4284c) |
| 3 | `scripts/eval-triage.js:8-45,89-99,192-229`, `DECISIONS.md:20-28` |
| 4 | `server/voiceRoutes.js:14`, `server/ttsKokoro.js:10`, `server/agents/executeVoiceAction.js:22-75` |

These bullets describe repository-supported work. Use the ownership verbs only for contributions you personally made or directed.

## Evidence table

All paths below are relative to the [audited repository revision](https://github.com/charan270469/dailyez/tree/ef47ce4627b934154c7f214a797e08c2742f22f3).

### 1. LLM stack

| Feature | File path | What it proves |
|---|---|---|
| Groq inference | `package.json:28`, `server/config/env.js:30-35` | Groq SDK integration with configurable model selection by task. |
| GPT-OSS 20B | `server/config/env.js:30-33` | `openai/gpt-oss-20b` defaults for extraction, classification and voice intent routing. |
| GPT-OSS 120B | `server/config/env.js:31-35` | `openai/gpt-oss-120b` defaults for verification, summarization and general answers. |
| Google Gemini | `server/agents/parsePdfAttachment.js:11,113-123` | `gemini-2.0-flash-lite` processes PDF attachments with JSON responses. |
| Speech recognition | `server/voiceRoutes.js:14,107-129` | Groq-backed `whisper-large-v3-turbo` transcription. |
| Speech synthesis | `server/ttsKokoro.js:1-16` | Local ONNX inference using `Kokoro-82M-v1.0-ONNX`. |
| System prompts | `server/agents/generalAnswer.js:48-56` | Explicit assistant role, factual-answer instructions and inbox grounding. |
| Prompt engineering | `server/agents/matchSignal.js:62-127` | Intent identification, sender verification, primary-purpose reasoning and user exclusions. |
| Few-shot prompting | `server/agents/matchSignal.js:116-120` | Contrasting job-opening and phone-verification examples. |
| Structured outputs | `server/agents/matchSignal.js:33-61,176-180` | Strict JSON Schema enforcement for classification responses. |
| JSON mode | `server/agents/extractionAgent.js:129-135`, `verificationAgent.js:137-143`, `routeVoiceIntent.js:93-97` | Machine-readable extraction, verification and routing outputs. |
| Reasoning control | `server/agents/matchSignal.js:161-186` | Controls reasoning effort and completion-token consumption. |
| Context management | `server/config/env.js:36-44` | Configurable character and output-token limits by task. |
| Recent-message context | `server/agents/generalAnswer.js:32-44` | Retrieves 12 recent messages, clips individual content to 160 characters and caps the digest at 2,500 characters. |
| Persistent sender memory | `server/agents/senderMemory.js:1-13,63` | Stores sender-level activity, match and dismissal history. The module describes itself as write-only. |
| Action routing | `server/agents/routeVoiceIntent.js:26-58`, `executeVoiceAction.js:22-75` | LLM-generated actions dispatched through application-defined handlers. |
| Streaming | `server/messagesRoutes.js:13-16` | Server-Sent Events for newly matched messages. |

**Important distinctions**

| Capability | Finding |
|---|---|
| Native LLM function calling | NOT FOUND |
| LLM token streaming | NOT FOUND |
| Multi-turn conversational memory | NOT FOUND |
| Sender history actively influencing LLM decisions | NOT FOUND |
| Fine-tuning or model training | NOT FOUND |

The relevant implementation is in `server/agents/routeVoiceIntent.js`, `executeVoiceAction.js`, `generalAnswer.js`, `senderMemory.js` and `matchSignal.js`.

### 2. RAG and retrieval

| Feature | File path | What it proves |
|---|---|---|
| Retrieval-grounded generation | `server/agents/generalAnswer.js:28-56` | Retrieves stored inbox messages and injects them into the LLM prompt. |
| Document store | `server/db.js:1-46` | MongoDB connection management and message indexes. |
| Lexical retrieval | `server/agents/findEmail.js:21-53` | Escaped, case-insensitive regex matching against sender and subject. |
| Metadata filtering | `server/agents/findEmail.js:33-53` | Restricts retrieval to Gmail and excludes archived messages. |
| Query preprocessing | `server/agents/findEmail.js:27-47` | Filters short search terms and searches up to 4 individual words. |
| Retrieval ranking | `server/agents/findEmail.js:53-65` | Retrieves up to 10 candidates ordered by recency and returns the newest result. |
| Retrieved context | `server/agents/findEmail.js:65` | Limits returned message content to 500 characters. |
| Document grounding | `server/agents/matchSignal.js:62-70` | Treats the original message as authoritative and extracted facts as supplementary context. |
| PDF grounding | `server/agents/orchestrator.js:109-128` | Includes parsed PDF content only for signals that explicitly enable it. |
| Hallucination prevention | `server/agents/generalAnswer.js:48-56` | Instructs the model to answer using available inbox evidence and avoid invented information. |

| Advanced retrieval capability | Finding |
|---|---|
| Semantic chunking | NOT FOUND |
| Chunk overlap | NOT FOUND |
| Embedding model | NOT FOUND |
| Vector database | NOT FOUND |
| Approximate nearest-neighbor search | NOT FOUND |
| Hybrid semantic and lexical retrieval | NOT FOUND |
| Learned reranking | NOT FOUND |
| Generated source citations | NOT FOUND |
| Retrieval evaluation dataset | NOT FOUND |

Evidence reviewed includes `server/agents/findEmail.js`, `generalAnswer.js`, `server/db.js`, `package.json` and `package-lock.json`.

**Resume positioning:** You can defend retrieval-grounded generation, MongoDB retrieval and context augmentation. Claiming a vector RAG pipeline would overstate the implementation.

### 3. Agents and orchestration

The implementation contains a coordinated classification pipeline with distinct responsibilities.

```text
Gmail / WhatsApp ingestion
           │
           ▼
    Signal orchestration
           │
           ├── Exact sender alert ──► Deterministic verdict
           ├── Sender intent ───────► Deterministic verdict
           │
           ▼
    Sender-domain blocklist
           │
           ▼
      Daily budget gate
           │
           ▼
    Fact extraction · GPT-OSS 20B
           │
           ▼
    Classification · GPT-OSS 20B
           │
           ├── High confidence ─────► Final verdict
           │
           ▼
    Verification · GPT-OSS 120B
           │
           ▼
    Persist evaluation and match
```

Source: `server/agents/orchestrator.js:1-24,365-494`, `server/agents/signalMatching.js:134-204`, `server/config/env.js:30-35`.

| Feature | File path | What it proves |
|---|---|---|
| Custom orchestration | `server/agents/orchestrator.js:1-24` | Centralized routing of message–signal pairs through specialized processing paths. |
| Extraction agent | `server/agents/extractionAgent.js:111-155` | Extracts structured message facts before classification. |
| Classification agent | `server/agents/matchSignal.js:62-127,149-231` | Evaluates user intent against message evidence and produces a structured decision. |
| Verification agent | `server/agents/verificationAgent.js:135-162` | Independently critiques initial decisions and validates its response. |
| Conditional execution | `server/agents/orchestrator.js:398-423` | Runs verification only for medium- or low-confidence predictions when budget permits. |
| Verdict correction | `server/agents/orchestrator.js:413-420` | Allows the verifier to overturn the initial classification. |
| State management | `server/agents/signalMatching.js:78-134` | Tracks evaluated signal IDs and pending work, including legacy evaluations. |
| Retry scheduling | `server/agents/orchestrator.js:382-390` | Defers budget-exhausted evaluations for a later processing cycle. |
| Extraction fallback | `server/agents/extractionAgent.js:111-119,150-155` | Returns null on extraction failure, allowing raw-message classification. |
| Verification fallback | `server/agents/verificationAgent.js:150-162` | Preserves initial classification when verification fails. |
| Voice-action execution | `server/agents/executeVoiceAction.js:22-75` | Implements 7 action branches. |
| Human feedback | `scripts/eval-triage.js:280-336`, `DECISIONS.md:12-28` | Supports offline labeling and evaluation of persisted decisions. |

The seven voice action branches are:

- `summarize_emails`
- `create_signal`
- `disconnect_platform`
- `navigate`
- `summarize_whatsapp`
- `find_email`
- `general_query`

Source: `server/agents/executeVoiceAction.js:22-75`.

| Capability | Finding |
|---|---|
| Autonomous planning loop | NOT FOUND |
| ReAct-style iterative tool execution | NOT FOUND |
| MCP implementation | NOT FOUND |
| LangGraph, LangChain or CrewAI orchestration | NOT FOUND |
| Mandatory human approval before sensitive voice actions | NOT FOUND |
| Online reinforcement learning from user feedback | NOT FOUND |

You can credibly describe this as **custom multi-agent orchestration with conditional verification**.

### 4. Reliability and cost control

| Feature | File path | What it proves |
|---|---|---|
| Schema enforcement | `server/agents/matchSignal.js:33-61,176-180` | Strict structured classification contract. |
| Output validation | `server/agents/matchSignal.js:198-231` | Parses responses, validates confidence and intent categories, handles malformed JSON. |
| Confidence scoring | `server/agents/matchSignal.js:211-220` | Uses high, medium and low confidence categories. |
| Action allowlisting | `server/agents/routeVoiceIntent.js:26-56` | Sanitizes actions, platforms, navigation destinations and time ranges. |
| User exclusions | `server/agents/matchSignal.js:69-70` | Explicit instructions for criteria that must prevent matches. |
| Deterministic sender matching | `server/agents/orchestrator.js:230-345,452-490` | Resolves eligible sender alerts without LLM inference. |
| Spam filtering | `server/agents/orchestrator.js:97-106,131-138` | MongoDB-backed sender-domain blocklist before inference. |
| Filter failure handling | `server/agents/orchestrator.js:131-138` | Allows classification to continue if the blocklist lookup fails. |
| Groq rate limiting | `server/config/env.js:46`, `server/agents/orchestrator.js:149-200` | Configurable rolling-window classifier rate limit, defaulting to 4 RPM. |
| Daily request budgets | `server/agents/groqBudget.js:12,53-97` | Configurable per-model daily limits with a default of 1,000 calls. |
| Gemini budget monitoring | `server/config/env.js:57`, `server/agents/geminiBudget.js:69` | Default 1,500-call visibility threshold. The counter does not enforce deferral. |
| Rate-limit handling | `server/agents/signalMatching.js:198-204` | Avoids immediate repeated calls after HTTP 429 responses. |
| Signal caching | `server/agents/signalMatching.js:32-58` | Caches active signals for 60 seconds and supports explicit refreshes. |
| Database resilience | `server/db.js:8-25` | Connection timeouts, bounded connection pool and retry configuration. |
| PDF validation | `server/agents/parsePdfAttachment.js:15,89-103` | Enforces a 20 MiB input limit and validates the PDF signature. |
| Model reuse | `server/ttsKokoro.js:1-16` | Reuses a local TTS model through singleton initialization. |

#### Reliability limitations worth understanding

- **Confidence is categorical.** Statistical calibration is NOT FOUND. `server/agents/matchSignal.js:211-220`
- **Extraction bypasses the shared RPM limiter.** The implementation explicitly documents this limitation. `server/agents/orchestrator.js:390-395`
- **Gemini budget enforcement is informational.** `server/agents/geminiBudget.js:69`
- **Prompt-level grounding exists.** A dedicated prompt-injection detection system is NOT FOUND. `server/agents/generalAnswer.js`, `matchSignal.js`
- **The old keyword prefilter was retired.** Current behavior uses sender-domain blocking and retries affected historical evaluations. `DECISIONS.md:27-35`, `server/agents/signalMatching.js:78-108`

That last point is particularly valuable for interviews because it demonstrates a real quality-versus-cost engineering decision.

### 5. Evaluation and observability

| Feature | File path | What it proves |
|---|---|---|
| Offline evaluation harness | `scripts/eval-triage.js` | Exports stored decisions, accepts labels, computes metrics and generates reports. |
| Stratified sampling | `scripts/eval-triage.js:8-45` | Sampling across signals and sender domains. |
| Classification metrics | `scripts/eval-triage.js:89-99` | Implements precision, recall and F1. |
| Confusion matrix | `scripts/eval-triage.js:222-223` | Reports TP, FP, TN and FN. |
| Confidence analysis | `scripts/eval-triage.js:192-229` | Breaks down evaluation outcomes by confidence. |
| Error attribution | `scripts/eval-triage.js:175-198,249` | Reports false positives, false negatives and prefilter involvement. |
| Scorer tests | `scripts/eval-triage.test.js` | Tests evaluation sampling and scoring logic with fixtures. |
| Pipeline tests | `server/tests/multiAgentPipeline.test.js`, `orchestrator.test.js` | Dedicated tests for orchestration behavior. |
| Agent tests | `server/tests/extractionAgent.test.js`, `verificationAgent.test.js` | Dedicated extraction and verification tests. |
| Budget tests | `server/tests/groqBudget.test.js`, `geminiBudget.test.js` | Dedicated provider-budget tests. |
| Classification token telemetry | `server/agents/matchSignal.js:189-196` | Logs prompt, completion, reasoning and total tokens. |
| Extraction token telemetry | `server/agents/extractionAgent.js:148` | Logs extraction token usage. |
| Verification token telemetry | `server/agents/verificationAgent.js:156` | Logs verification token usage. |
| Pipeline logging | `server/agents/orchestrator.js:415-420,491-494` | Logs execution paths and verifier decisions. |
| Budget observability | `server/systemRoutes.js:9-15` | Provides Groq and Gemini budget endpoints. |

#### Verified evaluation evidence

| Evidence | Verified value | Source |
|---|---:|---|
| Labeled evaluation sample | 120 message–signal pairs | `DECISIONS.md:12-28` |
| Targeted false negatives replayed | 9 | `DECISIONS.md:12-19` |
| Replayed cases converted to true positives | 9 | `DECISIONS.md:12-19` |
| Deferrals during targeted replay | 0 | `DECISIONS.md:12-19` |
| Legacy verdicts outside replay scope | 105 | `DECISIONS.md:12-19` |
| Overall precision | NOT FOUND | `.gitignore:35-36`, `scripts/eval-triage.js` |
| Overall recall | NOT FOUND | Same |
| Overall F1 | NOT FOUND | Same |
| Overall accuracy | NOT FOUND | Same |
| End-to-end latency distribution | NOT FOUND | `server/agents/orchestrator.js` |
| Distributed tracing | NOT FOUND | `package.json`, `server/index.js` |
| Production inference expenditure | NOT FOUND | `server/agents/groqBudget.js` |

**Evidence limitation:** `eval-labels.json` and `eval-results.md` are excluded by `.gitignore:35-36`. The decision log records evaluation results, but the underlying labeled dataset and final report are unavailable for independent reproduction. The labeling entry also attributes labeling work to Copilot.

### 6. Production engineering

| Feature | File path | What it proves |
|---|---|---|
| Backend API | `server/index.js:1-31,111-114` | Node.js and Express HTTP server. |
| Async execution | `server/agents/orchestrator.js:365-423`, `server/voiceRoutes.js:143-176` | Asynchronous database and external-model operations. |
| Google authentication | `server/authRoutes.js:179-202`, `server/auth.js` | Google OAuth2 consent and callback handling. |
| WhatsApp integration | `server/whatsapp/connection.js`, `server/index.js:135-144` | Connection handling and stored-session restoration. |
| Persistent database | `server/db.js:1-46` | MongoDB connection pooling and indexes. |
| Real-time delivery | `server/messagesRoutes.js:13-16` | SSE endpoint for message-match events. |
| Configuration management | `server/config/env.js`, `.env.example` | Environment-based model, API key and database configuration. |
| Frontend | `package.json`, `src/App.tsx`, `vite.config.ts` | React, TypeScript and Vite application. |
| Build and startup | `package.json:6-13` | Build, preview, type-check and server startup commands. |
| CI workflow | `.github/workflows/ci.yml` | GitHub Actions workflow configured for pushes and pull requests. |
| Deployment documentation | `PRE-DEPLOY-CHECKLIST.md`, `README.md:255` | Deployment preparation and acknowledged remaining production work. |
| Architecture documentation | `DECISIONS.md`, `docs/adr/0001-record-architecture-decisions.md` | Recorded architectural decisions and tradeoffs. |

**Significant CI issue:** `.github/workflows/ci.yml` contains a generic Python workflow using pip, Ruff, Black and pytest, while `package.json` defines a Node.js application. A functioning Node.js CI pipeline is NOT FOUND.

| Production capability | Finding |
|---|---|
| Dockerfile | NOT FOUND |
| Docker Compose | NOT FOUND |
| Kubernetes manifests | NOT FOUND |
| Verified cloud deployment | NOT FOUND |
| Automated production deployment | NOT FOUND |
| Application-wide multi-user authentication | NOT FOUND |
| Production traffic measurements | NOT FOUND |
| Availability SLA | NOT FOUND |

Google OAuth proves integration authorization. It does not establish application-wide multi-user authentication.

---

### 7. Metrics

#### Complete numeric inventory

I extracted numeric occurrences into downloadable files, including configuration values, source literals, dependency versions, test fixtures, documentation and numeric portions of identifiers.

- [Download current repository numeric inventory — CSV](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/numbers.csv)
- [Download numeric inventories for all five commit snapshots — ZIP](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/history-numbers.zip)

Each entry includes its file path, line, column and numeric text. The inventory is a lexical extraction, so dates, version fragments and technical constants should not be interpreted as performance metrics.

#### Resume-relevant numerical evidence

| Metric or configuration | Value | Source |
|---|---:|---|
| Classification model | 20B | `server/config/env.js:30` |
| Verification model | 120B | `server/config/env.js:31` |
| Extraction model | 20B | `server/config/env.js:32` |
| Voice routing model | 20B | `server/config/env.js:33` |
| Summarization model | 120B | `server/config/env.js:34` |
| General-answer model | 120B | `server/config/env.js:35` |
| Local TTS model | 82M | `server/ttsKokoro.js:10` |
| Classification output cap | 800 tokens | `server/config/env.js:36` |
| Verification output cap | 800 tokens | `server/config/env.js:37` |
| Extraction output cap | 800 tokens | `server/config/env.js:38` |
| Routing output cap | 800 tokens | `server/config/env.js:39` |
| Summarization output cap | 1,024 tokens | `server/config/env.js:40` |
| General-answer output cap | 1,024 tokens | `server/config/env.js:41` |
| Agent input content cap | 4,000 characters | `server/config/env.js:42-44` |
| Matcher default rate limit | 4 RPM | `server/config/env.js:46` |
| Default Groq daily limit | 1,000 calls/model | `server/agents/groqBudget.js:12` |
| Gemini monitoring threshold | 1,500 calls | `server/config/env.js:57` |
| Signal cache lifetime | 60 seconds | `server/agents/signalMatching.js:35` |
| Recent inbox context | 12 messages | `server/agents/generalAnswer.js:34` |
| Per-message digest limit | 160 characters | `server/agents/generalAnswer.js:40` |
| Total digest limit | 2,500 characters | `server/agents/generalAnswer.js:44` |
| Email retrieval candidates | 10 | `server/agents/findEmail.js:53` |
| Search words | 4 | `server/agents/findEmail.js:44` |
| Retrieved message preview | 500 characters | `server/agents/findEmail.js:65` |
| PDF input limit | 20 MiB | `server/agents/parsePdfAttachment.js:15` |
| TTS input limit | 1,000 characters | `server/voiceRoutes.js:185` |
| Database pool size | 10 | `server/db.js:15-19` |
| Database connection timeout | 10,000 ms | `server/db.js:15-19` |
| Evaluation sample default | 120 | `scripts/eval-triage.js:8` |
| Evaluation sample minimum | 100 | `scripts/eval-triage.js:9` |
| Evaluation sample maximum | 150 | `scripts/eval-triage.js:10` |
| Confidence categories | 3 | `scripts/eval-triage.js:12` |
| Voice-action branches | 7 | `server/agents/executeVoiceAction.js:22-75` |

These are implementation parameters and documented outcomes. They do not independently prove throughput, savings or accuracy.

### Metrics you can measure in under 30 minutes

I prepared a standalone measurement script outside the repository.

**[Download measure.mjs](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/measure.mjs)**

The script measures classification latency, token consumption, estimated inference cost, retrieval hit rate and filter-related call savings. It leaves the repository source unchanged.

I syntax-checked the script. I did not execute live inference or access your production inbox. The following commands assume an existing configured DailyEz checkout, compatible Node.js runtime and installed dependencies.

From the repository root in PowerShell:

```powershell
$bench = "..\audit-tools\measure.mjs"
```

#### 1. Classification latency per request

```powershell
node $bench triage
```

The script runs a synthetic email through the actual classification pipeline with a controlled blocklist response. It reports elapsed milliseconds for both filtered and unfiltered execution.

For repeated observations:

```powershell
1..5 | ForEach-Object {
    node $bench triage
    Start-Sleep -Seconds 60
} | Tee-Object triage-benchmark.txt
```

- Current measured latency: **NOT FOUND**
- Measurement scope: classification pipeline, excluding live database retrieval.
- Source: `server/agents/orchestrator.js:365-423`

These commands make billable Groq requests if configured with a paid account.

#### 2. Tokens per call

```powershell
node $bench triage
```

Inspect the `usage` records for:

- `model`
- `input`
- `output`
- `total`

The application also supplies native telemetry:

```powershell
npm run dev:server 2>&1 |
    Tee-Object server-benchmark.log
```

After processing messages, extract token logs:

```powershell
Select-String -Path server-benchmark.log `
    -Pattern 'prompt_tokens='
```

Current average tokens per call: **NOT FOUND**

Sources: `server/agents/extractionAgent.js:148`, `matchSignal.js:196`, `verificationAgent.js:156`.

#### 3. Cost per 1,000 requests

Create `prices.json` using your provider's actual input and output prices per million tokens. Replace the placeholders with numeric values.

```json
{
  "openai/gpt-oss-20b": {
    "input": "<input price>",
    "output": "<output price>"
  },
  "openai/gpt-oss-120b": {
    "input": "<input price>",
    "output": "<output price>"
  }
}
```

Run:

```powershell
node $bench triage prices.json
```

The script calculates projected cost using the observed usage of the synthetic unfiltered request.

\[
C_{1000} =
1000 \times
\sum_{\text{calls}}
\frac{T_{in}P_{in}+T_{out}P_{out}}{1,000,000}
\]

- Provider prices in repository: **NOT FOUND**
- Actual cost per 1,000 requests: **NOT FOUND**

For a resume claim, average multiple representative requests and state the workload and pricing basis.

Sources: `server/config/env.js:30-35`, `server/agents/matchSignal.js:189-196`.

#### 4. Retrieval hit rate

Create a local `cases.json` using known messages already present in MongoDB.

```json
[
  {
    "query": "<sender search term>",
    "from": "<exact stored sender>",
    "subject": "<exact expected subject>"
  }
]
```

Run:

```powershell
node $bench hits cases.json
```

The script invokes the repository's `findEmail()` implementation and compares the returned sender and subject with the expected result.

\[
Hit@1 =
\frac{\text{Correct top results}}
{\text{Total labeled queries}}
\]

Current retrieval Hit@1: **NOT FOUND**

Source: `server/agents/findEmail.js:21-73`.

#### 5. API calls saved by deterministic filters

```powershell
node $bench triage
```

Inspect `callsSaved`. The benchmark uses the same synthetic message with blocklist matching enabled and disabled and counts observed provider requests.

\[
\text{Calls saved} =
\text{Unfiltered calls}-\text{Filtered calls}
\]

For observed production filter frequency:

```powershell
$events = Select-String server-benchmark.log `
    -Pattern '\[pipeline\] path='

$blocked = $events | Where-Object {
    $_.Line -match 'sender-domain blocklist'
}

if ($events.Count -gt 0) {
    [PSCustomObject]@{
        Evaluations = $events.Count
        Blocked = $blocked.Count
        BlockRatePercent =
            100 * $blocked.Count / $events.Count
    }
}
```

- Actual production API calls saved: **NOT FOUND**
- Actual production cost reduction: **NOT FOUND**

The synthetic comparison demonstrates per-case savings. Production-wide savings require a representative baseline.

Source: `server/agents/orchestrator.js:365-423,491-494`.

#### 6. Precision, recall and F1

This is the highest-value measurement because your evaluation harness already exists.

```powershell
node scripts/eval-triage.test.js
```

Export stored evaluations:

```powershell
node scripts/eval-triage.js export `
    --limit 120 `
    --out eval-labels.json
```

Review each case and populate `ground_truth_label` with `TP`, `FP`, `TN` or `FN`.

```powershell
node scripts/eval-triage.js score `
    --input eval-labels.json `
    --out eval-results.md

Get-Content eval-results.md
```

Scoring existing labels should be quick. Independently labeling a fresh sample may exceed 30 minutes.

Source: `scripts/eval-triage.js:322-371`.

---

### 8. Gaps versus AI Engineer roles

These are engineering recommendations based on the audited implementation. They are not findings from a survey of current job postings.

| Priority | Area | Existing evidence | Smallest useful addition |
|---|---|---|---|
| P0 | Reproducible evaluations | `scripts/eval-triage.js`, `.gitignore:35-36` | Commit anonymized evaluation fixtures and a baseline metrics report. |
| P0 | CI | `.github/workflows/ci.yml`, `package.json` | Replace Python commands with Node setup, `npm ci`, type-checking, build and automated tests. |
| P0 | Tracing | `server/agents/orchestrator.js` | Add correlation IDs and stage-level OpenTelemetry spans. |
| P0 | Cost optimization | `server/agents/groqBudget.js` | Persist per-model token usage and calculate cost per evaluated pair. |
| P0 | Rate-limit consistency | `server/agents/orchestrator.js:390-395` | Route extraction through the shared limiter or a dedicated model-aware limiter. |
| P1 | Guardrails | `server/agents/matchSignal.js`, `routeVoiceIntent.js` | Add adversarial prompt fixtures, untrusted-content handling and schema validation across every agent. |
| P1 | Human approval | `server/agents/executeVoiceAction.js:39-53` | Require explicit confirmation before executing account disconnection. |
| P1 | MCP | `server/agents/findEmail.js`, `summarizeEmails.js` | Expose existing read-only retrieval and summary functions through an MCP server. |
| P1 | RAG | `server/agents/findEmail.js`, `generalAnswer.js` | Add embeddings and semantic retrieval alongside existing metadata filters, then evaluate Hit@K. |
| P1 | Grounding | `server/agents/generalAnswer.js` | Include message identifiers in retrieved context and validate returned citations. |
| P1 | Confidence calibration | `server/agents/matchSignal.js` | Calculate observed correctness by confidence bucket using labeled evaluations. |
| P1 | Containerization | `package.json`, `PRE-DEPLOY-CHECKLIST.md` | Add a Dockerfile, health check and repeatable local deployment instructions. |
| P2 | Memory | `server/agents/senderMemory.js` | Retrieve sender statistics during inference and evaluate their effect against a baseline. |
| P2 | Streaming | `server/messagesRoutes.js`, `generalAnswer.js` | Stream generated answer tokens and measure time to first token. |

**My recommendation:** Prioritize reproducible evaluations, tracing and cost measurement before adding another framework. The existing architecture already demonstrates substantial LLM application engineering.

---

## Final assessment

**Recommended resume project title**

**DailyEz — Multi-Agent AI Messaging and Intelligent Triage Platform**

**Technology line**

`GPT-OSS · Groq · Gemini · Whisper · Kokoro ONNX · Node.js · Express · MongoDB · React · TypeScript`

Your most distinctive evidence is the combination of conditional model orchestration, evaluation-driven debugging and resource-aware inference.

The most valuable missing resume numbers are **independently validated F1, median and p95 latency, inference cost per 1,000 evaluations and measured API-call savings**. Until measured, all four remain **NOT FOUND**.
