# DailyEz — Full Stack Developer resume audit

## Resume bullets

- Built a unified Gmail and WhatsApp dashboard using React 19, TypeScript and Tailwind CSS, implementing 18 components across authentication, messaging, monitoring and settings workflows.
- Engineered 45 REST-style API endpoints using Node.js and Express, supporting OAuth2 authorization, message synchronization, monitoring-signal CRUD, archiving and voice-assistant workflows.
- Implemented MongoDB cursor pagination with 2 message indexes and configurable page sizes of 1–100 documents, supporting incremental loading across a unified inbox.
- Delivered real-time message updates through Server-Sent Events with 4-second visibility-aware fallback polling, deduplicating incoming messages and preserving cached inbox pages across navigation.

## Top 3 interview talking points

### 1. Designing a real-time unified messaging dashboard

**Likely question:** How did you keep the dashboard synchronized with incoming messages without requiring constant refreshes?

**Suggested answer**

> DailyEz integrates Gmail and WhatsApp into a common message feed. I implemented a Server-Sent Events endpoint that broadcasts relevant messages to connected clients. The React frontend consumes these events through EventSource, checks message identifiers to prevent duplicates and maintains a visibility-aware polling fallback.

**Design tradeoffs**

| Approach | Advantage | Limitation |
|---|---|---|
| SSE | Simple server-to-browser delivery with native EventSource support | One-directional communication |
| WebSockets | Bidirectional communication | Additional connection-management complexity |
| Polling | Straightforward recovery and synchronization | Generates repeated requests |
| SSE with fallback polling | Supports immediate delivery and recovery | Requires coordination between incoming data sources |

The application uses 4-second fallback polling on the visible matched-message tab and pauses polling when hidden.

**Evidence:** `server/messagesRoutes.js:13-21`, `server/matchedEvents.js`, `src/components/MatchedTab.tsx:159-188`.

**Strong follow-up:** Explain how the in-memory event hub could evolve into a shared publish-subscribe architecture when multiple backend instances are deployed.

---

### 2. Optimizing MongoDB queries and infinite scrolling

**Likely question:** How did you handle an inbox that continuously receives new messages?

**Suggested answer**

> I implemented cursor-based pagination using descending message timestamps. The backend filters messages by source and historical window, returns bounded pages and computes the continuation cursor before grouping WhatsApp conversations. The frontend uses IntersectionObserver and retains the loaded pages across tab changes.

The particularly interesting implementation detail is that the cursor is derived from the oldest raw document rather than the oldest rendered conversation card.

Source: `server/inboxPagination.js:16-24`.

**Design tradeoffs**

| Approach | Advantage | Limitation |
|---|---|---|
| Offset pagination | Simple numeric page navigation | Newly inserted records can shift page boundaries |
| Cursor pagination | Supports incremental chronological retrieval | Requires stable cursor ordering |
| Client-side cache | Faster restoration of previously loaded views | Requires explicit invalidation |
| Conversation grouping | Produces a cleaner messaging interface | Complicates pagination boundaries |

The repository includes two message indexes and configurable page sizes between 1 and 100 documents.

**Evidence:** `server/db.js:30-46`, `server/inboxPagination.js`, `server/messagesRoutes.js:50-93`, `src/components/InboxFeed.tsx:20-150`.

**Strong follow-up:** Explain how a compound timestamp-and-ID cursor would provide deterministic ordering for messages sharing the same timestamp.

---

### 3. Managing external integrations and background synchronization

**Likely question:** How did you integrate Gmail and WhatsApp while preventing unnecessary or overlapping processing?

**Suggested answer**

> I integrated Gmail using Google OAuth2 and scheduled synchronization, while WhatsApp uses a persistent event-driven connection. I normalized messages into a shared MongoDB representation, implemented upsert-based persistence and tracked completed signal evaluations. An in-flight guard prevents overlapping Gmail synchronization within the server process.

**Design tradeoffs**

| Decision | Advantage | Limitation |
|---|---|---|
| Scheduled Gmail ingestion | Predictable synchronization behavior | Introduces synchronization delay |
| Event-driven WhatsApp integration | Processes incoming events immediately | Requires connection recovery and session management |
| MongoDB upserts | Supports repeated synchronization | Requires consistent message identities |
| In-memory overlap guard | Simple single-process coordination | Cannot coordinate multiple server replicas |
| Refresh-token persistence | Supports unattended synchronization | Requires careful credential lifecycle management |

**Evidence:** `server/auth.js`, `server/authRoutes.js:179-240`, `server/index.js:63-87`, `server/gmail/fetchMessages.js:264-292,462-489`, `server/whatsapp/connection.js:2091-2118`.

**Strong follow-up:** Discuss moving scheduled synchronization into persistent background workers, assigning idempotent job identifiers and coordinating multiple instances through shared state.

---

## ATS keywords

| # | ATS keyword | Repository evidence |
|---|---|---|
| 1 | React.js | `src/App.tsx`, `package.json` |
| 2 | TypeScript | `tsconfig.json`, `src/types.ts` |
| 3 | JavaScript ES Modules | `package.json`, `server/index.js` |
| 4 | Node.js | `package.json`, `server/index.js` |
| 5 | Express.js | `server/index.js` |
| 6 | MongoDB | `server/db.js` |
| 7 | RESTful APIs | `server/*Routes.js` |
| 8 | Tailwind CSS | `src/index.css`, `vite.config.ts` |
| 9 | OAuth 2.0 | `server/auth.js`, `server/authRoutes.js` |
| 10 | Server-Sent Events (SSE) | `server/matchedEvents.js`, `src/components/MatchedTab.tsx` |
| 11 | Cursor-Based Pagination | `server/inboxPagination.js` |
| 12 | Vite | `vite.config.ts`, `package.json` |

Additional supported terms include React Hooks, asynchronous programming, API integration, data caching, cron jobs, MongoDB indexing, JSON Schema and automated regression testing.

Avoid adding Redux, Next.js, GraphQL, JWT, Docker, Kubernetes or Redis to this project's technology stack until implemented.

---

## Audit details

The supporting files are linked from the original audit commit. To run the commands, save the linked scripts in an audit-tools folder beside your DailyEz checkout.

**Repository:** [charan270469/dailyez](https://github.com/charan270469/dailyez)  
**Audited revision:** [`ef47ce4`](https://github.com/charan270469/dailyez/commit/ef47ce4627b934154c7f214a797e08c2742f22f3)  
**Scope:** 145 tracked files and 5 commits.

I analyzed the frontend, backend, database, authentication, integrations, testing and deployment infrastructure. I also installed the locked dependencies in an isolated copy, built the production frontend, counted API endpoints and components, ran selected tests and performed TypeScript checking.

**No repository files were modified.**

## Executive assessment

| Competency | Evidence strength |
|---|---|
| React frontend development | Strong |
| TypeScript | Moderate |
| Node.js and Express | Strong |
| REST API development | Strong |
| MongoDB | Strong |
| Real-time communication | Strong |
| Third-party API integration | Strong |
| OAuth2 authentication | Strong for integration authorization |
| Frontend performance optimization | Moderate |
| Backend reliability | Strong |
| Automated testing | Moderate |
| Responsive design | Limited |
| Accessibility | Partial |
| Application security | Partial |
| CI/CD | Weak |
| Cloud deployment | NOT FOUND |

### Most valuable verified numbers

| Metric | Verified result |
|---|---:|
| Unique HTTP endpoints | **50** |
| Unique `/api/` endpoints | **45** |
| Express route registrations | **51** |
| Exported React components | **18** |
| Tracked automated test files | **22** |
| Selected test files executed successfully | **7/7** |
| Integrated messaging platforms | **2** |
| Production JavaScript bundle | **311.81 kB** |
| Gzipped JavaScript bundle | **89.58 kB** |
| Gzipped CSS bundle | **13.12 kB** |
| Production build time observed | **2.18 seconds** |
| TypeScript errors identified | **5** |

The endpoint and component counts were computed directly from the source. Bundle measurements were obtained from an actual Vite production build.

---

## Bullet sources

### Evidence for each bullet

| Bullet | Verified source |
|---|---|
| 1 | `package-lock.json`, `src/App.tsx`, `src/features/`, `src/components/` |
| 2 | `server/index.js`, `server/authRoutes.js`, `server/messagesRoutes.js`, `server/signalsRoutes.js`, `server/systemRoutes.js`, `server/voiceRoutes.js`, `server/whatsappRoutes.js` |
| 3 | `server/db.js:30-46`, `server/inboxPagination.js:4-24`, `server/messagesRoutes.js:50-71` |
| 4 | `server/matchedEvents.js`, `src/components/MatchedTab.tsx:159-188`, `src/components/InboxFeed.tsx:20-48` |

All four bullets contain 28 words or fewer. Endpoint counts include API aliases, and the component count includes exported implementations. Use ownership verbs consistent with your personal contributions.

---

## Evidence table

All file paths below are relative to the [audited repository revision](https://github.com/charan270469/dailyez/tree/ef47ce4627b934154c7f214a797e08c2742f22f3).

## 1. Frontend

### 1.1 Frameworks and dependencies

Versions come from resolved dependencies in `package-lock.json`.

| Technology | Verified version | File path | What it proves |
|---|---:|---|---|
| React | 19.2.7 | `package-lock.json`, `src/main.tsx` | React-based frontend. |
| React DOM | 19.2.7 | `package-lock.json`, `src/main.tsx` | Browser rendering. |
| TypeScript | 5.8.3 | `package-lock.json`, `tsconfig.json` | Typed frontend development. |
| Vite | 6.4.6 | `package-lock.json`, `vite.config.ts` | Development server and production bundling. |
| Tailwind CSS | 4.3.2 | `package-lock.json`, `src/index.css` | Utility-first styling. |
| Motion | 12.42.2 | `package-lock.json` | Animation dependency. |
| Framer Motion | 12.42.2 | `package-lock.json` | Resolved animation package. |

### 1.2 Component architecture

The repository contains **18 exported React function components**, counted from PascalCase function exports in `.tsx` files.

| Component | File path | Purpose |
|---|---|---|
| App | `src/App.tsx` | Root application and login-state selection. |
| DashboardLayout | `src/features/dashboard/DashboardLayout.tsx` | Main dashboard navigation and layout. |
| LoginScreen | `src/features/auth/LoginScreen.tsx` | Authentication interface. |
| Sidebar | `src/components/Sidebar.tsx` | Navigation and sidebar controls. |
| MatchedTab | `src/components/MatchedTab.tsx` | Displays relevant matched messages. |
| InboxFeed | `src/components/InboxFeed.tsx` | Paginated unified inbox. |
| InboxMessageCard | `src/components/InboxMessageCard.tsx` | Message presentation. |
| WhatsAppChatCard | `src/components/WhatsAppChatCard.tsx` | Conversation presentation. |
| MessageDetailModal | `src/components/MessageDetailModal.tsx` | Detailed message view. |
| ArchiveTab | `src/components/ArchiveTab.tsx` | Archived messages. |
| WatchlistPanel | `src/components/WatchlistPanel.tsx` | Monitoring signal management. |
| WatchlistTab | `src/components/WatchlistTab.tsx` | Watchlist interface. |
| SettingsTab | `src/components/SettingsTab.tsx` | Application settings. |
| ConnectedPlatforms | `src/components/ConnectedPlatforms.tsx` | Messaging platform connections. |
| EditProfileModal | `src/components/EditProfileModal.tsx` | Profile editing. |
| QuickAlertButton | `src/components/QuickAlertButton.tsx` | Sender-specific alerts. |
| VoiceAgentChat | `src/components/VoiceAgentChat.tsx` | Voice and text assistant. |
| HelpTab | `src/components/HelpTab.tsx` | Help content. |

The count excludes compatibility re-exports and internal helper functions. It establishes implemented components, without assuming every exported component is reachable in the current UI.

### 1.3 Frontend architecture

```text
                         App
                          │
              ┌───────────┴───────────┐
              ▼                       ▼
         LoginScreen           DashboardLayout
                                      │
                  ┌───────────────────┼───────────────────┐
                  ▼                   ▼                   ▼
               Sidebar          Active dashboard    WatchlistPanel
                                      │
                  ┌─────────┬─────────┼──────────┬─────────┐
                  ▼         ▼         ▼          ▼         ▼
               Matched    Inbox    Archive    Settings    Help
                  │         │
                  ▼         ▼
            Message cards and detail modals
                          │
                          ▼
                  Typed API client
                          │
                          ▼
                    Express backend
```

Sources: `src/App.tsx`, `src/features/dashboard/DashboardLayout.tsx`, `src/components/`, `src/services/api.ts`.

### 1.4 State management, routing and data fetching

| Feature | File path | What it proves |
|---|---|---|
| Local component state | `src/App.tsx:13-35` | React `useState` manages authentication-related presentation state. |
| Shared dashboard state | `src/features/dashboard/DashboardLayout.tsx:12-31` | Parent-managed navigation, sidebar, match counts and signal state. |
| Effect-driven synchronization | `src/App.tsx:18-32` | Reconciles local login state with backend status. |
| Tab-based routing | `src/features/dashboard/DashboardLayout.tsx:33-49` | Conditional rendering across 5 main dashboard views. |
| Browser persistence | `src/App.tsx:14-31` | Uses localStorage to retain the logout flag. |
| Typed API client | `src/services/api.ts` | Shared frontend fetch abstraction and endpoint-specific functions. |
| Structured error handling | `src/services/api.ts:5-35` | Custom `ApiError` and response-message normalization. |
| Compatibility layer | `src/lib/api.ts` | Re-exports the canonical API client. |
| Development proxy | `vite.config.ts` | Proxies `/api` and `/auth/google` to the Express backend. |
| Client-side caching | `src/components/InboxFeed.tsx:20-48` | Module-level inbox cache persists loaded pages across tab changes. |
| Shared fetch handling | `src/components/InboxFeed.tsx:43-65` | Shares first-page requests to reduce duplicate fetching. |
| Cache restoration | `src/components/InboxFeed.tsx:106-150` | Restores loaded messages and pagination cursor after remounting. |
| Cache invalidation | `src/components/InboxFeed.tsx:225-234` | Clears cached messages following explicit platform disconnection. |
| Background refresh | `src/components/InboxFeed.tsx:219-221` | Refreshes inbox data every 30 seconds. |
| Watchlist synchronization | `src/components/WatchlistPanel.tsx:58` | Refreshes monitoring signals every 30 seconds. |

| Technology | Finding |
|---|---|
| Redux | NOT FOUND |
| Zustand | NOT FOUND |
| React Router | NOT FOUND |
| TanStack Query | NOT FOUND |
| SWR | NOT FOUND |
| Server-side rendering | NOT FOUND |
| Next.js | NOT FOUND |
| GraphQL client | NOT FOUND |

The project demonstrates React Hooks, lifted state, a shared API layer and custom client caching.

### 1.5 Forms and validation

| Feature | File path | What it proves |
|---|---|---|
| Profile editing | `src/components/EditProfileModal.tsx:51-58,97` | Form submission, whitespace normalization and empty-name validation. |
| Keyword input | `src/components/WatchlistPanel.tsx:104-134` | Trims and normalizes user-entered monitoring criteria. |
| Signal creation | `src/components/WatchlistPanel.tsx:203-228` | Validates monitoring criteria before sending requests. |
| Signal editing | `src/components/WatchlistPanel.tsx:213-228` | Supports updates to context and exclusions. |
| Voice input validation | `src/components/VoiceAgentChat.tsx:338,653` | Rejects empty input and disables sending during busy or recording states. |
| Backend validation | `server/signalsRoutes.js:46-68` | Validates submitted criteria independently of frontend controls. |

A centralized form-validation library such as React Hook Form or Zod is NOT FOUND.

### 1.6 Responsive design and accessibility

| Feature | File path | What it proves |
|---|---|---|
| Flexible layout | `src/features/dashboard/DashboardLayout.tsx:21-53` | Uses flex layouts, bounded overflow and flexible content areas. |
| Collapsible sidebar | `src/features/dashboard/DashboardLayout.tsx:22-29` | Supports alternate navigation width. |
| Responsive spacing | `src/components/SettingsTab.tsx:430` | Uses Tailwind responsive padding. |
| Dialog semantics | `src/components/VoiceAgentChat.tsx:434` | Includes dialog accessibility semantics. |
| Live-region announcements | `src/components/VoiceAgentChat.tsx:520` | Uses `aria-live="polite"` for dynamic updates. |
| Accessible labels | `src/components/Sidebar.tsx:51` | Supplies explicit ARIA labeling. |
| Semantic form submission | `src/components/EditProfileModal.tsx:97` | Uses native form submission semantics. |

**Limitation:** The dashboard explicitly uses a fixed desktop-oriented frame with a 320-pixel watchlist panel.

Source: `src/features/dashboard/DashboardLayout.tsx:1,53`.

| Accessibility or responsive capability | Finding |
|---|---|
| Fully responsive mobile dashboard | NOT FOUND |
| WCAG compliance audit | NOT FOUND |
| Automated accessibility tests | NOT FOUND |
| Verified keyboard-only navigation | NOT FOUND |
| Lighthouse accessibility score | NOT FOUND |

Avoid describing the entire application as fully responsive or WCAG-compliant without additional verification.

### 1.7 Frontend performance

| Optimization | File path | What it proves |
|---|---|---|
| Memoization | `src/components/MatchedTab.tsx:212-243` | Uses `useMemo` to derive platform filters and visible messages. |
| Infinite scrolling | `src/components/InboxFeed.tsx:247` | Uses IntersectionObserver to initiate loading additional data. |
| Pagination | `src/components/InboxFeed.tsx`, `server/inboxPagination.js` | Fetches bounded message pages. |
| Client cache | `src/components/InboxFeed.tsx:20-48` | Retains loaded pages across tab navigation. |
| Duplicate push prevention | `src/components/MatchedTab.tsx:160-173` | Checks incoming message identifiers before insertion. |
| Visibility-aware polling | `src/components/MatchedTab.tsx:175-188` | Stops fallback polling while the page is hidden. |
| Event-driven updates | `src/components/MatchedTab.tsx:159-173` | Receives server-originated updates through EventSource. |
| Production asset bundling | `vite.config.ts`, `package.json` | Vite production build and compressed asset reporting. |

React route-level lazy loading, explicit frontend code splitting and list virtualization are NOT FOUND.

---

## 2. Backend

### 2.1 Backend technology

| Feature | File path | What it proves |
|---|---|---|
| Node.js application | `package.json`, `server/index.js` | JavaScript backend runtime. |
| Express 4.22.2 | `package-lock.json`, `server/index.js:1-31` | Express HTTP server. |
| REST-style API | `server/*Routes.js` | Resource-oriented HTTP endpoints using standard HTTP verbs. |
| Modular route registration | `server/index.js:102-110` | Registers 6 dedicated route modules. |
| JSON request handling | `server/index.js:31` | Configures JSON body parsing with a 25 MB limit. |
| CORS middleware | `server/index.js:20-30` | Configured frontend origin allowlist. |
| Async request handlers | `server/messagesRoutes.js`, `server/signalsRoutes.js` | Asynchronous database and external API operations. |
| Centralized database access | `server/db.js` | Shared database connection utility. |
| Configuration validation | `server/index.js:16`, `server/config/env.js` | Required startup configuration validation. |

### 2.2 Verified API endpoint inventory

I counted route declarations using the method-and-path combination as the unique identifier.

| HTTP method | Unique endpoints |
|---|---:|
| GET | 25 |
| POST | 18 |
| PUT | 1 |
| PATCH | 4 |
| DELETE | 2 |
| **Total** | **50** |

| Route module | Registrations | Responsibility |
|---|---:|---|
| `server/index.js` | 3 | Root and message-related endpoints |
| `server/authRoutes.js` | 8 | Authentication, profile and connection management |
| `server/messagesRoutes.js` | 12 | Inbox, archive, real-time streaming and synchronization |
| `server/signalsRoutes.js` | 8 | Signal CRUD and sender memory |
| `server/systemRoutes.js` | 2 | Provider budget status |
| `server/voiceRoutes.js` | 3 | Transcription, command routing and synthesis |
| `server/whatsappRoutes.js` | 15 | WhatsApp connections, synchronization and group operations |
| **Total registrations** | **51** | **50 unique method/path pairs** |

One duplicate registration exists for `POST /api/auth/whatsapp/connect` in `server/authRoutes.js:169` and `server/whatsappRoutes.js:68`.

Of the 50 unique HTTP endpoints, **45 begin with `/api/`**. Some endpoints are compatibility aliases for the same underlying handler.

[Download the complete verified endpoint and component inventory](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/web-inventory.txt)

### 2.3 Representative REST APIs

| Endpoint | Responsibility | File path |
|---|---|---|
| `GET /api/messages/inbox` | Paginated unified inbox | `server/messagesRoutes.js:50` |
| `GET /api/messages/important` | Relevant messages | `server/messagesRoutes.js:23` |
| `GET /api/messages/archive` | Archived messages | `server/messagesRoutes.js:136` |
| `PATCH /api/messages/:id/archive` | Archive message | `server/messagesRoutes.js:147` |
| `PATCH /api/messages/:id/restore` | Restore message | `server/messagesRoutes.js:158` |
| `POST /api/messages/recheck` | Reprocess stored messages | `server/messagesRoutes.js:202` |
| `GET /api/signals` | Retrieve monitoring signals | `server/signalsRoutes.js:16` |
| `POST /api/signals` | Create signal | `server/signalsRoutes.js:46` |
| `PATCH /api/signals/:id` | Update signal | `server/signalsRoutes.js:203` |
| `DELETE /api/signals/:id` | Delete signal | `server/signalsRoutes.js:169` |
| `PUT /api/auth/profile` | Update user profile | `server/authRoutes.js:40` |
| `GET /api/auth/status` | Connection and login status | `server/authRoutes.js:77` |
| `POST /api/auth/logout` | Logout | `server/authRoutes.js:142` |
| `POST /api/voice/command` | Execute voice-assistant command | `server/voiceRoutes.js:143` |
| `GET /api/whatsapp/groups/:chatId/search` | Search group messages | `server/whatsappRoutes.js:182` |

### 2.4 Backend validation and error handling

| Feature | File path | What it proves |
|---|---|---|
| Request validation | `server/signalsRoutes.js:46-68` | Rejects invalid exclusion types and missing signal criteria. |
| Numeric validation | `server/inboxPagination.js:4-13` | Parses and clamps pagination limits. |
| Source allowlisting | `server/inboxPagination.js:7-13` | Restricts recognized platform filters to Gmail and WhatsApp. |
| OAuth validation | `server/authRoutes.js:202-219` | Handles absent OAuth codes and missing configuration. |
| Voice input validation | `server/voiceRoutes.js:176-185` | Rejects empty synthesis payloads. |
| HTTP 400 handling | `server/authRoutes.js`, `server/voiceRoutes.js` | Invalid request handling. |
| HTTP 429 handling | `server/voiceRoutes.js:129` | Handles external AI rate-limit errors. |
| HTTP 500 handling | `server/messagesRoutes.js:85-93` | Returns errors when backend data retrieval fails. |
| HTTP 503 handling | `server/authRoutes.js:179-219` | Handles unavailable OAuth configuration. |
| Database outage handling | `server/db.js:49-85` | Avoids repeated immediate connection attempts after failures. |

### 2.5 Pagination and rate limiting

| Feature | File path | What it proves |
|---|---|---|
| Cursor-based pagination | `server/inboxPagination.js` | Uses timestamp-based cursors. |
| Default page size | `server/inboxPagination.js:5` | 20 documents. |
| Maximum page size | `server/inboxPagination.js:5` | 100 documents. |
| Next-page detection | `server/inboxPagination.js:16-24` | Uses an additional raw document to determine remaining pages. |
| Cursor correctness | `server/inboxPagination.js:16-24` | Derives the cursor from raw messages before conversation grouping. |
| Database filtering | `server/messagesRoutes.js:50-71` | Applies source, timestamp and match filters before returning results. |
| Provider rate limiting | `server/agents/orchestrator.js:149-200` | Rolling-window limiter for model requests. |
| Daily provider quotas | `server/agents/groqBudget.js` | Configurable model-specific daily budgets. |

**Application-wide HTTP rate limiting:** NOT FOUND.

The provider limiter controls selected outgoing inference requests. It does not establish general inbound API request throttling.

---

## 3. Database and data design

### 3.1 Database architecture

| Feature | File path | What it proves |
|---|---|---|
| MongoDB 7.5.0 driver | `package-lock.json`, `server/db.js` | Native MongoDB driver integration. |
| Database connection abstraction | `server/db.js` | Shared collection access and connection management. |
| Connection pooling | `server/db.js:8-25` | Maximum connection pool size of 10. |
| Database timeouts | `server/db.js:8-25` | 10-second server-selection and connection timeouts. |
| Retryable writes | `server/db.js:15-19` | Defaults retryable writes on unless configured otherwise. |
| Index initialization | `server/db.js:30-46` | Idempotent creation of message indexes. |
| Document updates | `server/gmail/fetchMessages.js:462-489` | Uses `$set`, `$setOnInsert` and upsert operations. |

### 3.2 Document schema and relationships

The schema below is reconstructed from collection access, insert operations and persisted documents.

| Collection | Representative fields | Source |
|---|---|---|
| `users` | `_id`, profile information, refresh token, sign-out state | `server/auth.js`, `server/authRoutes.js` |
| `messages` | `id`, `source`, `from`, `subject`, `content`, `timestamp`, `status`, `matched`, `signalMatches`, `signalEvaluations` | `server/gmail/fetchMessages.js`, `server/whatsapp/connection.js` |
| `signals` | `_id`, `context`, `keywords`, `excludedCriteria`, `entityName`, `notifyOnMatch`, `pdfParsingEnabled` | `server/signalsRoutes.js:46-78` |
| `connections` | Platform identifier and account identity | `server/accountGuard.js:1-8` |
| `prefilterBlockedDomains` | Sender domain | `server/agents/orchestrator.js:97-138` |
| Sender-memory collection | Sender identity, activity counts, match counts, dismissal counts, timestamps | `server/agents/senderMemory.js:1-13` |

### 3.3 Logical data relationships

```text
                   User profile
                         │
                         ▼
                Platform connections
                         │
                         ▼
                      Messages
                         │
          ┌──────────────┴──────────────┐
          ▼                             ▼
    Signal matches                Signal evaluations
          │                             │
          └──────────────┬──────────────┘
                         ▼
                  Monitoring signals

       Sender identity ─────► Sender memory
```

Sources: `server/authRoutes.js`, `server/accountGuard.js`, `server/agents/signalMatching.js:164-190`, `server/agents/senderMemory.js`.

Messages store embedded match and evaluation records referencing signal IDs. This supports multiple signals being associated with a message.

Database-enforced relational foreign keys are NOT FOUND.

### 3.4 Indexing and query optimization

The database layer explicitly creates two message indexes.

```javascript
{ source: 1, timestamp: -1 }
{ timestamp: -1 }
```

Source: `server/db.js:30-46`.

| Optimization | File path | What it proves |
|---|---|---|
| Compound index | `server/db.js:42-43` | Supports platform-filtered chronological queries. |
| Timestamp index | `server/db.js:42-44` | Supports chronological access across platforms. |
| Cursor pagination | `server/messagesRoutes.js:50-71` | Uses descending timestamp filtering for subsequent pages. |
| Query limits | `server/inboxPagination.js:4-24` | Bounds returned page sizes. |
| Database-side filtering | `server/messagesRoutes.js:50-71` | Filters by source, history window and match status. |
| Signal-list caching | `server/agents/signalMatching.js:32-58` | Avoids repeatedly fetching the active signal list during hot ingestion loops. |
| Projection | `server/agents/orchestrator.js:97-106` | Limits blocklist lookup results to the required domain field. |

Measured query execution time improvements and MongoDB `explain()` execution reports are NOT FOUND.

### 3.5 Deduplication, idempotency and migrations

| Capability | File path | What it proves |
|---|---|---|
| Gmail upsert | `server/gmail/fetchMessages.js:462-489` | Updates existing records using the message ID and inserts missing records. |
| WhatsApp upsert | `server/whatsapp/connection.js` — `upsertWhatsAppMessage()` | Uses normalized message ID and source for updates. |
| Incremental evaluation | `server/agents/signalMatching.js:78-134` | Skips previously completed message–signal evaluations. |
| Concurrent sync prevention | `server/gmail/fetchMessages.js:264-292` | Prevents overlapping Gmail sync operations in one process. |
| Frontend duplicate prevention | `src/components/MatchedTab.tsx:164-173` | Checks incoming message identifiers before updating state. |
| Historical backfill | `server/gmail/fetchMessages.js:680-738` | Supports reprocessing existing spam metadata. |
| Historical reevaluation | `server/gmail/fetchMessages.js:738` | Supports revisiting older classification behavior. |

| Capability | Finding |
|---|---|
| Formal database migrations | NOT FOUND |
| Versioned schema migrations | NOT FOUND |
| Dedicated migration framework | NOT FOUND |
| Verified database-enforced unique message identity index | NOT FOUND |
| Distributed idempotency keys | NOT FOUND |

Upsert-based deduplication is a defensible claim. An exactly-once processing guarantee is NOT FOUND.

---

## 4. Authentication and security

### 4.1 Authentication implementation

| Feature | File path | What it proves |
|---|---|---|
| Google OAuth2 | `server/auth.js`, `server/authRoutes.js:179-219` | Authorization through Google OAuth2. |
| Authorization-code exchange | `server/authRoutes.js:202-223` | Exchanges callback authorization code for provider credentials. |
| Offline access | `server/authRoutes.js:189-200` | Requests offline authorization. |
| Gmail read-only scope | `server/authRoutes.js:191-197` | Requests Gmail read access. |
| Profile scopes | `server/authRoutes.js:191-197` | Requests email and profile information. |
| Refresh-token storage | `server/auth.js`, `server/authRoutes.js:219-223` | Persists a Google refresh token in MongoDB. |
| Token reuse | `server/auth.js:83,130` | Supplies stored refresh tokens to the OAuth client. |
| Invalid authorization handling | `server/auth.js:97`, `server/index.js:73-79` | Handles invalid Gmail authorization and suppresses repeated synchronization attempts until reconnection. |
| Profile integration | `server/authRoutes.js:225-240` | Retrieves Google profile information. |
| WhatsApp authentication state | `server/whatsapp/connection.js:2091-2093` | Uses Baileys multi-file authentication state. |
| Account switching guard | `server/accountGuard.js:1-8` | Tracks platform account identity and supports clearing stale account data. |
| Logout state | `server/authRoutes.js:142-165`, `src/App.tsx` | Backend logout handling and frontend persistence. |

### 4.2 Security-related controls

| Feature | File path | What it proves |
|---|---|---|
| CORS configuration | `server/index.js:20-30` | Restricts configured browser origins to local frontend origins and an optional configured frontend URL. |
| Environment variables | `server/config/env.js` | Keeps provider credentials and deployment settings outside ordinary application constants. |
| Secret exclusion | `.gitignore` | Excludes `.env` variants and WhatsApp authentication state. |
| Startup validation | `server/config/env.js:73-81` | Checks required credentials by variable name. |
| Search input escaping | `server/agents/findEmail.js:6-8,38-47` | Escapes regex special characters before sender and subject search. |
| Content normalization | `server/gmail/fetchMessages.js` — `stripHtml()` | Removes scripts, styles and markup during email text extraction. |
| Document validation | `server/agents/parsePdfAttachment.js:89-103` | Checks file size and PDF signature. |
| Action allowlisting | `server/agents/routeVoiceIntent.js:26-56` | Restricts recognized AI-generated action and parameter values. |
| Request size constraints | `server/index.js:31` | Configures a 25 MB JSON request-body limit. |

### 4.3 Authentication boundaries

| Capability | Finding |
|---|---|
| Google OAuth2 integration | Present |
| Refresh-token handling | Present |
| WhatsApp session persistence | Present |
| JWT-based application authentication | NOT FOUND |
| Application-wide session middleware | NOT FOUND |
| Role-based access control | NOT FOUND |
| Multi-tenant authorization model | NOT FOUND |
| Application-level refresh-token encryption | NOT FOUND |
| General HTTP rate limiting | NOT FOUND |

The code uses a `default` user identity in authentication operations.

Source: `server/authRoutes.js:219-240`.

**Resume guidance:** Claim Google OAuth2 integration, refresh-token lifecycle management and platform connection handling. Avoid claiming enterprise multi-user authentication, RBAC or a fully secured multi-tenant platform.

---

## 5. Real-time features and third-party integrations

### 5.1 Real-time communication

| Feature | File path | What it proves |
|---|---|---|
| Server-Sent Events | `server/messagesRoutes.js:13-21` | Establishes a `text/event-stream` response. |
| Event broadcast hub | `server/matchedEvents.js` | Manages connected clients and broadcasts matched-message events. |
| Browser EventSource | `src/components/MatchedTab.tsx:159-173` | Receives `message:matched` events in the frontend. |
| Client deduplication | `src/components/MatchedTab.tsx:164-173` | Prevents repeated insertion of the same incoming event. |
| Polling fallback | `src/components/MatchedTab.tsx:175-188` | Refreshes matched messages every 4 seconds while visible. |
| Background-tab optimization | `src/components/MatchedTab.tsx:175-188` | Pauses polling when the page becomes hidden. |
| WhatsApp socket integration | `server/whatsapp/connection.js:2091-2118` | Creates a Baileys WhatsApp socket and subscribes to incoming message events. |
| Real-time testing | `server/tests/matchedEvents.test.js` | Tests the live event broadcast hub using a fake client. |

**Important distinction:** The browser receives matches through SSE. WhatsApp uses a separate socket-based integration.

A custom browser WebSocket server or Socket.IO implementation is NOT FOUND.

### 5.2 Third-party integrations

| Integration | Purpose | File path |
|---|---|---|
| Google Gmail API | Email retrieval and synchronization | `server/gmail/fetchMessages.js` |
| Google OAuth2 | Provider authorization | `server/auth.js`, `server/authRoutes.js` |
| Google People API | User profile information | `server/authRoutes.js:225-240` |
| WhatsApp via Baileys | Messaging connection and ingestion | `server/whatsapp/connection.js` |
| Groq API | Classification, extraction, summarization and assistant functionality | `server/agents/` |
| Google Gemini | PDF interpretation | `server/agents/parsePdfAttachment.js` |
| Whisper | Speech transcription | `server/voiceRoutes.js:107-129` |
| Kokoro ONNX | Local speech synthesis | `server/ttsKokoro.js` |
| Browser SpeechSynthesis | Client-side voice playback | `src/components/VoiceAgentChat.tsx:317-330` |
| MongoDB | Persistent application storage | `server/db.js` |

The installed Baileys version is `7.0.0-rc14`, according to `package-lock.json`.

### 5.3 Background jobs

| Job | Frequency or trigger | Source |
|---|---|---|
| Gmail synchronization | Every 2 minutes | `server/index.js:63-87` |
| WhatsApp reevaluation | Triggered from scheduled synchronization | `server/index.js:81-87` |
| Archived message cleanup | Every 4 hours | `server/index.js:89-100` |
| Archive retention cutoff | 4 days | `server/index.js:93` |
| Watchlist frontend refresh | 30 seconds | `src/components/WatchlistPanel.tsx:58` |
| Inbox frontend refresh | 30 seconds | `src/components/InboxFeed.tsx:219-221` |
| Matched-message fallback | 4 seconds | `src/components/MatchedTab.tsx:179-181` |

| Capability | Finding |
|---|---|
| Incoming third-party webhook endpoints | NOT FOUND |
| BullMQ | NOT FOUND |
| RabbitMQ | NOT FOUND |
| Kafka | NOT FOUND |
| Distributed background job queue | NOT FOUND |

---

## 6. DevOps

| Feature | File path | What it proves |
|---|---|---|
| Version control | Git history | Tracks application development and changes. |
| Dependency locking | `package-lock.json` | Reproducible dependency resolution. |
| Environment configuration | `.env.example`, `server/config/env.js` | Centralized frontend, backend, database and provider settings. |
| Development server | `package.json`, `vite.config.ts` | Vite development environment. |
| Production build | `package.json` | `vite build` command. |
| Backend startup | `package.json` | `node server/index.js`. |
| Frontend preview | `vite.config.ts` | Production preview on port 3000. |
| API proxy | `vite.config.ts` | Proxies requests to the backend on port 3001. |
| Type checking | `package.json`, `tsconfig.json` | `tsc --noEmit` command. |
| Logging | `server/index.js`, `server/agents/orchestrator.js` | Logs synchronization, execution paths and failure information. |
| Provider monitoring | `server/systemRoutes.js` | Provides API endpoints for external-service budgets. |
| Deployment documentation | `PRE-DEPLOY-CHECKLIST.md` | Tracks deployment preparation. |
| Architecture documentation | `DECISIONS.md`, `docs/adr/` | Records architecture decisions and implementation tradeoffs. |
| Dependency maintenance configuration | `.github/dependabot.yml` | Dependabot configuration is present. |
| CI definition | `.github/workflows/ci.yml` | GitHub Actions workflow exists. |

### 6.1 CI/CD issues

The existing workflow is configured for Python 3.11 with Pip, Ruff, Black and Pytest.

The actual application uses Node.js, React and TypeScript.

Sources: `.github/workflows/ci.yml`, `package.json`.

| DevOps capability | Finding |
|---|---|
| GitHub Actions configuration | Present |
| Working Node.js CI workflow | NOT FOUND |
| Automated frontend production build in CI | NOT FOUND |
| Automated application tests in CI | NOT FOUND |
| Automated deployment | NOT FOUND |
| Dockerfile | NOT FOUND |
| Docker Compose | NOT FOUND |
| Kubernetes | NOT FOUND |
| Verified AWS deployment | NOT FOUND |
| Verified Azure deployment | NOT FOUND |
| Verified Vercel deployment | NOT FOUND |
| Verified Render deployment | NOT FOUND |
| Production hosting URL | NOT FOUND |
| Centralized production logging | NOT FOUND |
| Production uptime metrics | NOT FOUND |

---

## 7. Testing and code quality

### 7.1 Verified test inventory

There are **22 tracked files matching `*test.js`**.

| Test category | File paths |
|---|---|
| Authentication and account handling | `server/agents/accountGuard.test.js`, `disconnectPurge.test.js` |
| Gmail message processing | `server/tests/extractBodyText.test.js`, `gmailFlow.test.js`, `gmailWindow.test.js` |
| WhatsApp ingestion | `server/tests/whatsappIngestion.test.js` |
| Pagination | `server/tests/inboxPagination.test.js` |
| Real-time events | `server/tests/matchedEvents.test.js` |
| Synchronization concurrency | `server/tests/syncOverlap.test.js` |
| Historical data processing | `server/tests/spamBackfill.test.js` |
| Alert matching | `server/tests/quickAlertMatcher.test.js`, `sourceIntent.test.js` |
| Signal processing | `server/tests/signalExclusions.test.js` |
| Sender history | `server/tests/senderMemory.test.js` |
| PDF handling | `server/tests/parsePdf.test.js` |
| AI orchestration | `server/tests/multiAgentPipeline.test.js`, `orchestrator.test.js` |
| Model integration | `server/tests/extractionAgent.test.js`, `verificationAgent.test.js` |
| Provider quotas | `server/tests/groqBudget.test.js`, `geminiBudget.test.js` |
| Evaluation logic | `scripts/eval-triage.test.js` |

### 7.2 Tests executed during this audit

I ran the following seven offline test files in the isolated checkout:

```powershell
$env:GROQ_API_KEY = "offline-test-placeholder"

node --test `
  server/tests/inboxPagination.test.js `
  server/tests/matchedEvents.test.js `
  server/tests/sourceIntent.test.js `
  server/tests/orchestrator.test.js `
  server/tests/verificationAgent.test.js `
  server/tests/extractionAgent.test.js `
  scripts/eval-triage.test.js
```

The placeholder was needed because the Groq SDK initializes during module import. These tests did not require live Groq inference.

| Test result | Observed value |
|---|---:|
| Test files executed | 7 |
| Passed | 7 |
| Failed | 0 |
| Skipped | 0 |
| Observed test runner duration | 282.308 ms |

The selected tests passed. The remaining test files were not executed during this audit.

### 7.3 Testing gaps

| Testing capability | Finding |
|---|---|
| Node.js assertion-based tests | Present |
| Backend unit tests | Present |
| Multi-module pipeline tests | Present |
| Synchronization regression tests | Present |
| Browser end-to-end tests | NOT FOUND |
| Playwright | NOT FOUND |
| Cypress | NOT FOUND |
| React Testing Library | NOT FOUND |
| Automated visual regression tests | NOT FOUND |
| Full-suite pass percentage | NOT FOUND |
| Code coverage percentage | NOT FOUND |
| API load-testing reports | NOT FOUND |

### 7.4 Actual TypeScript errors discovered

I ran:

```powershell
npm run lint
```

The command invokes `tsc --noEmit`.

**Result: failed with 5 TypeScript errors.**

| File | Line | Issue |
|---|---:|---|
| `src/components/InboxFeed.tsx` | 231 | `loadMessages` cannot be found. |
| `src/components/QuickAlertButton.tsx` | 36 | `alertEnabled` does not exist on the `Signal` type. |
| `src/components/QuickAlertButton.tsx` | 36 | `alertTarget` does not exist on the `Signal` type. |
| `src/components/QuickAlertButton.tsx` | 37 | `alertPlatform` does not exist on the `Signal` type. |
| `src/components/QuickAlertButton.tsx` | 37 | `alertTarget` does not exist on the `Signal` type. |

The first issue affects the disconnect-related reload callback in `InboxFeed.tsx:225-234`.

The remaining errors indicate a mismatch between the quick-alert component and its TypeScript data contract.

The Vite production build succeeded because its build process transpiles the frontend independently of the separate TypeScript check.

These should be fixed before claiming a clean, type-safe production build.

---

## 8. Metrics

### 8.1 Complete numeric inventory

- [Download current repository numeric inventory — CSV](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/numbers.csv)
- [Download all five commit snapshots — ZIP](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/history-numbers.zip)
- [Download endpoint and component inventory](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/web-inventory.txt)

The numeric inventories include literals, configuration values, test data, versions and source locations.

### 8.2 Repository-derived full-stack metrics

| Metric | Verified value | Evidence |
|---|---:|---|
| Tracked repository files | 145 | Git inventory |
| Commits | 5 | Git history |
| Exported React components | 18 | `src/**/*.tsx` |
| Main dashboard views | 5 | `src/features/dashboard/DashboardLayout.tsx:33-49` |
| Dedicated route modules | 6 | `server/index.js:102-110` |
| Unique HTTP endpoints | 50 | `server/index.js`, `server/*Routes.js` |
| Unique API endpoints | 45 | Same |
| GET endpoints | 25 | Same |
| POST endpoints | 18 | Same |
| PATCH endpoints | 4 | Same |
| DELETE endpoints | 2 | Same |
| PUT endpoints | 1 | Same |
| Tracked test files | 22 | `git ls-files '*test.js'` |
| Messaging platforms | 2 | `server/gmail/`, `server/whatsapp/` |
| Message indexes | 2 | `server/db.js:42-44` |
| Default pagination size | 20 | `server/inboxPagination.js:5` |
| Maximum pagination size | 100 | `server/inboxPagination.js:5` |
| Database connection pool | 10 | `server/db.js:15-19` |
| Database connection timeout | 10 seconds | `server/db.js:15-19` |
| Gmail sync interval | 2 minutes | `server/index.js:68` |
| Gmail fetch parameter | 50 | `server/index.js:71` |
| Gmail history | 30 days | `server/gmail/fetchMessages.js:32` |
| WhatsApp default history | 3 days | `server/config/env.js:61-65` |
| Matched-message polling | 4 seconds | `src/components/MatchedTab.tsx:181` |
| Inbox background refresh | 30 seconds | `src/components/InboxFeed.tsx:221` |
| Server signal cache TTL | 60 seconds | `server/agents/signalMatching.js:35` |
| Archive cleanup frequency | 4 hours | `server/index.js:90` |
| Archive retention cutoff | 4 days | `server/index.js:93` |
| Maximum JSON request size | 25 MB | `server/index.js:31` |
| Maximum PDF size | 20 MiB | `server/agents/parsePdfAttachment.js:15` |
| Voice command action branches | 7 | `server/agents/executeVoiceAction.js` |
| Frontend port | 3000 | `vite.config.ts` |
| Backend default port | 3001 | `server/config/env.js:21` |

### 8.3 Actual production build results

I built an isolated copy of revision `ef47ce4` using the locked dependency tree.

```powershell
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

| Build metric | Measured result |
|---|---:|
| Installed dependency packages | 558 |
| Transformed modules | 1,690 |
| Production build duration | 2.18 seconds |
| HTML | 0.66 kB |
| HTML gzip | 0.40 kB |
| JavaScript | 311.81 kB |
| JavaScript gzip | 89.58 kB |
| CSS | 70.00 kB |
| CSS gzip | 13.12 kB |
| Generated font assets | 5 |
| Total generated `dist` size | 458,884 bytes |

Sources: `package.json`, `package-lock.json`, `vite.config.ts`, generated production build output.

The 89.58 kB gzip result is particularly useful as a measurable frontend delivery metric. It does not establish a percentage performance improvement without a previous comparable build.

### 8.4 Missing performance metrics

| Metric | Current result |
|---|---|
| Lighthouse performance | NOT FOUND |
| Lighthouse accessibility | NOT FOUND |
| Lighthouse best practices | NOT FOUND |
| Lighthouse SEO | NOT FOUND |
| First Contentful Paint | NOT FOUND |
| Largest Contentful Paint | NOT FOUND |
| Cumulative Layout Shift | NOT FOUND |
| Interaction to Next Paint | NOT FOUND |
| Time to First Byte | NOT FOUND |
| API P50 response time | NOT FOUND |
| API P95 response time | NOT FOUND |
| Requests per second | NOT FOUND |
| Database query latency | NOT FOUND |
| Concurrent supported users | NOT FOUND |
| Monthly active users | NOT FOUND |
| Cache hit ratio | NOT FOUND |
| Production error rate | NOT FOUND |
| Production uptime | NOT FOUND |
| Test coverage percentage | NOT FOUND |

---

## 8.5 Metrics you can measure immediately

I created a standalone full-stack measurement script.

**[Download web-audit.py](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/web-audit.py)**

It uses Python's standard library and can calculate:

- Unique HTTP endpoints.
- HTTP method distribution.
- API-prefixed endpoint counts.
- Exported React component counts.
- Production build directory size.
- API response latency.

I verified its inventory mode against DailyEz. Its API latency mode requires the configured application backend and was not executed.

### Metric 1 — Endpoint and component counts

From the repository root:

```powershell
$audit = "..\audit-tools\web-audit.py"

python $audit
```

Verified output:

```text
Registrations 51
Unique endpoints 50
API endpoints 45
GET 25
POST 18
PUT 1
PATCH 4
DELETE 2
Components 18
```

The script counts static Express declarations and exported PascalCase React functions.

### Metric 2 — Bundle size

```powershell
npm ci
npm run build
```

For the exact total size:

```powershell
$files = Get-ChildItem dist -Recurse -File

[PSCustomObject]@{
    Files = $files.Count
    Bytes = ($files | Measure-Object Length -Sum).Sum
    SizeKiB = [math]::Round(
        ($files | Measure-Object Length -Sum).Sum / 1KB, 2
    )
}
```

To inspect generated bundles individually:

```powershell
Get-ChildItem dist/assets -File |
    Sort-Object Length -Descending |
    Select-Object Name, Length
```

The existing Vite build prints gzip measurements directly.

### Metric 3 — Lighthouse performance

Start the configured backend:

```powershell
npm run dev:server
```

In a second terminal:

```powershell
npm run build
npm run preview
```

In a third terminal:

```powershell
npx --yes lighthouse http://localhost:3000 `
  --output=html `
  --output=json `
  --output-path=./lighthouse-report `
  --chrome-flags="--headless"
```

Extract category scores:

```powershell
$report = Get-Content `
    ./lighthouse-report.report.json -Raw |
    ConvertFrom-Json

[PSCustomObject]@{
    Performance = $report.categories.performance.score * 100
    Accessibility = $report.categories.accessibility.score * 100
    BestPractices = $report.categories.'best-practices'.score * 100
    SEO = $report.categories.seo.score * 100
}
```

Measure the actual rendered application state. A disconnected or empty dashboard can produce materially different results from a populated inbox.

### Metric 4 — Core frontend performance metrics

Using the same Lighthouse JSON:

```powershell
[PSCustomObject]@{
    FCP = $report.audits.'first-contentful-paint'.displayValue
    LCP = $report.audits.'largest-contentful-paint'.displayValue
    CLS = $report.audits.'cumulative-layout-shift'.displayValue
    TBT = $report.audits.'total-blocking-time'.displayValue
    SpeedIndex = $report.audits.'speed-index'.displayValue
}
```

These are laboratory measurements. Real-user interaction latency and field Core Web Vitals require additional instrumentation.

### Metric 5 — API P50 and P95 response time

With the configured backend running:

```powershell
python $audit 3001
```

The script measures these read-only routes:

```text
GET /api/system/groq-budget
GET /api/messages/inbox?limit=20
```

It records the initial request and 30 sequential warm requests per endpoint, then reports P50 and P95 latency.

The two endpoints provide separate views of lightweight in-memory API performance and database-backed inbox retrieval.

Sources: `server/systemRoutes.js:9`, `server/messagesRoutes.js:50`.

### Metric 6 — API throughput

Against your local development backend, using a read-only endpoint:

```powershell
npx --yes autocannon `
  -c 5 `
  -d 15 `
  http://localhost:3001/api/system/groq-budget
```

For a database-backed endpoint:

```powershell
npx --yes autocannon `
  -c 5 `
  -d 15 `
  "http://localhost:3001/api/messages/inbox?limit=20"
```

Measure requests per second alongside response codes, latency and errors. Report the concurrency and duration with any resulting throughput claim.

### Metric 7 — Automated test inventory

```powershell
git ls-files '*test.js' |
    Measure-Object
```

Verified result: **22 test files**.

For the previously executed offline subset:

```powershell
$env:GROQ_API_KEY = "offline-test-placeholder"

node --test `
  server/tests/inboxPagination.test.js `
  server/tests/matchedEvents.test.js `
  server/tests/sourceIntent.test.js `
  server/tests/orchestrator.test.js `
  server/tests/verificationAgent.test.js `
  server/tests/extractionAgent.test.js `
  scripts/eval-triage.test.js
```

### Metric 8 — Test coverage

For coverage of the same selected tests:

```powershell
$env:GROQ_API_KEY = "offline-test-placeholder"

node --experimental-test-coverage --test `
  server/tests/inboxPagination.test.js `
  server/tests/matchedEvents.test.js `
  server/tests/sourceIntent.test.js `
  server/tests/orchestrator.test.js `
  server/tests/verificationAgent.test.js `
  server/tests/extractionAgent.test.js `
  scripts/eval-triage.test.js
```

This reports coverage for the selected test execution. Full-application coverage requires a complete test configuration, including frontend tests.

### Metric 9 — TypeScript quality

```powershell
npm run lint
```

Current verified result: **5 errors**.

To check the additional work required for strict mode:

```powershell
npx tsc --noEmit --strict
```

Strict-mode error count: **NOT FOUND**.

### Measurement priorities

| Priority | Measurement | Status |
|---|---|---|
| 1 | API and component counts | Verified |
| 2 | Bundle size | Verified |
| 3 | Build duration | Verified |
| 4 | Selected test results | Verified |
| 5 | TypeScript errors | Verified |
| 6 | Lighthouse scores | Requires running frontend |
| 7 | API latency | Requires configured backend |
| 8 | Throughput | Requires configured backend |
| 9 | Test coverage | Requires coverage execution |

---

## 9. Gaps versus a typical Full Stack Developer posting

The following recommendations reflect common full-stack engineering responsibilities and the current implementation.

| Priority | Gap | Existing foundation | Smallest meaningful fix |
|---|---|---|---|
| P0 | TypeScript correctness | `src/components/InboxFeed.tsx`, `QuickAlertButton.tsx` | Resolve the undefined reload function and align quick-alert fields with the shared Signal type. |
| P0 | Working CI | `.github/workflows/ci.yml` | Replace the Python template with npm installation, type checking, tests and a production build. |
| P0 | Duplicate endpoint | `server/authRoutes.js:169`, `server/whatsappRoutes.js:68` | Consolidate WhatsApp connection handling into one canonical registration. |
| P0 | Application authentication | `server/auth.js`, `server/authRoutes.js` | Introduce application session middleware and explicit authenticated-user identity. |
| P0 | Frontend testing | `src/components/` | Add component tests for the inbox, watchlist and authentication states. |
| P0 | End-to-end testing | Existing frontend and API flows | Add Playwright tests covering sign-in, signal creation, matching, archive and restore. |
| P1 | TypeScript strictness | `tsconfig.json` | Enable strict checks incrementally and type shared API payloads. |
| P1 | Responsive design | `src/features/dashboard/DashboardLayout.tsx` | Add mobile navigation, a collapsible watchlist drawer and small-screen layouts. |
| P1 | Frontend routing | Dashboard state-based navigation | Add URL-addressable routes with browser back and forward support. |
| P1 | Server-state management | `src/services/api.ts`, `InboxFeed.tsx` | Standardize request deduplication, stale data handling and cache invalidation. |
| P1 | Bundle optimization | Single generated application JS bundle | Lazy-load infrequently used dashboard tabs and voice features, then compare bundle measurements. |
| P1 | Input validation | Route-specific validation | Centralize request schemas and shared validation errors. |
| P1 | Database integrity | Existing MongoDB upserts | Define a canonical message identity and enforce it through an appropriate unique index after validating existing data. |
| P1 | Pagination robustness | `server/inboxPagination.js` | Include a stable secondary identifier in cursors for equal-timestamp messages. |
| P1 | Containerization | `package.json`, `.env.example` | Add a Dockerfile, health check and repeatable production startup configuration. |
| P1 | API documentation | `docs/API.md` | Add an OpenAPI contract and generated endpoint documentation. |
| P1 | Deployment | `PRE-DEPLOY-CHECKLIST.md` | Deploy the frontend and backend to a documented environment with health monitoring. |
| P2 | Distributed caching | Process-local caches | Introduce a shared cache when multiple backend instances are required. |
| P2 | Background processing | `server/index.js` | Introduce a persistent job queue with independent workers and retry history. |
| P2 | Observability | Existing console logging | Add request IDs, structured logs, latency metrics and error monitoring. |
| P2 | Accessibility | Existing ARIA attributes | Add keyboard-navigation checks and automated accessibility tests. |
| P2 | System design documentation | `docs/adr/`, `DECISIONS.md` | Document request flow, data ownership, failure handling and horizontal scaling strategy. |

---

# Final resume recommendation

### Project title

**DailyEz — Real-Time Unified Messaging and AI-Powered Productivity Platform**

### Technology stack

`React 19 · TypeScript · Node.js · Express.js · MongoDB · Tailwind CSS · Vite · OAuth2 · SSE · REST APIs · Groq · Gemini`

### Alternative compact project description

> Developed a full-stack messaging platform integrating Gmail and WhatsApp with real-time notifications, AI-powered message classification, voice commands, cursor-based pagination and automated background synchronization.

### Role suitability

| Target position | Current project fit |
|---|---|
| Full Stack Developer | Strong |
| MERN Stack Developer | Strong |
| Node.js Backend Developer | Strong |
| API Integration Developer | Strong |
| AI Full Stack Developer | Strong |
| React Developer | Strong |
| Frontend Engineer | Moderate |
| Cloud Engineer | Limited |
| DevOps Engineer | Limited |

## Comparison across your four resume versions

| Resume | DailyEz's strongest evidence |
|---|---|
| AI Engineer | Multi-agent orchestration, structured outputs, LLM verification and evaluation |
| AI/ML Engineer | NLP classification, feature extraction, neural inference and error analysis |
| ML Engineer | Inference pipelines, resource management, incremental processing and model serving |
| Full Stack Developer | React architecture, 45 API endpoints, MongoDB, OAuth2, real-time delivery and background processing |

**My assessment:** DailyEz is currently strongest as a combined **Full Stack Developer and AI Engineer project**. Those two roles make the fullest use of its implemented capabilities.

For the Full Stack Developer version, I would prioritize these five improvements:

1. Fix the 5 existing TypeScript errors.
2. Replace the Python CI template with a functioning Node.js workflow.
3. Add Playwright end-to-end tests for critical application workflows.
4. Improve mobile responsiveness and measure Lighthouse performance.
5. Deploy the application and collect real API latency and throughput measurements.

These improvements would provide stronger production-readiness evidence and give you measurable outcomes for your resume without requiring a new project.
