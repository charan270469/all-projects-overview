# DailyEz — Software Engineer resume audit

## Resume bullets

- Engineered a unified Gmail and WhatsApp platform with 45 REST-style API endpoints, coordinating asynchronous ingestion, message persistence, monitoring rules and real-time notifications.
- Implemented hash-map conversation aggregation and set-based evaluation deduplication, grouping n messages into g conversations in O(n + g log g) time.
- Designed cursor-based MongoDB pagination using 2 indexes and configurable 1–100-document pages, supporting incremental retrieval while preserving conversation grouping across inbox views.
- Built event-driven message delivery using Server-Sent Events, client-side deduplication and 4-second visibility-aware fallback polling to reconcile missed updates.

## Top 3 system design interview talking points

### 1. Designing a scalable unified messaging platform

**Likely interview question:** How did you combine events from different messaging platforms while preventing duplicates and maintaining a consistent inbox?

**Suggested answer**

> DailyEz integrates Gmail through scheduled synchronization and WhatsApp through event-driven ingestion. I normalized both sources into a common message representation, used MongoDB upserts for repeated delivery and tracked evaluated signal identifiers to avoid unnecessary reprocessing. I grouped WhatsApp messages with a hash map and sorted the resulting conversations by recency.

### Design tradeoffs

| Decision | Benefit | Limitation |
|---|---|---|
| Scheduled Gmail synchronization | Predictable processing cadence | Introduces synchronization delay |
| WhatsApp event processing | Handles incoming messages immediately | Requires connection lifecycle management |
| Shared message schema | Unified retrieval and presentation | Platform-specific metadata requires normalization |
| Upsert-based persistence | Supports repeated ingestion | Correctness depends on stable identifiers |
| Hash-map aggregation | O(n) expected grouping before sorting | Requires memory proportional to distinct groups |

### How to answer the scaling follow-up

At higher traffic levels, separate ingestion from downstream processing using durable jobs, establish unique message identities and partition processing by connected account.

**Evidence:** `server/index.js:63-87`, `server/gmail/fetchMessages.js:264-292,462-489`, `server/whatsapp/connection.js:1424,2574-2654`.

---

### 2. Designing rate limiting and fault-tolerant resource scheduling

**Likely interview question:** How do you protect a system that depends on external APIs with strict quotas?

**Suggested answer**

> I implemented a rolling-window limiter that tracks recent request timestamps, discards expired entries and waits when capacity is exhausted. I combined it with per-model daily budgets and deferred evaluations. The processing pipeline also supports deterministic matching and conditional verification to limit unnecessary inference requests.

### Design tradeoffs

| Decision | Benefit | Limitation |
|---|---|---|
| Rolling-window limiter | Accounts for actual request start times | Requires tracking recent requests |
| Fixed-delay scheduling | Simple implementation | Can add unnecessary waiting |
| Daily request budgets | Bounds provider consumption | Can accumulate pending work |
| In-memory counters | Low coordination overhead | Reset on restart and cannot enforce global limits |
| Deferred execution | Preserves pending evaluations | Increases completion latency |
| Conditional verification | Reduces extra requests | Depends on confidence reliability |

### How to answer the scaling follow-up

Explain how you would replace process-local request counters with shared atomic counters, use a durable pending-work queue and introduce bounded retries with explicit failure states.

A particularly strong interview detail is recognizing that the current `Array.shift()` implementation is acceptable at the configured limit but could be replaced by a circular buffer at higher capacities.

**Evidence:** `server/agents/orchestrator.js:149-185,365-423`, `server/agents/groqBudget.js`, `server/agents/signalMatching.js:195-211`, `DECISIONS.md:796-798`.

---

### 3. Designing real-time notifications and reliable pagination

**Likely interview question:** How do you keep a continuously changing inbox synchronized without missing or duplicating messages?

**Suggested answer**

> I used Server-Sent Events for one-way message notifications and maintained a client-side polling fallback. Incoming events are deduplicated by message identifier. Historical retrieval uses timestamp cursor pagination, and the cursor is calculated from raw database records before conversation grouping so that grouping does not determine page boundaries.

### Design tradeoffs

| Decision | Benefit | Limitation |
|---|---|---|
| SSE | Native one-way browser delivery | Limited to server-originated events |
| WebSockets | Bidirectional communication | Additional connection-management requirements |
| Polling fallback | Reconciles missed updates | Generates repeated requests |
| Cursor pagination | Avoids offset shifts from newly inserted records | Requires stable cursor ordering |
| Raw-document cursor | Preserves underlying pagination semantics | Displayed page sizes can vary after grouping |
| In-memory subscriber set | Simple event broadcasting | Cannot independently deliver events across replicas |

### How to answer the scaling follow-up

Discuss a shared publish-subscribe mechanism for multiple backend instances, event identifiers for replay, bounded client buffers and a compound timestamp-plus-ID cursor.

**Evidence:** `server/matchedEvents.js`, `server/messagesRoutes.js:13-21,50-88`, `server/inboxPagination.js:16-24`, `src/components/MatchedTab.tsx:159-188`, `DECISIONS.md:257`.

---

## ATS keywords

| # | ATS keyword | Repository evidence |
|---|---|---|
| 1 | Data Structures and Algorithms | `server/whatsapp/connection.js:2574-2654` |
| 2 | Asynchronous Programming | `server/agents/orchestrator.js`, `server/index.js` |
| 3 | RESTful API Design | `server/*Routes.js` |
| 4 | Node.js | `package.json`, `server/index.js` |
| 5 | TypeScript | `tsconfig.json`, `src/types.ts` |
| 6 | Express.js | `server/index.js` |
| 7 | MongoDB | `server/db.js` |
| 8 | Event-Driven Architecture | `server/matchedEvents.js`, `server/whatsapp/connection.js` |
| 9 | Database Indexing | `server/db.js:42-44` |
| 10 | Caching | `server/agents/signalMatching.js:32-58` |
| 11 | Rate Limiting | `server/agents/orchestrator.js:149-185` |
| 12 | Automated Regression Testing | `server/tests/`, `scripts/eval-triage.test.js` |

Additional defensible keywords include hash maps, sets, cursor-based pagination, promise queues, concurrency control, fault tolerance, OAuth2, Server-Sent Events and bulk database operations.

Avoid claiming microservices, Kubernetes, Kafka, Redis or distributed locking as implemented technologies.

---

## Audit details

The supporting files are linked from the original audit commit. To run the commands, save the linked scripts in an audit-tools folder beside your DailyEz checkout.

**Repository:** [charan270469/dailyez](https://github.com/charan270469/dailyez)  
**Audited revision:** [`ef47ce4`](https://github.com/charan270469/dailyez/commit/ef47ce4627b934154c7f214a797e08c2742f22f3)  
**Scope:** 145 tracked files and 5 commits.

This audit evaluates DailyEz from a general Software Engineer perspective, emphasizing engineering fundamentals, algorithms, architecture, concurrency, reliability, maintainability and scalability.

I also performed static complexity analysis, measured source-code size, executed selected tests with coverage instrumentation and benchmarked a local HTTP endpoint.

**No repository files were modified.**

---

## Executive assessment

| Engineering competency | Evidence strength |
|---|---|
| Modular software architecture | Strong |
| Data structures and algorithms | Strong |
| Asynchronous programming | Strong |
| API design | Strong |
| Database engineering | Strong |
| Real-time communication | Strong |
| Fault tolerance | Strong |
| Performance optimization | Moderate–strong |
| Automated testing | Moderate |
| Type safety | Moderate |
| Documentation | Strong |
| Distributed systems | Limited |
| Horizontal scaling | Limited |
| Production observability | Partial |
| CI/CD | Weak |

### Most valuable verified numbers

| Metric | Verified result |
|---|---:|
| Physical source lines across analyzed modules | **17,742** |
| Source files analyzed for line counts | **96** |
| Unique HTTP endpoints | **50** |
| Unique API-prefixed endpoints | **45** |
| Exported React components | **18** |
| Backend route modules | **6** |
| Automated test files | **22** |
| Selected test files passed | **7/7** |
| Selected server-module line coverage | **69.65%** |
| Selected server-module branch coverage | **70.00%** |
| Local HTTP benchmark requests | **1,000** |
| Local budget-endpoint throughput | **2,453.65 requests/sec** |
| Local budget-endpoint P95 latency | **3.22 ms** |
| Gzipped application JavaScript | **89.58 kB** |

**Benchmark qualification:** The HTTP results represent a local, in-memory Express budget endpoint with five concurrent clients. They do not establish database-backed throughput, AI inference performance or production capacity.

---

## Bullet sources

### Bullet verification

| Bullet | Source |
|---|---|
| 1 | `server/index.js`, `server/*Routes.js`, `server/gmail/fetchMessages.js`, `server/whatsapp/connection.js` |
| 2 | `server/whatsapp/connection.js:2574-2654`, `server/agents/signalMatching.js:101-113` |
| 3 | `server/db.js:42-44`, `server/inboxPagination.js:4-24`, `server/messagesRoutes.js:50-88` |
| 4 | `server/matchedEvents.js`, `src/components/MatchedTab.tsx:159-188` |

All four bullets contain 28 words or fewer. The algorithmic complexity is derived from the implementation. The API count includes compatibility aliases. Use ownership verbs consistent with your own contributions.

---

## Evidence table

All source paths below are relative to the [audited repository revision](https://github.com/charan270469/dailyez/tree/ef47ce4627b934154c7f214a797e08c2742f22f3).

## 1. Software architecture

### 1.1 Architectural layers

DailyEz is best described as a **modular monolith with event-driven integrations, scheduled processing and asynchronous inference services**.

```text
┌──────────────────────────────────────────────┐
│              Presentation Layer              │
│       React · TypeScript · Tailwind CSS      │
└──────────────────────┬───────────────────────┘
                       │
                 HTTP / SSE
                       │
┌──────────────────────▼───────────────────────┐
│                  API Layer                   │
│       Express · Routes · Validation          │
└──────────────────────┬───────────────────────┘
                       │
┌──────────────────────▼───────────────────────┐
│             Application Services             │
│ Signal matching · Routing · Synchronization  │
│    Classification · Verification · Voice     │
└──────────────┬───────────────────┬───────────┘
               │                   │
┌──────────────▼──────────┐ ┌──────▼───────────┐
│    Integration Layer    │ │ Persistence Layer│
│ Gmail · WhatsApp · AI   │ │     MongoDB      │
└─────────────────────────┘ └──────────────────┘
```

Sources: `src/App.tsx`, `src/services/api.ts`, `server/index.js`, `server/agents/orchestrator.js`, `server/db.js`, `server/gmail/fetchMessages.js`, `server/whatsapp/connection.js`.

| Capability | File path | Proof |
|---|---|---|
| Presentation layer | `src/App.tsx`, `src/components/` | React components handle application presentation and interactions. |
| Feature-based organization | `src/features/auth/`, `src/features/dashboard/` | Separates authentication and dashboard features. |
| API abstraction | `src/services/api.ts` | Centralized typed HTTP client with shared error handling. |
| Compatibility layer | `src/lib/api.ts` | Re-exports the canonical API client to preserve older imports. |
| HTTP routing | `server/index.js:102-110` | Registers 6 dedicated route modules. |
| Business logic | `server/agents/` | Separates classification, extraction, routing, retrieval and verification responsibilities. |
| Workflow coordination | `server/agents/orchestrator.js` | Centralizes message evaluation decisions. |
| Persistence abstraction | `server/db.js` | Shared connection and collection access. |
| Integration adapters | `server/gmail/fetchMessages.js`, `server/whatsapp/connection.js` | Handles external messaging platforms. |
| Configuration management | `server/config/env.js` | Centralizes runtime settings and provider configuration. |
| Background processing | `server/index.js:63-100` | Scheduled synchronization and cleanup. |
| Event delivery | `server/matchedEvents.js` | Decouples matched-message broadcasting from ingestion. |

### 1.2 Design patterns demonstrated

These pattern names describe observable implementation behavior.

| Design pattern | File path | Implementation evidence |
|---|---|---|
| Singleton | `server/ttsKokoro.js:7-24` | Reuses a shared model initialization promise. |
| Observer | `server/matchedEvents.js` | Maintains registered clients and broadcasts events. |
| Publisher–subscriber | `server/matchedEvents.js`, `src/components/MatchedTab.tsx:159-173` | Producers publish matched messages to subscribed browser clients. |
| Strategy-style dispatch | `server/agents/orchestrator.js:452-490` | Selects deterministic sender matching or semantic classification. |
| Pipeline | `server/agents/orchestrator.js:365-423` | Coordinates filtering, extraction, classification and verification. |
| Adapter | `server/gmail/fetchMessages.js`, `server/whatsapp/connection.js` | Converts heterogeneous platform data into shared message representations. |
| Facade | `src/services/api.ts` | Provides a unified interface for frontend API operations. |
| Lazy initialization | `server/ttsKokoro.js:12-24` | Defers neural model loading until required. |
| Cache-aside behavior | `server/agents/signalMatching.js:32-58` | Loads signals from MongoDB on cache misses or expiry. |
| Command dispatch | `server/agents/executeVoiceAction.js:22-75` | Executes predefined actions according to routed intent. |
| Single-flight initialization | `server/db.js:55-89` | Shares an in-progress database connection attempt. |
| Serialized work queue | `server/ttsKokoro.js:26-34` | Uses a promise chain to serialize inference operations. |

### 1.3 Documented architectural decisions

The existence of `DECISIONS.md` is particularly valuable for SWE interviews because it preserves the reasoning behind several implementations.

| Decision | Alternative considered | Documented reason | Source |
|---|---|---|---|
| SSE for live updates | WebSocket or Socket.IO | Additional dependencies and connection management were unnecessary for one-way delivery. | `DECISIONS.md:257` |
| Canonical API client | Maintaining duplicate API modules | Duplicate sources of truth could drift apart. | `DECISIONS.md:193` |
| Rolling-window rate limiter | Fixed request spacing | Fixed delays would add unnecessary waits when requests already consumed time. | `DECISIONS.md:796-798` |
| Conditional verification | Verifying every prediction | Additional inference calls increase latency and quota usage. | `DECISIONS.md:698` |
| Replacing historical keyword gating | Retaining the previous gate | Historical false negatives demonstrated lost relevant messages. | `DECISIONS.md:12-35` |
| Increasing structured output budget | Retaining the smaller token allowance | Earlier limits could prevent complete JSON responses. | `DECISIONS.md:765-768` |
| Browser speech synthesis | Relying solely on backend neural synthesis | Browser playback avoids waiting for CPU inference. | `DECISIONS.md:381`, `README.md:76-85` |

### Architecture limitations

The application has meaningful module boundaries, although individual integration modules remain large.

- `server/whatsapp/connection.js` contains 2,804 physical lines.
- `server/gmail/fetchMessages.js` contains 796 physical lines.
- Route handlers sometimes combine persistence, business decisions and response construction.
- Durable messaging infrastructure, independent service deployment and distributed coordination are NOT FOUND.

Source: [Measured complexity and module-size report](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/complexity.json).

---

## 2. Algorithms and data structures

This is one of the strongest areas for a general Software Engineer resume.

The following complexity bounds are derived from the implementation. They assume average constant-time JavaScript `Map` and `Set` operations and exclude external API and database latency unless specified.

### 2.1 Algorithm inventory

| Algorithm or data structure | File path | Time complexity | Auxiliary space |
|---|---|---:|---:|
| Hash-map conversation grouping | `server/whatsapp/connection.js:2574-2654` | O(n + g log g) | O(g) |
| Set-based pending evaluation selection | `server/agents/signalMatching.js:101-113` | O(s + e + h) | O(e + h + s) |
| SSE subscriber fan-out | `server/matchedEvents.js` | O(c × p) including delivery | O(c + p), excluding buffers |
| Sliding-window request limiter | `server/agents/orchestrator.js:149-185` | O(k²) worst-case cleanup | O(k) |
| Client-side message deduplication | `src/components/MatchedTab.tsx:164-173` | O(n) per insertion | O(n) immutable update |
| MIME tree traversal | `server/gmail/fetchMessages.js` — `collectTextParts()` | O(n + b) | O(h + b) |
| Cursor page slicing | `server/inboxPagination.js:16-30` | O(p) | O(p) |
| Stratified evaluation sampling | `scripts/eval-triage.js:34-81` | O(n log n + l·n log n) upper bound | O(n) |
| Confusion-matrix aggregation | `scripts/eval-triage.js:89-175` | O(n) for aggregation | O(n) including errors |
| Contact and message lookup caches | `server/whatsapp/connection.js:69-77` | O(1) average lookup | O(n) |
| Unique identifier construction | `server/whatsapp/connection.js:990-1115` | O(n) for bounded identifier lengths | O(n) |
| Model request accounting | `server/agents/groqBudget.js` | O(1) average counter update | O(m) |

Variables are local to each row. They represent input messages, conversation groups, signals, historical evaluations, subscribers, payload size, request-window capacity, MIME depth, bytes, sample size or number of tracked models.

### 2.2 Hash-map conversation aggregation

**Source:** `server/whatsapp/connection.js:2574-2654`

The implementation:

1. Iterates through persisted WhatsApp messages.
2. Filters system events, status broadcasts and synthetic conversation previews.
3. Normalizes conversation identifiers.
4. Uses a `Map` keyed by conversation identity.
5. Tracks the latest message, total count and unread count.
6. Sorts the resulting conversations by recency.

Simplified representation:

```javascript
const groups = new Map();

for (const message of messages) {
  const key = normalizeChatId(message);

  if (!groups.has(key)) {
    groups.set(key, {
      lastMessage: message,
      messageCount: 0,
      unreadCount: 0
    });
  }

  updateConversation(groups.get(key), message);
}

return sortByRecency([...groups.values()]);
```

For \(n\) messages and \(g\) conversations:

\[
T(n,g)=O(n+g\log g)
\]

\[
S(g)=O(g)
\]

**Interview value:** This demonstrates aggregation through hash-based indexing, online maximum selection, filtering and sorting a reduced representation.

### 2.3 Set-based incremental processing

**Source:** `server/agents/signalMatching.js:101-113`

The implementation constructs sets for:

- Previously evaluated signal identifiers.
- Historical keyword-prefiltered evaluations requiring reconsideration.

It then filters active signals against those sets.

For \(s\) active signals, \(e\) evaluated identifiers and \(h\) historical evaluation records:

\[
T=O(s+e+h)
\]

Repeated linear searches across evaluated IDs could otherwise require \(O(s\cdot e)\) membership work.

The theoretical complexity improvement is defensible. An actual runtime speedup percentage is NOT FOUND.

### 2.4 Rolling-window rate limiting

**Source:** `server/agents/orchestrator.js:149-185`

The limiter:

- Stores request-start timestamps in an array.
- Removes timestamps older than 60 seconds.
- Allows execution when capacity becomes available.
- Waits for the earliest request to expire when the window is full.
- Rechecks availability after asynchronous waiting.

Default configured capacity: **4 requests per minute**.

Source: `server/config/env.js:46`.

The implementation uses JavaScript `Array.shift()`. Removing multiple expired entries can require repeated array movement.

**Complexity qualification:** A single shift can cost O(k), and removing all k entries can cost O(k²) in the straightforward array model. The current small configured capacity limits practical overhead.

**Smallest optimization:** Replace repeated shifting with a head-index queue or circular buffer if the configured capacity grows substantially.

### 2.5 Recursive MIME parsing

**Source:** `server/gmail/fetchMessages.js` — `collectTextParts()`, `extractBodyText()`.

The code recursively traverses multipart email structures, collects readable text, decodes Base64URL content and falls back to cleaned HTML.

For \(n\) MIME nodes, \(b\) processed content bytes and tree height \(h\):

- Traversal and decoding time: O(n + b).
- Recursive stack space: O(h).
- Collected text storage: O(b).

This is transferable evidence of tree traversal and processing heterogeneous nested data.

### 2.6 Stratified sampling

**Source:** `scripts/eval-triage.js:34-81`.

The algorithm combines:

- A `Map` of candidate groups by signal.
- A `Set` of observed domains.
- A `Set` of already selected message IDs.
- Per-domain and per-signal counters.
- Repeated ordering of candidates to favor underrepresented groups.

The implementation prioritizes sample diversity and uniqueness.

Repeated filtering, sorting and array splicing make this an identifiable algorithmic optimization opportunity for larger evaluation datasets.

---

## 3. Concurrency and performance

### 3.1 Asynchronous execution and coordination

| Capability | File path | Proof |
|---|---|---|
| Asynchronous HTTP handlers | `server/messagesRoutes.js`, `server/signalsRoutes.js` | Uses async/await for application operations. |
| Synchronization overlap guard | `server/gmail/fetchMessages.js:264-292` | Prevents overlapping Gmail synchronization in a single backend process. |
| Shared database connection promise | `server/db.js:55-89` | Concurrent connection attempts can share initialization work. |
| Serialized inference queue | `server/ttsKokoro.js:26-34` | Prevents simultaneous synthesis operations from interleaving. |
| Scheduled processing | `server/index.js:63-100` | Cron-based synchronization and archive cleanup. |
| Nonblocking WhatsApp reevaluation | `server/index.js:81-87` | Starts WhatsApp rechecking without waiting for completion in the cron callback. |
| Shared rate limiter | `server/agents/orchestrator.js:149-185` | Coordinates classification and verification request starts. |
| Event-driven communication | `server/matchedEvents.js` | Broadcasts matches to active browser connections. |
| Visibility-aware polling | `src/components/MatchedTab.tsx:175-188` | Suspends fallback refresh work while the page is hidden. |
| Shared frontend request handling | `src/components/InboxFeed.tsx:43-65` | Reduces duplicate first-page fetch requests. |

### 3.2 Queue implementation

One particularly useful interview example is the promise-based serialization mechanism in `server/ttsKokoro.js`.

```javascript
let tail = Promise.resolve();

export function synthesizeKokoro(text) {
  const run = tail.then(async () => {
    const tts = await loadModel();
    const audio = await tts.generate(text, { voice: VOICE });

    return {
      wav: Buffer.from(audio.toWav()),
      samplingRate: audio.sampling_rate,
      voice: VOICE
    };
  });

  tail = run.catch(() => {});
  return run;
}
```

This demonstrates:

- FIFO-style asynchronous execution.
- Shared resource protection.
- Promise chaining.
- Failure isolation between queued requests.
- Reuse of initialized model state.

A failed request does not permanently reject the queue's tail.

**Limitation:** The queue does not establish a maximum backlog, durable persistence or cross-process coordination.

### 3.3 Caching

| Cache | File path | Behavior |
|---|---|---|
| Inbox page cache | `src/components/InboxFeed.tsx:20-48` | Retains messages and pagination position across navigation. |
| Active signal cache | `server/agents/signalMatching.js:32-58` | Uses a 60-second TTL with explicit refresh support. |
| Contact cache | `server/whatsapp/connection.js:69` | Hash-map contact storage. |
| Chat cache | `server/whatsapp/connection.js:70` | Hash-map conversation metadata. |
| Message cache | `server/whatsapp/connection.js:71` | In-process message lookup. |
| Identity mapping cache | `server/whatsapp/connection.js:77` | Maps WhatsApp identifiers. |
| Group subject cache | `server/whatsapp/connection.js:765-769` | Retains group subject information and empty-result timestamps. |
| Neural model cache | `server/ttsKokoro.js:7-24` | Reuses a shared pretrained model initialization promise. |
| Database connection reuse | `server/db.js:55-89` | Reuses connected or connecting database client state. |

Cache hit ratios, memory growth measurements and distributed cache consistency guarantees are NOT FOUND.

### 3.4 Batching and N+1 query handling

| Capability | File path | Proof |
|---|---|---|
| Bulk database writes | `server/whatsapp/connection.js:1027,1058,1080` | Uses unordered MongoDB `bulkWrite` operations. |
| Historical message batch persistence | `server/whatsapp/connection.js:1744-1777` | Batches database writes during historical message processing. |
| Deleted-ID batching | `server/gmail/fetchMessages.js:209-224` | Builds bulk upsert operations for deleted message identifiers. |
| Cached signal-list access | `server/agents/signalMatching.js:32-58` | Avoids requesting the complete active signal collection for every message. |
| Unique group resolution | `server/whatsapp/connection.js:1199-1211` | Deduplicates unresolved group identifiers before resolution. |
| Bounded inbox queries | `server/messagesRoutes.js:50-71` | Applies query filters, sorting and page limits. |
| Database indexes | `server/db.js:30-46` | Supports chronological and platform-filtered retrieval. |

**Remaining N+1-style concern:** The Gmail ingestion implementation still performs per-message database lookups and individual Gmail detail retrieval inside its processing flow.

Source: `server/gmail/fetchMessages.js:296-490`.

A reasonable optimization would be to preload existing message IDs using a bounded database query and use controlled concurrency for required external fetches.

### 3.5 Rate limiting and resource management

| Parameter | Verified value | Source |
|---|---:|---|
| Rolling request window | 60 seconds | `server/agents/orchestrator.js:152` |
| Default matcher request limit | 4 RPM | `server/config/env.js:46` |
| Default daily Groq budget | 1,000 requests/model | `server/agents/groqBudget.js:12` |
| Usage warning threshold | 80% | `server/agents/groqBudget.js:13` |
| HTTP 429 backoff | 5 seconds | `server/agents/signalMatching.js:203-205` |
| Database reconnection backoff | 3 seconds | `server/db.js:55` |
| Database pool size | 10 | `server/db.js:15-19` |
| API JSON payload limit | 25 MB | `server/index.js:31` |

The daily budget and matcher scheduling mechanisms are process-local. Extraction is explicitly outside the shared matcher RPM limiter.

Source: `server/agents/groqBudget.js:1-9`, `server/agents/orchestrator.js:390-395`.

---

## 4. Reliability and fault tolerance

| Capability | File path | Proof |
|---|---|---|
| Startup validation | `server/config/env.js:73-81`, `server/index.js:16` | Validates required application configuration. |
| Database connection timeout | `server/db.js:8-25` | Configures bounded connection and selection timeouts. |
| Connection failure cooldown | `server/db.js:49-89` | Prevents immediate repeated database reconnection attempts. |
| Database retry configuration | `server/db.js:15-19` | Enables retryable writes while respecting explicit URI settings. |
| Idempotent-style Gmail persistence | `server/gmail/fetchMessages.js:462-489` | Upserts messages using their identity. |
| WhatsApp deduplication | `server/whatsapp/connection.js:1424` — `upsertWhatsAppMessage()` | Upserts according to normalized message identity and source. |
| Evaluation deduplication | `server/agents/signalMatching.js:101-113` | Skips already evaluated signals. |
| Duplicate push protection | `src/components/MatchedTab.tsx:164-173` | Checks incoming message identifiers before insertion. |
| Budget-exhaustion fallback | `server/agents/orchestrator.js:382-390` | Defers evaluations when provider budgets are exhausted. |
| Extraction fallback | `server/agents/extractionAgent.js:111-155` | Allows classification of raw messages after failed extraction. |
| Verification fallback | `server/agents/verificationAgent.js:150-162` | Preserves initial classification when the verifier fails. |
| Malformed model output handling | `server/agents/matchSignal.js:198-231` | Handles empty responses and invalid JSON. |
| Blocklist availability fallback | `server/agents/orchestrator.js:131-138` | Continues classification if the blocklist lookup fails. |
| Event-client cleanup | `server/matchedEvents.js:15-25` | Removes clients when delivery throws an error. |
| Model initialization recovery | `server/ttsKokoro.js:19-21` | Clears unsuccessful loading state so future requests can retry. |
| In-flight guard release | `server/gmail/fetchMessages.js:283-292` | Releases the synchronization flag after completion or failure. |
| Input validation | `server/signalsRoutes.js:46-68` | Validates signal criteria and exclusion types. |
| File validation | `server/agents/parsePdfAttachment.js:89-103` | Enforces PDF signature and file-size checks. |
| Centralized frontend errors | `src/services/api.ts:5-35` | Provides shared API error representation and message extraction. |

### Reliability limitations that matter in interviews

**1. Deferred work and failed work have different semantics.**

Budget-deferred pairs remain pending, while thrown evaluation failures can be counted as evaluated.

Source: `server/agents/signalMatching.js:195-211`.

This means the application does not currently provide a general guarantee that every transient failure will be retried.

**2. In-memory state is not durable.**

Application restarts reset process-local budget counters and subscriber connections.

Sources: `server/agents/groqBudget.js:1-9`, `server/matchedEvents.js`.

**3. SSE delivery is best-effort.**

The event hub writes to active client responses. Durable event replay and explicit slow-client backpressure handling are NOT FOUND.

The frontend partially compensates through polling.

Sources: `server/matchedEvents.js`, `src/components/MatchedTab.tsx:159-188`.

**4. Logging can include extracted message content.**

`server/agents/extractionAgent.js:158` serializes extracted facts into logs. Production logging should minimize message-derived content.

---

## 5. API and data design

### 5.1 API contracts

| Capability | File path | Proof |
|---|---|---|
| Modular REST-style API | `server/index.js:102-110` | Registers authentication, messaging, signal, system, voice and WhatsApp routes. |
| Typed API client | `src/services/api.ts` | Provides a shared frontend interface for backend requests. |
| CRUD operations | `server/signalsRoutes.js` | Supports creation, retrieval, updates and deletion of monitoring signals. |
| Partial updates | `server/messagesRoutes.js:147-168` | Uses PATCH for archive and restore operations. |
| Profile updates | `server/authRoutes.js:40` | Uses PUT for profile changes. |
| Cursor pagination | `server/inboxPagination.js` | Defines bounded queries and continuation cursors. |
| Backward-compatible response shapes | `server/messagesRoutes.js:78-88` | Supports legacy array responses and paginated responses. |
| Route aliases | `server/whatsappRoutes.js` | Provides compatibility endpoints for WhatsApp operations. |
| Event-stream contract | `server/messagesRoutes.js:13-21` | Publishes matched-message events over SSE. |
| Input constraints | `server/signalsRoutes.js`, `server/voiceRoutes.js` | Validates submitted request values. |

### Verified endpoint count

| HTTP method | Unique endpoints |
|---|---:|
| GET | 25 |
| POST | 18 |
| PATCH | 4 |
| DELETE | 2 |
| PUT | 1 |
| **Total** | **50** |

There are 51 route registrations, including one duplicate registration for `POST /api/auth/whatsapp/connect`. Of the 50 unique HTTP method/path pairs, 45 begin with `/api/`.

Sources: `server/index.js`, `server/*Routes.js`, [generated route inventory](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/web-inventory.txt).

### 5.2 Database design

| Collection or structure | Design | File path |
|---|---|---|
| Users | Profile, connection and authentication information | `server/auth.js`, `server/authRoutes.js` |
| Messages | Shared Gmail and WhatsApp message representation | `server/gmail/fetchMessages.js`, `server/whatsapp/connection.js` |
| Signals | User-defined monitoring criteria | `server/signalsRoutes.js:46-78` |
| Embedded signal matches | References matching signal IDs and reasoning | `server/agents/signalMatching.js:164-190` |
| Embedded evaluations | Stores prediction, confidence, path and timestamps | `server/agents/signalMatching.js:164-181` |
| Connections | Platform-specific account identity | `server/accountGuard.js:1-8` |
| Blocked domains | Sender-domain filtering information | `server/agents/orchestrator.js:97-138` |
| Sender memory | Historical sender activity counters | `server/agents/senderMemory.js:1-13` |

### 5.3 Indexes

```javascript
{ source: 1, timestamp: -1 }
{ timestamp: -1 }
```

Source: `server/db.js:42-44`.

These indexes support chronological queries with and without platform filtering.

Actual MongoDB execution-plan statistics and measured query speedups are NOT FOUND.

### 5.4 Consistency choices

| Design decision | Benefit | Limitation |
|---|---|---|
| Embedded evaluation records | Keeps message decisions together | Document growth as signals accumulate |
| Application-managed references | Flexible signal relationships | Referential consistency requires application logic |
| Upsert-based persistence | Supports repeated synchronization | Requires stable identifiers and appropriate uniqueness constraints |
| Timestamp cursor | Supports chronological pagination | Equal timestamps require careful boundary handling |
| Process-local caches | Avoids extra network calls | Different replicas can observe different cache state |
| SSE plus polling | Supports live delivery and later reconciliation | Temporary UI divergence remains possible |

Sources: `server/agents/signalMatching.js`, `server/db.js`, `server/inboxPagination.js`, `server/matchedEvents.js`, `src/components/MatchedTab.tsx`.

### Missing API and data infrastructure

| Capability | Finding |
|---|---|
| Versioned `/api/v1` contract | NOT FOUND |
| OpenAPI specification | NOT FOUND |
| Formal database migration framework | NOT FOUND |
| Cross-collection transaction strategy | NOT FOUND |
| Distributed consistency protocol | NOT FOUND |
| Verified unique message-identity index | NOT FOUND |
| General-purpose request idempotency keys | NOT FOUND |
| Exactly-once processing guarantee | NOT FOUND |

---

## 6. Engineering quality

### 6.1 Automated tests

DailyEz contains **22 tracked automated test files**.

| Category | Source files |
|---|---|
| Pagination | `server/tests/inboxPagination.test.js` |
| Real-time event delivery | `server/tests/matchedEvents.test.js` |
| Synchronization concurrency | `server/tests/syncOverlap.test.js` |
| Gmail ingestion | `server/tests/gmailFlow.test.js`, `gmailWindow.test.js` |
| WhatsApp ingestion | `server/tests/whatsappIngestion.test.js` |
| Text parsing | `server/tests/extractBodyText.test.js` |
| PDF processing | `server/tests/parsePdf.test.js` |
| Data backfill | `server/tests/spamBackfill.test.js` |
| Account management | `server/agents/accountGuard.test.js`, `disconnectPurge.test.js` |
| Domain matching | `server/tests/sourceIntent.test.js`, `quickAlertMatcher.test.js` |
| Signal exclusions | `server/tests/signalExclusions.test.js` |
| Sender history | `server/tests/senderMemory.test.js` |
| Pipeline orchestration | `server/tests/orchestrator.test.js`, `multiAgentPipeline.test.js` |
| Provider quotas | `server/tests/groqBudget.test.js`, `geminiBudget.test.js` |
| Extraction and verification | `server/tests/extractionAgent.test.js`, `verificationAgent.test.js` |
| Evaluation logic | `scripts/eval-triage.test.js` |

### 6.2 Actual coverage measurements

I reran seven selected offline test files with Node.js coverage instrumentation.

| Metric | Measured result |
|---|---:|
| Test files executed | 7 |
| Passed | 7 |
| Failed | 0 |
| Server-module line coverage | **69.65%** |
| Server-module branch coverage | **70.00%** |
| Server-module function coverage | **53.57%** |

[Download the actual coverage report](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/coverage.txt).

#### Coverage by selected module

| Module | Lines | Branches | Functions |
|---|---:|---:|---:|
| `server/matchedEvents.js` | 100% | 100% | 100% |
| `server/inboxPagination.js` | 100% | 57.89% | 100% |
| `server/agents/matchSourceIntent.js` | 100% | 80% | 100% |
| `server/agents/parseSignalEntity.js` | 92.42% | 66.67% | 100% |
| `server/agents/signalMatching.js` | 83.86% | 53.33% | 75% |
| `server/agents/verificationAgent.js` | 77.84% | 75% | 66.67% |
| `server/agents/extractionAgent.js` | 75.63% | 88.89% | 85.71% |
| `server/agents/orchestrator.js` | 61.49% | 65.12% | 60% |
| `server/db.js` | 46.94% | 25% | 0% |

**Coverage qualification:** These results cover server modules loaded by the selected seven tests. They exclude unloaded modules, frontend components and remaining test files.

Overall repository coverage: **NOT FOUND**.

### 6.3 Typing and linting

| Capability | File path | Finding |
|---|---|---|
| TypeScript frontend | `src/types.ts`, `tsconfig.json` | Typed frontend components and shared interfaces. |
| TypeScript compiler | `package-lock.json` | TypeScript 5.8.3. |
| Static checking | `package.json` | `tsc --noEmit` command. |
| Backend JSDoc | `server/agents/extractionAgent.js`, `verificationAgent.js` | Parameter and return-type documentation. |
| Strict TypeScript configuration | `tsconfig.json` | NOT FOUND |
| Comprehensive backend static typing | `tsconfig.json` | NOT FOUND |
| ESLint configuration | Repository configuration | NOT FOUND |

The previous production build and static-check run identified **5 TypeScript errors**.

| Location | Issue |
|---|---|
| `src/components/InboxFeed.tsx:231` | Undefined `loadMessages` reference. |
| `src/components/QuickAlertButton.tsx:36-37` | Four errors involving missing alert-related properties on `Signal`. |

The production Vite build succeeded independently of the failed TypeScript check.

### 6.4 CI and documentation

| Capability | File path | Finding |
|---|---|---|
| GitHub Actions | `.github/workflows/ci.yml` | Workflow definition exists. |
| Dependency maintenance | `.github/dependabot.yml` | Dependabot configuration. |
| Dependency locking | `package-lock.json` | Locked JavaScript dependency versions. |
| Application setup | `SETUP.md` | Setup documentation. |
| API documentation | `docs/API.md` | API reference documentation. |
| Architecture decisions | `DECISIONS.md`, `docs/adr/` | Architectural decisions and tradeoffs. |
| Deployment preparation | `PRE-DEPLOY-CHECKLIST.md` | Deployment checklist. |
| Change tracking | `CHANGELOG.md` | Project change documentation. |
| Architecture documentation | `memory-bank/architecture.md` | Architecture notes. |

The current GitHub Actions workflow targets Python tooling, while the application uses Node.js and TypeScript.

A functioning Node.js CI pipeline, required coverage gates and continuous deployment are NOT FOUND.

---

## 7. Scale story — 10× and 100× load

There is no verified production traffic baseline. The following is an architectural projection based on current implementations, rather than a claim that these load levels have been tested.

### 7.1 Expected bottlenecks

| Subsystem | Existing design | At 10× load | At 100× load |
|---|---|---|---|
| Gmail ingestion | Scheduled synchronization with overlap guard | Longer synchronization cycles could skip scheduled runs | Durable queues and partitioned workers become important |
| WhatsApp processing | Event-driven ingestion and local caches | Increased memory pressure | Shared state and account-partitioned consumers |
| Model inference | Per-model quotas and request pacing | Growing deferred backlog | Centralized quota management and scalable worker pools |
| Database | MongoDB indexes and connection pooling | Increased query and connection contention | Query-plan optimization and workload partitioning |
| SSE notifications | In-memory subscriber set | Fan-out and slow-client pressure | Shared publish-subscribe infrastructure |
| Speech synthesis | Singleton serialized queue | Higher queueing latency | Dedicated inference workers and bounded queues |
| Signal cache | Process-local 60-second cache | Increased stale-state exposure | Distributed invalidation or shared cache |
| Message deduplication | Application checks and upserts | More competing writes | Database-enforced uniqueness and idempotent operations |
| Frontend inbox | Cached pages and infinite scrolling | Increasing client memory consumption | Virtualized rendering and bounded cache eviction |
| Logging | Console-based logs | Larger unstructured log volume | Structured centralized logging and sampling |

Sources: `server/index.js`, `server/db.js`, `server/matchedEvents.js`, `server/agents/orchestrator.js`, `server/agents/groqBudget.js`, `server/ttsKokoro.js`, `src/components/InboxFeed.tsx`.

### 7.2 What the current design already handles

The repository already implements several mechanisms that reduce scaling pressure:

- Indexed chronological database access.
- Bounded cursor-based pagination.
- Incremental evaluation of previously unseen signal pairs.
- Shared model initialization.
- Request quotas and rolling-window pacing.
- Batched database writes.
- Frontend caching.
- Background-tab polling suppression.
- Event-driven notification delivery.
- Synchronization overlap prevention.

These mechanisms provide credible evidence of scale-aware engineering. Sustained production capacity remains unverified.

### 7.3 Recommended scaled architecture

```text
                   Browser clients
                          │
                          ▼
                    Load balancer
                          │
             ┌────────────┴────────────┐
             ▼                         ▼
       Express replica A         Express replica B
             │                         │
             └────────────┬────────────┘
                          ▼
                Shared cache / PubSub
                          │
                 Durable job queue
                          │
        ┌─────────────────┼──────────────────┐
        ▼                 ▼                  ▼
  Ingestion workers  Inference workers  Notification workers
        │                 │                  │
        └─────────────────┼──────────────────┘
                          ▼
                       MongoDB
                          │
                          ▼
                Metrics, logs and traces
```

This is a proposed architecture. Load balancers, distributed queues, shared caches and independent worker deployments are NOT FOUND in the current repository.

### 7.4 Which bottleneck should be addressed first?

The clearest scaling constraint affecting semantic classification is provider capacity.

Current defaults include:

- 4 matcher requests per minute.
- 1,000 daily Groq requests per model.
- Additional extraction calls outside the matcher limiter.

Sources: `server/config/env.js:46`, `server/agents/groqBudget.js:12`, `server/agents/orchestrator.js:390-395`.

Adding additional Express replicas alone would not resolve a shared provider quota. The request budget and deferred-work backlog would need explicit coordination.

---

## 8. Engineering metrics

### 8.1 Complete downloadable reports

| Report | Download |
|---|---|
| All numeric occurrences in current revision | [numbers.csv](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/numbers.csv) |
| Numeric inventories across all five commits | [history-numbers.zip](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/history-numbers.zip) |
| API and component inventory | [web-inventory.txt](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/web-inventory.txt) |
| Module LOC and complexity analysis | [complexity.json](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/complexity.json) |
| Selected test coverage | [coverage.txt](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/coverage.txt) |
| Local HTTP benchmark | [http.json](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/http.json) |

The numeric inventories include configuration constants, test data, dependency versions and numeric portions of identifiers. They should be interpreted according to their source context.

### 8.2 Lines of code by module

I measured `.js`, `.mjs`, `.ts`, `.tsx` and `.css` files under `src`, `server`, `scripts` and `lib`.

| Module | Files | Physical lines | Nonblank lines |
|---|---:|---:|---:|
| `src/components/` | 16 | 5,208 | 4,946 |
| `server/whatsapp/` | 1 | 2,804 | 2,560 |
| `server/agents/` | 21 | 2,764 | 2,474 |
| `server/tests/` | 25 | 2,436 | 2,177 |
| `server/` directly | 15 | 1,873 | 1,709 |
| `server/gmail/` | 1 | 796 | 704 |
| `src/` directly | 5 | 678 | 597 |
| `src/services/` | 2 | 441 | 384 |
| `scripts/` | 2 | 439 | 388 |
| `src/lib/` | 2 | 104 | 93 |
| `server/config/` | 1 | 80 | 69 |
| `src/features/dashboard/` | 2 | 68 | 63 |
| `src/features/auth/` | 2 | 50 | 47 |
| `lib/` | 1 | 1 | 1 |
| **Total** | **96** | **17,742** | **16,212** |

Source: [Static analysis report](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/complexity.json).

These are physical and nonblank line counts, including comments. They are not comment-excluded executable SLOC.

### 8.3 Cyclomatic complexity hotspots

I used the TypeScript syntax tree to compute a consistent decision-count complexity estimate.

The measurement starts at one per function and adds decisions for conditionals, loops, switch cases, catch blocks and logical short-circuit operators. Nested functions are scored separately.

| Function | File path | Complexity estimate |
|---|---|---:|
| `doFetchAndStoreGmailMessages` | `server/gmail/fetchMessages.js:296` | **55** |
| `upsertWhatsAppMessage` | `server/whatsapp/connection.js:1424` | **49** |
| `extractWhatsAppText` | `server/whatsapp/connection.js:195` | **47** |
| `describeWhatsAppStub` | `server/whatsapp/connection.js:372` | **40** |
| `MessageDetailModal` | `src/components/MessageDetailModal.tsx:23` | **36** |

[Download the complete top-30 complexity inventory](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/complexity.json).

These are measurements from the supplied custom analyzer. Other complexity tools can produce different scores depending on counting conventions.

### Recommended refactoring targets

| Hotspot | Suggested decomposition |
|---|---|
| Gmail synchronization | Separate listing, fetching, normalization, evaluation and persistence. |
| WhatsApp upsert | Separate identity resolution, filtering, normalization and database writes. |
| WhatsApp text extraction | Introduce dedicated handlers by message type. |
| WhatsApp event descriptions | Replace portions of conditional dispatch with a lookup table. |
| Message detail modal | Extract attachment, action and platform-specific presentation components. |

### 8.4 HTTP performance benchmark

I executed an isolated Express benchmark using the repository's actual `registerSystemRoutes()` implementation.

Source: `server/systemRoutes.js:6-15`.

| Benchmark parameter | Measured value |
|---|---:|
| Endpoint | `GET /api/system/groq-budget` |
| Runtime | Node.js 26.14.0 |
| Operating system | Windows |
| Warm-up requests | 30 |
| Measured requests | 1,000 |
| Concurrent clients | 5 |
| Elapsed measurement time | 0.408 seconds |
| Throughput | **2,453.65 requests/sec** |
| P50 latency | **1.91 ms** |
| P95 latency | **3.22 ms** |

[Download raw benchmark results](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/http.json).

The benchmark used an isolated loopback server and an in-memory endpoint. It excluded live Gmail, MongoDB, WhatsApp, external inference APIs and the full application middleware stack.

I would avoid using the throughput number in a general resume bullet because it could easily be mistaken for whole-application performance.

### 8.5 Build metrics

| Metric | Measured result |
|---|---:|
| Installed dependency packages | 558 |
| Modules transformed | 1,690 |
| Vite production build | 2.18 seconds |
| Application JavaScript | 311.81 kB |
| Gzipped JavaScript | 89.58 kB |
| Application CSS | 70.00 kB |
| Gzipped CSS | 13.12 kB |
| Complete generated build directory | 458,884 bytes |
| TypeScript errors | 5 |

Sources: `package.json`, `package-lock.json`, `vite.config.ts`, production build and type-check execution from the isolated checkout.

### 8.6 Missing metrics

| Metric | Finding |
|---|---|
| Production requests per second | NOT FOUND |
| Production P95 response latency | NOT FOUND |
| Production P99 response latency | NOT FOUND |
| Database-backed request throughput | NOT FOUND |
| Concurrent production users | NOT FOUND |
| Production uptime | NOT FOUND |
| Application failure rate | NOT FOUND |
| Database query improvement percentage | NOT FOUND |
| Cache hit rate | NOT FOUND |
| Full-repository test coverage | NOT FOUND |
| Frontend component coverage | NOT FOUND |
| Mean time to recovery | NOT FOUND |
| Deployment frequency | NOT FOUND |
| Production infrastructure cost | NOT FOUND |

---

## 8.7 Exact measurement scripts and commands

I created a standalone software engineering audit script outside the repository.

**[Download swe-audit.mjs](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/swe-audit.mjs)**

Its three measurement modes have been executed successfully against the isolated DailyEz checkout.

It uses the existing Express and TypeScript dependencies.

From a DailyEz repository root in PowerShell:

```powershell
$audit = "..\audit-tools\swe-audit.mjs"
```

### 1. Requests per second and P95 latency

```powershell
node $audit http
```

This starts a temporary loopback Express server, registers the existing system routes, performs warm-up requests and measures 1,000 requests with five concurrent callers.

It returns:

```text
requests
concurrency
seconds
rps
p50_ms
p95_ms
```

### 2. Database-backed API latency

Use the earlier standalone API benchmark:

[Download web-audit.py](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/web-audit.py).

Start the configured application:

```powershell
npm run dev:server
```

In a separate terminal:

```powershell
$web = "..\audit-tools\web-audit.py"

python $web 3001
```

It measures:

```text
GET /api/system/groq-budget
GET /api/messages/inbox?limit=20
```

Each endpoint receives one initial request followed by 30 sequential warm requests.

### 3. Concurrent throughput on the configured backend

For the local database-backed inbox endpoint:

```powershell
npx --yes autocannon `
  -c 5 `
  -d 15 `
  "http://localhost:3001/api/messages/inbox?limit=20"
```

For the lightweight system endpoint:

```powershell
npx --yes autocannon `
  -c 5 `
  -d 15 `
  "http://localhost:3001/api/system/groq-budget"
```

Record throughput, response codes, latency distributions and errors together.

### 4. Test coverage

```powershell
node $audit coverage
```

Save the report:

```powershell
node $audit coverage |
    Tee-Object -FilePath coverage-report.txt
```

This reproduces the selected seven-test coverage measurement without requiring live provider credentials.

### 5. Cyclomatic complexity and module LOC

```powershell
node $audit static |
    Set-Content architecture-metrics.json
```

Display the measured hotspots:

```powershell
$report = Get-Content architecture-metrics.json -Raw |
    ConvertFrom-Json

$report.hotspots |
    Select-Object -First 15 |
    Format-Table name, complexity, file, line
```

Display module-level counts:

```powershell
$report.modules.PSObject.Properties |
    ForEach-Object {
        [PSCustomObject]@{
            Module = $_.Name
            Files = $_.Value.files
            Lines = $_.Value.physical
            Nonblank = $_.Value.nonblank
        }
    } |
    Sort-Object Lines -Descending |
    Format-Table
```

### 6. Deterministic algorithm microbenchmark

[Download serving-bench.mjs](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/serving-bench.mjs).

```powershell
$bench = "..\audit-tools\serving-bench.mjs"

node $bench rules 1000
```

This measures the deterministic source matcher in `server/agents/matchSourceIntent.js`.

The earlier local run produced approximately 379,348 calls per second at a P95 latency of 0.0035 ms for a repeated synthetic input.

This isolates the matching function and excludes all surrounding application operations.

### 7. Production bundle and type checking

```powershell
npm run build
npm run lint
```

### 8. Endpoint and component inventory

```powershell
python $web
```

### Measurement summary

| Measurement | Status |
|---|---|
| Lines of code by module | Completed |
| Complexity hotspots | Completed |
| Selected test coverage | Completed |
| Selected test execution | Completed |
| Local lightweight HTTP throughput | Completed |
| Local lightweight HTTP P95 latency | Completed |
| Endpoint inventory | Completed |
| React component inventory | Completed |
| Production frontend build | Completed |
| TypeScript checking | Completed, 5 errors |
| Live database-backed performance | Requires configured backend |
| Production traffic capacity | NOT FOUND |

---

## 9. Gaps versus a typical Software Engineer posting

The following are engineering recommendations based on the audited system.

| Priority | Gap | Existing foundation | Smallest meaningful fix |
|---|---|---|---|
| P0 | TypeScript correctness | `src/components/InboxFeed.tsx`, `QuickAlertButton.tsx` | Resolve the 5 observed compiler errors. |
| P0 | Working CI | `.github/workflows/ci.yml` | Configure Node.js dependency installation, static checks, tests and production build. |
| P0 | Function complexity | `server/gmail/fetchMessages.js:296` | Extract independently testable synchronization stages. |
| P0 | Module size | `server/whatsapp/connection.js` | Separate connection lifecycle, normalization, persistence and conversation grouping. |
| P0 | Duplicate API registration | `server/authRoutes.js:169`, `server/whatsappRoutes.js:68` | Consolidate WhatsApp connection handling. |
| P0 | Retry consistency | `server/agents/signalMatching.js:195-211` | Distinguish successful, deferred and transiently failed evaluations explicitly. |
| P1 | Integration testing | Existing backend tests | Exercise actual HTTP handlers against isolated database fixtures. |
| P1 | Frontend testing | `src/components/` | Add React component tests for inbox, watchlist and authentication behavior. |
| P1 | End-to-end testing | Existing dashboard workflows | Add Playwright tests covering connection, signal creation, matching and archive restoration. |
| P1 | Observability | Existing console logging | Introduce request IDs, structured logs and latency histograms. |
| P1 | Database integrity | Existing upserts | Establish canonical message identities and appropriate unique indexes after validating existing data. |
| P1 | Pagination correctness | `server/inboxPagination.js` | Add a secondary stable identifier to equal-timestamp cursor boundaries. |
| P1 | Request validation | Existing route-level checks | Introduce shared runtime request schemas. |
| P1 | API contracts | `docs/API.md` | Create an OpenAPI specification and contract tests. |
| P1 | Containerization | `package.json` | Add reproducible Docker packaging and health checks. |
| P1 | Authentication architecture | `server/auth.js`, `server/authRoutes.js` | Establish authenticated application-user identities and scoped data access. |
| P2 | Backpressure | `server/matchedEvents.js` | Handle slow subscribers through bounded buffering and connection policies. |
| P2 | Queue durability | `server/ttsKokoro.js`, `server/index.js` | Introduce durable jobs with retry limits and failure tracking. |
| P2 | Distributed coordination | `server/agents/groqBudget.js` | Share quotas and synchronization locks across backend instances. |
| P2 | Performance regression testing | Standalone audit scripts | Establish repeatable benchmarks for fixed representative workloads. |
| P2 | System design documentation | `DECISIONS.md`, `docs/adr/` | Document failure modes, consistency guarantees and scaling boundaries. |

---

# Final resume recommendation

### Project title

**DailyEz — Event-Driven Messaging and Intelligent Processing Platform**

### Technology stack

`TypeScript · JavaScript · Node.js · Express.js · MongoDB · React · REST APIs · SSE · OAuth2 · Vite`

### Suggested project description

> Developed a modular messaging platform supporting asynchronous ingestion, real-time event delivery, indexed database retrieval, incremental processing and resource-aware AI inference across Gmail and WhatsApp.

### Suitability across SWE positions

| Target role | Current project fit |
|---|---|
| Software Engineer | Strong |
| Software Development Engineer — SDE I | Strong |
| Backend Software Engineer | Strong |
| Full Stack Software Engineer | Strong |
| AI Software Engineer | Strong |
| API Integration Engineer | Strong |
| Platform Engineer | Moderate |
| Distributed Systems Engineer | Limited |
| Site Reliability Engineer | Limited |
| Infrastructure Engineer | Limited |

## Comparison across all five resume versions

| Resume | Strongest DailyEz evidence |
|---|---|
| AI Engineer | Multi-agent orchestration, prompt engineering, structured outputs and LLM verification |
| AI/ML Engineer | Classification, feature extraction, neural inference and evaluation |
| ML Engineer | Inference pipelines, resource management, reliability and model serving |
| Full Stack Developer | React components, API development, MongoDB, OAuth2 and real-time interfaces |
| Software Engineer | Algorithms, architectural decisions, concurrency, caching, fault tolerance and system design |

**My assessment:** DailyEz is a particularly useful Software Engineer project because it gives you concrete examples of engineering decisions beyond CRUD development. You can discuss hash-based aggregation, incremental computation, asynchronous coordination, rate limiting, architectural tradeoffs and failure recovery using your own implementation.

For an SDE-focused resume, I would prioritize these five improvements:

1. Fix the five TypeScript errors and establish functioning CI.
2. Refactor the highest-complexity Gmail and WhatsApp functions.
3. Establish representative database-backed performance benchmarks.
4. Add HTTP integration tests and browser end-to-end tests.
5. Introduce durable background processing and structured observability.

These changes would strengthen the project's software engineering evidence while giving you credible before-and-after measurements for future resume bullets.
