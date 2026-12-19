# DailyEz — ML Engineer & MLOps resume audit

## Resume bullets

- Engineered a message ingestion pipeline across Gmail and WhatsApp, combining event-driven processing with 2-minute scheduled synchronization and incremental evaluation to prevent redundant processing.
- Built a cascaded inference pipeline using GPT-OSS 20B for classification and GPT-OSS 120B for uncertain predictions, enforcing configurable per-model quotas of 1,000 daily requests.
- Developed a stratified evaluation pipeline covering 120 labeled message–signal pairs, enabling precision, recall, F1 and confidence-based error analysis across sender domains.
- Recovered 9 previously missed Gmail matches by replacing legacy keyword filtering and replaying 9 targeted false negatives, completing reevaluation with zero deferrals.

## Top 3 interview talking points

### 1. Building reliable ingestion and incremental inference pipelines

**Likely question:** How did you prevent duplicate processing and handle pipeline failures?

**Suggested answer**

> DailyEz ingests Gmail through scheduled synchronization and WhatsApp through event-driven processing. I implemented an in-flight synchronization guard, tracked previously evaluated signals and retained deferred evaluations for later processing. This allowed the application to process pending work while avoiding unnecessary repeated evaluations.

**Design tradeoffs**

| Decision | Benefit | Limitation |
|---|---|---|
| Scheduled Gmail processing | Predictable ingestion cadence | Introduces polling delay |
| Event-driven WhatsApp ingestion | Faster reaction to incoming data | Requires connection recovery |
| Incremental evaluation | Avoids repeated inference | Requires correct state tracking |
| In-memory synchronization guard | Simple implementation | Cannot coordinate multiple replicas |
| Deferred processing | Preserves pending work during quota exhaustion | Increases processing delay |

**Evidence:** `server/index.js:63-87`, `server/gmail/fetchMessages.js:264-292`, `server/agents/signalMatching.js:78-164`, `server/tests/syncOverlap.test.js`.

**Strong follow-up:** Explain how you would introduce distributed locks, durable work queues and idempotent job identifiers before scaling horizontally.

---

### 2. Optimizing inference cost through model routing

**Likely question:** How would you reduce inference costs while preserving model quality?

**Suggested answer**

> I separated message processing into deterministic matching, extraction, classification and conditional verification. Sender-specific requests can bypass LLM inference. Semantic requests use GPT-OSS 20B, while medium- and low-confidence results receive GPT-OSS 120B verification. Per-model daily budgets and request pacing control provider consumption.

**Design tradeoffs**

| Decision | Benefit | Limitation |
|---|---|---|
| Deterministic filtering | Avoids provider calls | Can discard relevant cases |
| Smaller classification model | Handles regular inference | May produce classification errors |
| Larger verification model | Adds a second review | Increases cost and latency |
| Confidence-based routing | Allocates additional inference selectively | Depends on confidence reliability |
| Daily quotas | Bounds request consumption | Can defer important messages |

**Evidence:** `server/agents/orchestrator.js:365-423`, `server/agents/groqBudget.js`, `server/config/env.js:30-46`.

**Strong follow-up:** Discuss benchmarking always-verify, never-verify and confidence-gated configurations on identical evaluation cases, comparing F1, P95 latency and cost per request.

---

### 3. Detecting model-quality regressions and correcting false negatives

**Likely question:** Describe a situation where a production optimization damaged prediction quality.

**Suggested answer**

> Historical keyword filtering excluded relevant messages before they reached semantic classification. The evaluation pipeline identified nine missed cases. I revised the handling of historical filter decisions and replayed those cases through the updated classifier. All nine were recovered with zero deferrals.

**Design tradeoffs**

- Aggressive filtering reduces provider consumption.
- Filtering too early can irreversibly remove relevant examples.
- Higher recall can increase processing cost.
- Replaying selected failures confirms those corrections but cannot establish global improvement.
- An independent holdout set is required before approving a broader model change.

**Evidence:** `DECISIONS.md:12-35`, `server/agents/signalMatching.js:78-108`, `scripts/eval-triage.js:175-249`.

**Strong follow-up:** Explain how you would introduce automated regression gates and shadow evaluation to detect quality degradation before releasing classifier changes.

---

## ATS keywords

| # | ATS keyword | Repository evidence |
|---:|---|---|
| 1 | Data Ingestion Pipelines | `server/gmail/fetchMessages.js`, `server/whatsapp/connection.js` |
| 2 | Data Preprocessing | `server/gmail/fetchMessages.js` |
| 3 | Feature Engineering | `server/agents/extractionAgent.js`, `matchSourceIntent.js` |
| 4 | Model Inference | `server/agents/orchestrator.js` |
| 5 | Model Serving | `server/voiceRoutes.js` |
| 6 | ONNX | `server/ttsKokoro.js:10` |
| 7 | Quantized Inference | `server/ttsKokoro.js:17` |
| 8 | Model Evaluation | `scripts/eval-triage.js` |
| 9 | Precision, Recall and F1-Score | `scripts/eval-triage.js:89-99` |
| 10 | REST APIs | `server/messagesRoutes.js`, `server/voiceRoutes.js` |
| 11 | MongoDB | `server/db.js` |
| 12 | Automated Regression Testing | `server/tests/multiAgentPipeline.test.js`, `scripts/eval-triage.test.js` |

These are established ATS terms describing capabilities verified in the implementation.

Avoid listing MLflow, Docker, Kubernetes, Airflow, Feast, Prometheus, Scikit-learn or PyTorch as DailyEz technologies until implemented.

---

## Audit details

The supporting files are linked from the original audit commit. To run the commands, save the linked scripts in an audit-tools folder beside your DailyEz checkout.

**Repository:** [charan270469/dailyez](https://github.com/charan270469/dailyez)  
**Audited revision:** [`ef47ce4`](https://github.com/charan270469/dailyez/commit/ef47ce4627b934154c7f214a797e08c2742f22f3)  
**Scope:** 145 tracked files, 5 commits and 22 test files.

This audit focuses on production ML engineering, inference infrastructure, reproducibility, reliability and MLOps.

I also created a standalone serving benchmark, ran two existing offline tests successfully and verified the deterministic inference benchmark. No repository files were modified.

---

## Executive assessment

| Competency | Evidence strength |
|---|---|
| Data ingestion pipelines | Strong |
| Data preprocessing | Strong |
| Feature engineering | Moderate |
| ML inference pipelines | Strong |
| Model serving | Strong |
| Inference optimization | Strong |
| Model evaluation | Moderate |
| Failure handling | Strong |
| Automated testing | Moderate |
| Configuration management | Strong |
| Production monitoring | Partial |
| Reproducibility | Partial |
| CI/CD | Weak |
| Model training | NOT FOUND |
| Experiment tracking | NOT FOUND |
| Model registry | NOT FOUND |
| Drift detection | NOT FOUND |
| Automated retraining | NOT FOUND |

**Best positioning:** DailyEz demonstrates production-oriented ML inference engineering, including scheduled ingestion, model routing, quantized inference, evaluation, resource management and failure recovery.

The most significant missing evidence is an end-to-end lifecycle for training, versioning, deploying and monitoring your own predictive models.

---

## Bullet sources

### Bullet verification

| Bullet | Repository evidence |
|---|---|
| 1 | `server/index.js:63-87`, `server/whatsapp/connection.js`, `server/agents/signalMatching.js:78-134` |
| 2 | `server/config/env.js:30-35`, `server/agents/orchestrator.js:365-423`, `server/agents/groqBudget.js:12-97` |
| 3 | `scripts/eval-triage.js:34-99,192-249`, `DECISIONS.md:12-28` |
| 4 | `DECISIONS.md:12-35`, commits [`debf5f5`](https://github.com/charan270469/dailyez/commit/debf5f5) and [`2f4284c`](https://github.com/charan270469/dailyez/commit/2f4284c) |

All four bullets are within the requested 28-word limit. The evaluation replay is a targeted result. The daily quota is a default configuration. Use ownership verbs only for contributions you personally implemented or directed.

---

## Evidence table

All paths are relative to the [audited repository revision](https://github.com/charan270469/dailyez/tree/ef47ce4627b934154c7f214a797e08c2742f22f3).

## 1. Data pipeline

### 1.1 Data ingestion

| Capability | File path | Proof |
|---|---|---|
| Scheduled data ingestion | `server/index.js:63-87` | Cron-based Gmail synchronization every 2 minutes. |
| Batch ingestion | `server/index.js:68-72` | Scheduled fetch requests up to 50 Gmail results. |
| Event-driven ingestion | `server/whatsapp/connection.js` | Receives and processes WhatsApp messages. |
| Incremental processing | `server/agents/signalMatching.js:78-134` | Identifies pending evaluations using previously evaluated signal IDs. |
| Overlap prevention | `server/gmail/fetchMessages.js:264-292` | In-flight guard prevents overlapping Gmail synchronization within the process. |
| Historical window | `server/gmail/fetchMessages.js:32-36` | Configures a 30-day Gmail history window. |
| WhatsApp history | `server/config/env.js:61-65` | Configurable history window defaulting to 3 days. |
| Persistent storage | `server/db.js` | MongoDB connection layer. |
| Database indexing | `server/db.js:30-46` | Compound source/timestamp and timestamp indexes. |
| Historical reprocessing | `server/gmail/fetchMessages.js:549-680` | Supports repeated signal evaluation against stored messages. |
| Data backfilling | `server/gmail/fetchMessages.js:680-738` | Supports backfilling stored spam flags. |
| Scheduled data cleanup | `server/index.js:89-100` | Runs every 4 hours and removes archived messages older than 4 days. |
| Ingestion regression tests | `server/tests/syncOverlap.test.js`, `whatsappIngestion.test.js`, `gmailFlow.test.js` | Dedicated synchronization and ingestion tests. |

### 1.2 Pipeline architecture

```text
       Scheduled Gmail ingestion       WhatsApp events
                   │                         │
                   └────────────┬────────────┘
                                ▼
                    Message preprocessing
                                │
                                ▼
                      Input normalization
                                │
                                ▼
                     Pending-work selection
                                │
                                ▼
                  Deterministic source filters
                                │
                                ▼
                   Quota and rate-limit gates
                                │
                                ▼
                     Feature extraction
                                │
                                ▼
                     Model classification
                                │
                                ▼
                    Conditional verification
                                │
                                ▼
                   MongoDB result persistence
                                │
                    ┌───────────┴───────────┐
                    ▼                       ▼
             Real-time delivery      Offline evaluation
```

Sources: `server/index.js`, `server/gmail/fetchMessages.js`, `server/whatsapp/connection.js`, `server/agents/orchestrator.js`, `server/agents/signalMatching.js`, `scripts/eval-triage.js`.

### 1.3 Validation and preprocessing

| Capability | File path | Proof |
|---|---|---|
| Base64URL decoding | `server/gmail/fetchMessages.js` — `decodeBodyData()` | Converts encoded Gmail payloads into UTF-8 text. |
| MIME parsing | `server/gmail/fetchMessages.js` — `collectTextParts()` | Recursively processes multipart message content. |
| HTML cleaning | `server/gmail/fetchMessages.js` — `stripHtml()` | Removes HTML tags, scripts, styles and comments. |
| Text normalization | `server/gmail/fetchMessages.js` — `normalizeWhitespace()` | Normalizes whitespace and line endings. |
| Missing-text fallback | `server/gmail/fetchMessages.js` — `extractBodyText()` | Prefers plain text and falls back to decoded HTML. |
| Domain validation | `server/agents/orchestrator.js:70-97` | Validates sender domain format and normalized labels. |
| PDF validation | `server/agents/parsePdfAttachment.js:89-103` | Checks the PDF signature and enforces a 20 MiB size limit. |
| Missing-value handling | `server/agents/extractionAgent.js:79-119` | Normalizes missing optional attributes into empty strings and arrays. |
| Input-size constraints | `server/config/env.js:42-44` | Configures 4,000-character limits for classification-related inputs. |
| Response schema validation | `server/agents/matchSignal.js:33-61,176-180` | Enforces strict JSON Schema for model-generated classifications. |
| Verification validation | `server/agents/verificationAgent.js:89-129` | Validates the verifier response structure. |
| Configuration validation | `server/config/env.js:73-81`, `server/index.js:16` | Checks required environment variables during startup. |

These are meaningful data-quality controls. A dedicated dataset expectation framework such as Great Expectations or Pandera is NOT FOUND.

### 1.4 Feature engineering

| Feature | File path | Proof |
|---|---|---|
| Sender domain | `server/agents/matchSourceIntent.js:17-28` | Uses domain-derived signals for classification. |
| Sender display name | `server/agents/matchSourceIntent.js:17-28` | Compares normalized sender names against target entities. |
| Domain keywords | `server/agents/matchSourceIntent.js:17-35` | Extracts organization keywords for deterministic matching. |
| Third-party domain indicators | `server/agents/matchSourceIntent.js:28-35` | Applies a known third-party domain veto. |
| Message topics | `server/agents/matchSignal.js:80-127` | Interprets semantic message purpose and monitoring intent. |
| Dates and monetary amounts | `server/agents/extractionAgent.js:79-119` | Generates structured temporal and financial attributes. |
| Named entities | `server/agents/extractionAgent.js:79-119` | Extracts companies, roles and people. |
| Attachment-derived features | `server/agents/orchestrator.js:109-128` | Adds PDF-derived context according to per-signal configuration. |
| Historical sender features | `server/agents/senderMemory.js:1-13` | Stores message, match and dismissal counts and timestamps. |
| Negative constraints | `server/agents/matchSignal.js:69-70` | Incorporates user exclusions into classification. |

The sender-memory implementation currently documents storage and write behavior. Its active use as an online inference feature is NOT FOUND.

### 1.5 Reproducibility

| Capability | Status | Evidence |
|---|---|---|
| Source version control | Present | Git commit history |
| Dependency locking | Present | `package-lock.json` |
| Environment configuration | Present | `.env.example`, `server/config/env.js` |
| Configurable model selection | Present | `server/config/env.js:30-35` |
| Configurable inference parameters | Present | `server/config/env.js:36-46` |
| Architecture decision records | Present | `DECISIONS.md`, `docs/adr/` |
| Deterministic evaluation fixtures | Present | `scripts/eval-triage.test.js` |
| Training random seeds | NOT FOUND | Repository-wide review |
| Dataset versioning | NOT FOUND | `.gitignore:35-36`, `scripts/eval-triage.js` |
| Model artifact checksums | NOT FOUND | `server/ttsKokoro.js`, `package.json` |
| Model registry | NOT FOUND | Repository-wide review |
| Reproducible training environment | NOT FOUND | Repository-wide review |
| Prompt version recorded per prediction | NOT FOUND | `server/agents/signalMatching.js:164-181` |
| Immutable evaluation snapshots | NOT FOUND | `.gitignore:35-36` |

Configurable model names and locked JavaScript dependencies support application reproducibility. Reproducing a historical inference result remains difficult because saved evaluations lack complete model, prompt and dataset lineage.

### 1.6 Train/test integrity

| Capability | File path | Proof |
|---|---|---|
| Stratified evaluation sampling | `scripts/eval-triage.js:34-81` | Balances evaluation selection across signals and sender domains. |
| Duplicate prevention | `scripts/eval-triage.js:60-81` | Tracks selected message IDs. |
| Minimum signal diversity | `scripts/eval-triage.js:43-49` | Requires at least 2 signals. |
| Minimum sender diversity | `scripts/eval-triage.js:43-49` | Requires at least 2 sender domains. |
| Label compatibility checks | `scripts/eval-triage.test.js` | Validates consistency between system verdicts and assigned labels. |
| Independent test set | NOT FOUND | No tracked holdout dataset. |
| Train/validation/test split | NOT FOUND | No training implementation. |
| Cross-validation | NOT FOUND | No training implementation. |
| Temporal split | NOT FOUND | `scripts/eval-triage.js` |
| Training-serving skew checks | NOT FOUND | Repository-wide review |

**Important evaluation limitation:** The exported labeling records expose model predictions, reasoning and confidence. This creates potential annotation bias. The historical sample was also used to investigate and improve classification failures.

Sources: `scripts/eval-triage.js:254-280`, `DECISIONS.md:4-35`.

---

## 2. Training and model selection

### 2.1 Implemented models

| Algorithm or model | File path | Production responsibility |
|---|---|---|
| Rule-based classification | `server/agents/matchSourceIntent.js` | Resolves sender-specific monitoring requests. |
| Domain blocklist | `server/agents/orchestrator.js:97-138` | Rejects eligible messages before inference. |
| GPT-OSS 20B | `server/config/env.js:30-33` | Extraction, classification and voice routing. |
| GPT-OSS 120B | `server/config/env.js:31-35` | Verification, summarization and general answers. |
| Gemini 2.0 Flash Lite | `server/agents/parsePdfAttachment.js:11` | PDF interpretation. |
| Whisper Large V3 Turbo | `server/voiceRoutes.js:14` | Speech recognition. |
| Kokoro 82M ONNX | `server/ttsKokoro.js:10-17` | Local neural speech synthesis. |
| Cascaded inference | `server/agents/orchestrator.js:365-423` | Conditional execution of specialized inference stages. |
| Quantized CPU inference | `server/ttsKokoro.js:17` | Loads the q8 Kokoro model on CPU. |

### 2.2 Model-selection logic

| Decision | Documented rationale | Source |
|---|---|---|
| Deterministic source matching | Avoids model calls for resolvable sender intents. | `server/agents/orchestrator.js:1-24` |
| GPT-OSS extraction | Earlier Llama defaults produced provider errors. The replacement aligned extraction with the existing GPT-OSS pipeline. | `DECISIONS.md:665-667` |
| Separate verification model | Reviews uncertain classification outcomes through an additional inference stage. | `DECISIONS.md:678-698` |
| Confidence-gated verification | Avoids additional verifier calls on high-confidence predictions. | `server/agents/orchestrator.js:398-423` |
| Low reasoning effort | Controls reasoning token usage and preserves structured-response capacity. | `DECISIONS.md:765-768` |
| Removal of keyword gating | Historical keyword filtering caused missed relevant messages. | `DECISIONS.md:12-35` |
| Quantized local TTS | Supports CPU-based neural inference without requiring a GPU. | `server/ttsKokoro.js:1-17` |

The evidence supports model selection through engineering constraints, observed errors and provider compatibility. Formal comparative model-selection experiments are NOT FOUND.

### 2.3 Training capabilities

| Technique | Repository evidence |
|---|---|
| Supervised model training | NOT FOUND |
| Classical ML classifier training | NOT FOUND |
| Neural network training | NOT FOUND |
| Transfer learning implementation | NOT FOUND |
| Fine-tuning | NOT FOUND |
| LoRA or QLoRA | NOT FOUND |
| Grid search | NOT FOUND |
| Randomized search | NOT FOUND |
| Bayesian optimization | NOT FOUND |
| Hyperparameter optimization framework | NOT FOUND |
| Class weighting | NOT FOUND |
| Oversampling or undersampling | NOT FOUND |
| SMOTE | NOT FOUND |
| Loss function | NOT FOUND |
| Optimizer | NOT FOUND |
| Training epochs | NOT FOUND |
| Early stopping | NOT FOUND |
| Training checkpoints | NOT FOUND |
| Voting ensemble | NOT FOUND |
| Bagging, boosting or stacking | NOT FOUND |

Evidence reviewed: repository source tree, `package.json`, `package-lock.json`, `server/agents/`, `scripts/` and documentation.

The implemented inference cascade is technically distinct from a trained statistical ensemble.

### 2.4 Evaluation metrics and business relevance

| Metric | Implementation | Why it fits DailyEz |
|---|---|---|
| Precision | `scripts/eval-triage.js:89-91` | Measures how frequently surfaced alerts are genuinely relevant. |
| Recall | `scripts/eval-triage.js:92-94` | Measures how many relevant messages the system successfully captures. |
| F1-score | `scripts/eval-triage.js:95-99` | Summarizes the balance between missed and incorrectly surfaced messages. |
| Confusion matrix | `scripts/eval-triage.js:222-223` | Separates false alerts from missed opportunities. |
| Confidence breakdown | `scripts/eval-triage.js:192-229` | Supports investigation of errors across confidence categories. |
| Prefilter error attribution | `scripts/eval-triage.js:195-198` | Reveals whether deterministic filters discard relevant messages. |

The classifier explicitly prioritizes precision over recall.

Source: `server/agents/matchSignal.js:76`.

That objective is consistent with reducing irrelevant alerts. The documented false-negative investigation illustrates the corresponding risk of missing important notifications.

---

## 3. Explainability, fairness and validation

### 3.1 Existing explainability

| Capability | File path | Proof |
|---|---|---|
| Prediction reasoning | `server/agents/matchSignal.js:127,198-231` | Generates a natural-language justification for classification decisions. |
| Confidence indicators | `server/agents/matchSignal.js:211-220` | Returns high, medium or low confidence. |
| Verification reasoning | `server/agents/verificationAgent.js:82-129` | Produces an explanation for confirming or overturning a decision. |
| Decision-path logging | `server/agents/orchestrator.js:491-494` | Records execution path, signal and outcome. |
| Prediction persistence | `server/agents/signalMatching.js:164-181` | Stores verdict, reasoning, confidence, evaluation path and timestamp. |
| False-positive analysis | `scripts/eval-triage.js:175-249` | Reports incorrect positive predictions. |
| False-negative analysis | `scripts/eval-triage.js:175-249` | Reports missed relevant messages. |
| Regression investigation | `server/tests/multiAgentPipeline.test.js:1-13` | Documents a false-positive failure involving unrelated senders with similar vocabulary. |
| Error-driven prompt revision | `DECISIONS.md:4-11` | Documents a false-positive investigation and targeted prompt improvement. |

### 3.2 Threshold selection

The routing logic implements a categorical threshold.

```text
High confidence       → Accept initial result
Medium confidence     → Request verification
Low confidence        → Request verification
Verifier unavailable  → Retain initial result
```

Source: `server/agents/orchestrator.js:398-423`.

| Capability | Finding |
|---|---|
| Confidence-based decision routing | Present |
| Numerical probability threshold | NOT FOUND |
| Threshold optimization using validation data | NOT FOUND |
| ROC-based threshold selection | NOT FOUND |
| Precision-recall curve optimization | NOT FOUND |
| Probability calibration | NOT FOUND |
| Expected calibration error | NOT FOUND |

### 3.3 Fairness and interpretable ML

| Technique | Finding |
|---|---|
| SHAP | NOT FOUND |
| LIME | NOT FOUND |
| Permutation feature importance | NOT FOUND |
| Feature attribution | NOT FOUND |
| Fairness-specific evaluation | NOT FOUND |
| Demographic parity | NOT FOUND |
| Equalized odds | NOT FOUND |
| Subgroup performance reports | NOT FOUND |
| Language-specific performance analysis | NOT FOUND |
| Statistical confidence intervals | NOT FOUND |

Two particularly relevant fairness and coverage questions for this project are whether messages from unfamiliar domains receive systematically different outcomes and whether Gmail and WhatsApp classification quality differs.

The current evaluation export is Gmail-specific. `scripts/eval-triage.js:300-308`.

---

## 4. Model serving

### 4.1 Model serialization and loading

| Capability | File path | Proof |
|---|---|---|
| ONNX model integration | `server/ttsKokoro.js:10` | References `onnx-community/Kokoro-82M-v1.0-ONNX`. |
| Quantized model loading | `server/ttsKokoro.js:17` | Uses `dtype: 'q8'`. |
| CPU inference | `server/ttsKokoro.js:17` | Explicitly selects the CPU device. |
| Lazy initialization | `server/ttsKokoro.js:12-24` | Loads the model when synthesis is first requested. |
| Singleton model caching | `server/ttsKokoro.js:7-24` | Shares one loading promise across requests. |
| Failed-load recovery | `server/ttsKokoro.js:19-21` | Clears the failed initialization state for subsequent retries. |
| Serialized model execution | `server/ttsKokoro.js:26-34` | Queues synthesis operations through a shared promise chain. |
| Output serialization | `server/ttsKokoro.js:29-32`, `server/voiceRoutes.js:186-193` | Produces WAV audio and returns Base64-encoded responses. |

The code loads an existing serialized ONNX model. An implementation exporting trained weights into ONNX, Pickle, Joblib or TorchScript is NOT FOUND.

### 4.2 Inference APIs

| Endpoint | Purpose | File path |
|---|---|---|
| `POST /api/voice/transcribe` | Speech recognition | `server/voiceRoutes.js:107-129` |
| `POST /api/voice/command` | Intent classification and action execution | `server/voiceRoutes.js:143-174` |
| `POST /api/voice/synthesize` | Neural speech synthesis | `server/voiceRoutes.js:176-194` |
| `POST /api/gmail/fetch` | Data ingestion | `server/messagesRoutes.js:169` |
| `POST /api/messages/recheck` | Historical inference | `server/messagesRoutes.js:202` |
| `POST /api/messages/backfill-spam` | Historical data processing | `server/messagesRoutes.js:217` |
| `POST /api/signals` | Classification criteria creation | `server/signalsRoutes.js:46` |
| `POST /api/signals/quick-alert` | Deterministic alert creation | `server/signalsRoutes.js:106` |
| `GET /api/messages/matched-stream` | Real-time result delivery | `server/messagesRoutes.js:15` |
| `GET /api/system/groq-budget` | Inference usage monitoring | `server/systemRoutes.js:9` |
| `GET /api/system/gemini-budget` | Provider usage monitoring | `server/systemRoutes.js:15` |

### 4.3 Batch and real-time inference

| Execution mode | Implementation | Evidence |
|---|---|---|
| Scheduled batch ingestion | Gmail synchronization every 2 minutes | `server/index.js:63-87` |
| Event-driven processing | Incoming WhatsApp messages | `server/whatsapp/connection.js` |
| Historical batch reprocessing | Rechecks stored messages against signals | `server/gmail/fetchMessages.js:549-680` |
| Interactive inference | Voice commands and speech synthesis | `server/voiceRoutes.js` |
| Streaming result delivery | SSE message-match notifications | `server/messagesRoutes.js:13-16` |
| Sequential prediction | Awaited processing of individual signals | `server/agents/signalMatching.js:155-157` |
| Vectorized batch inference | NOT FOUND | Repository-wide review |
| Dynamic request batching | NOT FOUND | Repository-wide review |

### 4.4 Latency handling and scaling

| Capability | File path | Proof |
|---|---|---|
| Model reuse | `server/ttsKokoro.js:12-24` | Reuses initialized model state. |
| Signal cache | `server/agents/signalMatching.js:32-58` | Caches active signals for 60 seconds. |
| Conditional inference | `server/agents/orchestrator.js:398-423` | Skips unnecessary verifier execution for high-confidence decisions. |
| Request pacing | `server/agents/orchestrator.js:149-200` | Shared rolling-window limiter for matcher and verification calls. |
| Inference budget | `server/agents/groqBudget.js:12-97` | Configurable daily limits by model. |
| Deferred evaluation | `server/agents/orchestrator.js:382-390` | Leaves quota-exhausted evaluations pending. |
| HTTP 429 handling | `server/agents/signalMatching.js:198-204` | Avoids immediate repeated classification requests. |
| Database connection pooling | `server/db.js:8-25` | Configures a maximum connection pool of 10. |
| Database timeout handling | `server/db.js:8-25` | Configures 10-second selection and connection timeouts. |
| Browser speech synthesis | `src/components/VoiceAgentChat.tsx:317-330` | Uses browser speech synthesis for immediate replies. |

### Scaling limitations

The repository explicitly identifies the Groq budget system as single-process and in-memory.

Source: `server/agents/groqBudget.js:1-9`.

Multiple backend replicas would maintain separate counters. The Gmail synchronization guard and active-signal cache are also process-local.

Sources: `server/gmail/fetchMessages.js:264-292`, `server/agents/signalMatching.js:32-58`.

| Scaling capability | Finding |
|---|---|
| Distributed model-serving queue | NOT FOUND |
| Distributed rate limiter | NOT FOUND |
| Shared Redis cache | NOT FOUND |
| Horizontal autoscaling | NOT FOUND |
| GPU worker pool | NOT FOUND |
| Load-balancing configuration | NOT FOUND |
| Kubernetes deployment | NOT FOUND |
| Production load-test results | NOT FOUND |

---

## 5. MLOps

### 5.1 Existing MLOps capabilities

| Capability | File path | Proof |
|---|---|---|
| Source control | Git history | Tracks application and classification changes. |
| Dependency version locking | `package-lock.json` | Records resolved JavaScript dependency versions. |
| Environment management | `server/config/env.js`, `.env.example` | Centralizes configurable model and provider settings. |
| Evaluation pipeline | `scripts/eval-triage.js` | Exports stored decisions, accepts labels and scores predictions. |
| Evaluation tests | `scripts/eval-triage.test.js` | Checks scoring and sampling behavior. |
| Scheduled processing | `server/index.js:63-100` | Cron-based ingestion and data maintenance. |
| Model usage tracking | `server/agents/groqBudget.js` | Records model-specific request counts. |
| Token monitoring | `server/agents/matchSignal.js:189-196` | Logs prompt, completion, reasoning and total token consumption. |
| Extraction monitoring | `server/agents/extractionAgent.js:148` | Logs extraction token usage. |
| Verification monitoring | `server/agents/verificationAgent.js:156` | Logs verification token usage. |
| Provider usage endpoints | `server/systemRoutes.js:9-15` | Exposes Groq and Gemini budget status. |
| Prediction logging | `server/agents/signalMatching.js:164-181` | Persists prediction details and evaluation timestamps. |
| Regression testing | `server/tests/multiAgentPipeline.test.js` | Tests a documented false-positive failure pattern. |
| Engineering decision tracking | `DECISIONS.md` | Records model-selection rationale and changes arising from observed failures. |
| Deployment preparation | `PRE-DEPLOY-CHECKLIST.md` | Contains deployment preparation documentation. |

### 5.2 Experiment tracking

| Capability | Finding |
|---|---|
| MLflow | NOT FOUND |
| Weights & Biases | NOT FOUND |
| TensorBoard | NOT FOUND |
| DVC | NOT FOUND |
| Experiment IDs | NOT FOUND |
| Experiment artifact storage | NOT FOUND |
| Automated model comparison | NOT FOUND |
| Dataset fingerprints | NOT FOUND |
| Model registry | NOT FOUND |

`DECISIONS.md` is useful manual engineering documentation. A structured experiment-tracking system is absent.

### 5.3 CI/CD

The repository contains `.github/workflows/ci.yml`.

Its actual configuration includes:

- GitHub Actions triggers for pushes and pull requests to `main`.
- Ubuntu execution.
- Python 3.11.
- Pip installation.
- Ruff.
- Black.
- Pytest.
- Optional secret scanning, disabled by default.

However, `package.json` defines a Node.js, React and TypeScript application.

| CI/CD capability | Finding |
|---|---|
| GitHub Actions workflow file | Present |
| Node.js dependency installation in CI | NOT FOUND |
| Automated Node.js tests in CI | NOT FOUND |
| Model evaluation regression gate | NOT FOUND |
| Automated model packaging | NOT FOUND |
| Continuous deployment | NOT FOUND |
| Dockerfile | NOT FOUND |
| Docker Compose | NOT FOUND |
| Deployment rollback | NOT FOUND |

**Resume implication:** Do not claim that you implemented an operational ML CI/CD pipeline using the current workflow.

### 5.4 Monitoring, drift and retraining

| Monitoring capability | Status | Evidence |
|---|---|---|
| Provider call monitoring | Present | `server/agents/groqBudget.js` |
| Daily budget monitoring | Present | `server/agents/geminiBudget.js` |
| Token usage monitoring | Present | `server/agents/matchSignal.js:189-196` |
| Prediction-level records | Present | `server/agents/signalMatching.js:164-181` |
| Confidence logging | Present | `server/agents/signalMatching.js:164-181` |
| Error logging | Present | `server/agents/verificationAgent.js:150-162` |
| Prefilter monitoring | Present | `server/agents/orchestrator.js:491-494` |
| Data drift detection | NOT FOUND | Repository-wide review |
| Concept drift detection | NOT FOUND | Repository-wide review |
| Prediction distribution monitoring | NOT FOUND | Repository-wide review |
| Automated quality alerts | NOT FOUND | Repository-wide review |
| Prometheus | NOT FOUND | Dependency and source review |
| Grafana | NOT FOUND | Repository-wide review |
| Distributed tracing | NOT FOUND | Repository-wide review |
| Automated retraining | NOT FOUND | Repository-wide review |
| Champion–challenger deployment | NOT FOUND | Repository-wide review |
| A/B testing | NOT FOUND | Repository-wide review |

The word *drift* appears in `server/tests/multiAgentPipeline.test.js`, where it describes a specific semantic misclassification regression. This is different from statistical production data-drift monitoring.

### Important production observations

1. **The inference counter has limited granularity.** `server/agents/signalMatching.js:163` increments `llmCalls` once per classification path. One path can contain extraction, classification and verification requests. Provider-level usage should be measured separately.

2. **The shared rate limiter does not cover extraction.** `server/agents/orchestrator.js:390-395` explicitly records this limitation.

3. **Budget persistence is process-local.** `server/agents/groqBudget.js:1-9` documents restart and multi-process limitations.

4. **Some logs contain extracted message information.** `server/agents/extractionAgent.js:158` serializes extracted facts into logs. Production logging should minimize sensitive message content.

These are useful interview topics because they demonstrate awareness of production reliability and observability limitations.

---

## 6. Code quality

### 6.1 Engineering structure

| Capability | File path | Proof |
|---|---|---|
| Modular inference implementation | `server/agents/` | Separate extraction, classification, verification, retrieval and routing modules. |
| Central orchestration | `server/agents/orchestrator.js` | Coordinates model operations and deterministic routes. |
| Shared inference entry point | `server/agents/signalMatching.js` | Common processing interface for message evaluation. |
| Dedicated database layer | `server/db.js` | Centralizes connection management. |
| Central configuration | `server/config/env.js` | Environment-driven application parameters. |
| Modular API routes | `server/messagesRoutes.js`, `signalsRoutes.js`, `voiceRoutes.js` | Separates API responsibilities. |
| Typed frontend | `src/types.ts`, `tsconfig.json` | TypeScript type definitions and compiler configuration. |
| Backend type documentation | `server/agents/extractionAgent.js`, `verificationAgent.js` | JSDoc parameter and return-type documentation. |
| Static type-check command | `package.json:13` | `tsc --noEmit`. |
| Architecture documentation | `docs/adr/`, `DECISIONS.md`, `memory-bank/architecture.md` | Documents system architecture and decisions. |

Strict TypeScript compilation and comprehensive static type checking for the JavaScript inference backend are NOT FOUND in `tsconfig.json`.

### 6.2 Automated testing

The repository contains **22 tracked files matching `*test.js`**.

| Test area | File paths |
|---|---|
| Evaluation metrics | `scripts/eval-triage.test.js` |
| Inference pipeline | `server/tests/multiAgentPipeline.test.js`, `orchestrator.test.js` |
| Information extraction | `server/tests/extractionAgent.test.js` |
| Model verification | `server/tests/verificationAgent.test.js` |
| Provider budgets | `server/tests/groqBudget.test.js`, `geminiBudget.test.js` |
| Text preprocessing | `server/tests/extractBodyText.test.js` |
| PDF processing | `server/tests/parsePdf.test.js` |
| Sender matching | `server/tests/sourceIntent.test.js`, `quickAlertMatcher.test.js` |
| Historical features | `server/tests/senderMemory.test.js` |
| Exclusion logic | `server/tests/signalExclusions.test.js` |
| Gmail ingestion | `server/tests/gmailFlow.test.js`, `gmailWindow.test.js`, `syncOverlap.test.js` |
| WhatsApp ingestion | `server/tests/whatsappIngestion.test.js` |
| Data backfill | `server/tests/spamBackfill.test.js` |
| Pagination | `server/tests/inboxPagination.test.js` |
| Real-time delivery | `server/tests/matchedEvents.test.js` |
| Account isolation | `server/agents/accountGuard.test.js` |
| Disconnection cleanup | `server/agents/disconnectPurge.test.js` |

### Tests I executed

```powershell
node --test server/tests/inboxPagination.test.js server/tests/matchedEvents.test.js
```

| Result | Observed value |
|---|---:|
| Test files executed | 2 |
| Passed | 2 |
| Failed | 0 |
| Skipped | 0 |

Both selected offline tests passed during this audit.

Full test-suite pass rate, test coverage percentage and production model correctness remain **NOT FOUND**.

---

## 7. Metrics

### 7.1 Complete numerical inventory

The full numeric extraction from the audited repository is available here:

- [All current repository numbers — CSV](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/numbers.csv)
- [All five commit snapshots — ZIP](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/history-numbers.zip)

The inventory includes file paths, line numbers, columns and numeric literals. It also contains dependency versions, dates, configuration constants and test values.

### 7.2 Resume-relevant engineering numbers

| Metric | Verified number | File path |
|---|---:|---|
| Message platforms | 2 | `server/index.js`, `server/whatsapp/connection.js` |
| Scheduled Gmail synchronization interval | 2 minutes | `server/index.js:68` |
| Scheduled Gmail fetch parameter | 50 messages | `server/index.js:71` |
| Gmail history window | 30 days | `server/gmail/fetchMessages.js:32` |
| WhatsApp default history window | 3 days | `server/config/env.js:61-65` |
| Archive cleanup interval | 4 hours | `server/index.js:90` |
| Archived-message retention before cleanup | 4 days | `server/index.js:93` |
| Signal cache TTL | 60 seconds | `server/agents/signalMatching.js:35` |
| Default matcher rate limit | 4 RPM | `server/config/env.js:46` |
| Limiter rolling window | 60 seconds | `server/agents/orchestrator.js:152` |
| Default Groq daily budget | 1,000 calls/model | `server/agents/groqBudget.js:12` |
| Groq warning threshold | 80% | `server/agents/groqBudget.js:13` |
| Gemini monitoring threshold | 1,500 calls | `server/config/env.js:57` |
| Maximum database pool size | 10 | `server/db.js:15-19` |
| Database connection timeout | 10,000 ms | `server/db.js:15-19` |
| Maximum PDF input | 20 MiB | `server/agents/parsePdfAttachment.js:15` |
| Express JSON payload limit | 25 MB | `server/index.js:31` |
| TTS maximum input | 1,000 characters | `server/voiceRoutes.js:185` |
| Quantized TTS model | 82M, q8 | `server/ttsKokoro.js:10-17` |
| Classification model | 20B | `server/config/env.js:30` |
| Verification model | 120B | `server/config/env.js:31` |
| Agent input limit | 4,000 characters | `server/config/env.js:42-44` |
| Classification output budget | 800 tokens | `server/config/env.js:36` |
| Summarization output budget | 1,024 tokens | `server/config/env.js:40` |
| Confidence categories | 3 | `scripts/eval-triage.js:12` |
| Tracked test files | 22 | `git ls-files '*test.js'` |

### 7.3 Verified model evaluation results

| Metric | Result | Source |
|---|---:|---|
| Historical labeled evaluation sample | 120 pairs | `DECISIONS.md:12-28` |
| False negatives replayed | 9 | `DECISIONS.md:12-19` |
| Recovered true positives | 9 | `DECISIONS.md:12-19` |
| Replay deferrals | 0 | `DECISIONS.md:12-19` |
| Legacy verdicts outside replay scope | 105 | `DECISIONS.md:12-19` |
| Structured-response smoke-test calls | 2 | `DECISIONS.md:766` |
| Successfully parsed smoke-test responses | 2 | `DECISIONS.md:766` |
| Observed reasoning tokens | 44–45 | `DECISIONS.md:766` |
| Observed completion tokens | Approximately 155–179 | `DECISIONS.md:766` |
| Observed prompt tokens | Approximately 1,490 | `DECISIONS.md:766` |

The repository also contains synthetic evaluation assertions of 0.5 precision, 0.5 recall and 0.5 F1 in `scripts/eval-triage.test.js`. Those values validate the scorer and must be excluded from model-performance claims.

### 7.4 Missing production metrics

| Metric | Verified repository result |
|---|---|
| Overall classification accuracy | NOT FOUND |
| Overall precision | NOT FOUND |
| Overall recall | NOT FOUND |
| Overall F1 | NOT FOUND |
| ROC-AUC | NOT FOUND |
| Production P50 inference latency | NOT FOUND |
| Production P95 inference latency | NOT FOUND |
| Production throughput | NOT FOUND |
| Peak model memory | NOT FOUND |
| Model artifact size | NOT FOUND |
| Training time | NOT FOUND |
| Inference cost savings | NOT FOUND |
| Production request volume | NOT FOUND |
| Data drift score | NOT FOUND |
| Model degradation rate | NOT FOUND |
| Deployment uptime | NOT FOUND |
| CI test coverage | NOT FOUND |

---

## 7.5 Measurable-now metrics and exact scripts

I prepared three standalone measurement utilities outside the repository.

| Download | Measures |
|---|---|
| **[ML serving benchmark — Node.js](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/serving-bench.mjs)** | P50, P95, throughput, process memory and first-call latency |
| [ML evaluation benchmark — Python](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/aiml_metrics.py) | Classification metrics, HTTP inference latency, speech throughput and model size |
| [LLM benchmark — Node.js](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/measure.mjs) | Model calls, token usage, classification latency, cost estimates and retrieval Hit@1 |

Run these commands from the root of your configured DailyEz checkout.

```powershell
$folder = "..\audit-tools"

$serve = Join-Path $folder "serving-bench.mjs"
$metrics = Join-Path $folder "aiml_metrics.py"
$llm = Join-Path $folder "measure.mjs"
```

### Metric 1 — P50 and P95 neural inference latency

```powershell
node $serve tts 30
```

This directly invokes the repository's `synthesizeKokoro()` function.

It measures one initial request followed by 30 warm requests.

| Output | Interpretation |
|---|---|
| `firstMs` | Initial inference duration |
| `p50Ms` | Median warm inference latency |
| `p95Ms` | Warm latency at the 95th percentile |
| `serialCallsPerSec` | Sequential inference throughput |
| `warmStartMiB` | Process memory after initialization |
| `processLifetimePeakRssMiB` | Peak process resident memory |

Source: `server/ttsKokoro.js:10-34`.

The first execution may download the pretrained model. A model download should be excluded from steady-state inference measurements.

### Metric 2 — HTTP serving latency and throughput

Start the application:

```powershell
npm run dev:server
```

In another terminal:

```powershell
python $metrics tts --runs 30
```

The script calls the actual API endpoint:

```text
POST /api/voice/synthesize
```

It measures first-request latency, median response latency, P95 latency, sequential requests per second and speech-generation real-time factor.

\[
Throughput=\frac{\text{Successful requests}}{\text{Elapsed seconds}}
\]

\[
RTF=\frac{\text{Inference duration}}{\text{Generated audio duration}}
\]

Source: `server/voiceRoutes.js:176-194`.

The HTTP benchmark measures serialized requests. A separate concurrent load test would be required to establish saturation throughput.

### Metric 3 — Memory consumption

```powershell
node $serve tts 30
```

Use the recorded memory fields to calculate the process memory change associated with initialization.

\[
\Delta RSS=RSS_{warm}-RSS_{initial}
\]

For a running Node.js backend, inspect current process memory:

```powershell
Get-Process -Name node |
    Select-Object Id, ProcessName,
    @{Name="WorkingSetMiB";Expression={
        [math]::Round($_.WorkingSet64 / 1MB, 2)
    }},
    @{Name="PeakWorkingSetMiB";Expression={
        [math]::Round($_.PeakWorkingSet64 / 1MB, 2)
    }}
```

These measurements include runtime and application memory. They are not isolated model-weight measurements.

### Metric 4 — Deterministic inference benchmark

```powershell
node $serve rules 1000
```

I ran this benchmark successfully during the audit.

| Metric | Observed local result |
|---|---:|
| Warm iterations | 1,000 |
| P50 latency | 0.0011 ms |
| P95 latency | 0.0035 ms |
| Sequential throughput | Approximately 379,348 calls/sec |
| Initial process RSS | 34.69 MiB |
| Peak process RSS | 38.20 MiB |

**Scope:** One repeated synthetic sender-matching case, in-process, using Node.js v26.14.0 on Windows.

Source function: `server/agents/matchSourceIntent.js:8-45`.

These are newly measured local microbenchmark results. They exclude database access, network requests, LLM inference, HTTP serialization and real message diversity. I would not use them as end-to-end production resume metrics.

### Metric 5 — Classification quality

If the historical labeled evaluation file is available:

```powershell
python $metrics score eval-labels.json
```

Or use the existing repository scorer:

```powershell
node scripts/eval-triage.js score `
    --input eval-labels.json `
    --out eval-results.md
```

The Python script additionally calculates:

- Accuracy.
- Positive-class precision, recall and F1.
- Negative-class precision, recall and F1.
- Macro F1.
- Per-class support.
- Accuracy by confidence category.
- Confusion matrix counts.

If labels are unavailable:

```powershell
node scripts/eval-triage.js export `
    --limit 120 `
    --out eval-labels.json
```

The exported records require independent labeling before they can provide credible evaluation results.

Sources: `scripts/eval-triage.js:89-99,254-329`, `scripts/eval-triage.test.js`.

### Metric 6 — Model artifact size

```powershell
Get-ChildItem . -Recurse -File -Filter *.onnx |
    Select-Object FullName, Length
```

After identifying the downloaded Kokoro model:

```powershell
python $metrics size "PATH_TO_KOKORO_Q8_MODEL.onnx"
```

This gives the exact artifact size in bytes and MiB.

Source: `server/ttsKokoro.js:10-17`.

### Metric 7 — LLM classification latency and resource consumption

```powershell
node $llm triage
```

The benchmark compares the same synthetic message with and without a controlled blocklist match.

It reports:

- Pipeline latency.
- Observed model API calls.
- Prompt tokens.
- Completion tokens.
- Total tokens.
- Provider calls avoided by filtering.

Source: `server/agents/orchestrator.js:365-423`.

The script requires provider access and can incur inference charges. It uses a controlled blocklist response, so it cannot establish production-wide savings.

### Metric 8 — Training time

**NOT FOUND**

The repository contains no training entry point, training dataset or model-fitting routine. Consequently, there is no valid existing training command to benchmark.

Once a training implementation exists, its wall-clock duration can be measured using:

```powershell
Measure-Command {
    python train.py
} | Select-Object TotalSeconds
```

`train.py` is a proposed future entry point and does not currently exist in DailyEz.

### Measurement priorities

| Priority | Metric | Estimated effort with prerequisites |
|---|---|---|
| 1 | Local neural P50/P95 latency | 5–15 minutes |
| 2 | Neural inference memory | 5–15 minutes |
| 3 | HTTP throughput | 5–15 minutes |
| 4 | Model artifact size | Under 5 minutes |
| 5 | Per-class and macro F1 | Under 5 minutes with labels |
| 6 | Classification token consumption | 5–15 minutes |
| 7 | Filter-related call savings | 5–15 minutes |
| 8 | Training time | Requires training implementation |

These are estimated measurement efforts. Only the deterministic microbenchmark, selected offline tests and synthetic scorer validation were executed.

---

## 8. Gaps versus a production ML Engineer role

The following recommendations are based on common ML engineering responsibilities and the repository's current implementation.

### Highest-priority gaps

| Priority | Missing capability | Existing foundation | Smallest meaningful addition |
|---|---|---|---|
| P0 | Trainable ML baseline | `scripts/eval-triage.js` | Train TF-IDF and Logistic Regression on independently labeled message–signal pairs. |
| P0 | Dataset versioning | `.gitignore:35-36` | Create anonymized evaluation snapshots with dataset hashes and split manifests. |
| P0 | Experiment tracking | `DECISIONS.md` | Record parameters, metrics, dataset versions and artifacts using MLflow. |
| P0 | Working CI | `.github/workflows/ci.yml` | Replace the Python template with Node.js installation, type checking and offline tests. |
| P0 | Model quality gates | `scripts/eval-triage.js` | Fail CI when frozen-set precision or recall falls outside approved thresholds. |
| P0 | Model versioning | `server/agents/signalMatching.js` | Store model ID, prompt hash, application revision and configuration version with each prediction. |
| P0 | Monitoring | `server/systemRoutes.js` | Add prediction counters, latency histograms, error rates and per-model usage metrics. |
| P1 | Model registry | `server/config/env.js` | Register trained artifacts and corresponding evaluation results in MLflow Model Registry. |
| P1 | Containerization | `package.json` | Add a Dockerfile, pinned runtime, health endpoint and repeatable startup configuration. |
| P1 | Feature store | `server/agents/senderMemory.js` | Introduce versioned sender features with identical offline and online transformation logic. |
| P1 | Data drift | `server/agents/signalMatching.js` | Compare sender-domain distributions, text lengths, feature missingness and predicted-class frequencies across time windows. |
| P1 | Data quality | `server/gmail/fetchMessages.js` | Add automated dataset-level validity, completeness, duplication and schema checks. |
| P1 | A/B testing | `server/agents/orchestrator.js` | Deterministically assign evaluation units to model variants and log outcomes by variant. |
| P1 | Pipeline orchestration | `server/index.js` | Move ingestion, feature generation and evaluation into independently retryable scheduled jobs with execution history. |
| P1 | Distributed coordination | `server/agents/groqBudget.js` | Use shared counters and synchronization locks when deploying multiple workers. |
| P1 | Explainability | `server/agents/matchSignal.js` | Add classifier coefficients or SHAP explanations for a trained baseline. |
| P2 | Retraining triggers | `scripts/eval-triage.js` | Schedule model-quality checks and trigger reviewed retraining when degradation is confirmed. |
| P2 | Canary deployment | `server/agents/orchestrator.js` | Shadow a candidate model and compare predictions before routing live requests. |
| P2 | Distributed tracing | `server/index.js`, `server/agents/orchestrator.js` | Add OpenTelemetry spans for ingestion, extraction, classification, verification and persistence. |

### Recommended architecture upgrade

The most valuable extension would turn DailyEz into a reproducible hybrid ML inference system.

```text
            Gmail / WhatsApp
                    │
                    ▼
       Validated ingestion pipeline
                    │
                    ▼
          Versioned training data
                    │
                    ▼
          Shared feature pipeline
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
    Classical ML model    LLM baseline
          │                   │
          └─────────┬─────────┘
                    ▼
          Experiment tracking
                    │
                    ▼
          Evaluation quality gate
                    │
                    ▼
              Model registry
                    │
                    ▼
         Containerized inference
                    │
                    ▼
        Monitoring and drift checks
                    │
                    ▼
            Reviewed retraining
```

This is a proposed architecture. The repository currently implements portions of ingestion, inference and evaluation.

---

# Final resume recommendation

### Project title

**DailyEz — Production-Oriented ML Inference and Message Intelligence Platform**

### Technology stack

`Node.js · Express · MongoDB · ONNX · Kokoro · GPT-OSS · Whisper · Gemini · Groq · TypeScript`

### Suitability across engineering roles

| Role | Current project fit |
|---|---|
| AI Engineer | Strong |
| Applied AI Engineer | Strong |
| LLM Engineer | Strong |
| ML Inference Engineer | Strong |
| AI Backend Engineer | Strong |
| AI/ML Engineer | Moderate |
| ML Engineer | Moderate |
| ML Platform Engineer | Partial |
| MLOps Engineer | Partial |
| Model Training Engineer | Limited |
| ML Research Engineer | Limited |

### My recommendation across all three audits

You have now evaluated DailyEz for AI Engineer, AI/ML Engineer and ML Engineer roles.

| Resume version | What to emphasize |
|---|---|
| **AI Engineer** | Multi-agent orchestration, structured outputs, prompt engineering, verification and LLM evaluation |
| **AI/ML Engineer** | NLP classification, feature extraction, pretrained neural inference, evaluation and error analysis |
| **ML Engineer** | Incremental data pipelines, inference serving, resource management, reliability, testing and monitoring |

For a production ML Engineer resume, the five most valuable additions to DailyEz would be:

1. **A trained classical ML classifier** with an independently labeled holdout dataset.
2. **MLflow experiment tracking** with model and dataset versioning.
3. **Dockerized inference serving** with operational health checks.
4. **Automated CI evaluation gates** using reproducible fixtures.
5. **Production monitoring and drift detection** with measured latency, throughput and model quality.

Those additions would address the biggest gaps in the existing repository and give you a defensible end-to-end ML engineering project.
