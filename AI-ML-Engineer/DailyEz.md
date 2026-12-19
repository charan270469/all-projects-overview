# DailyEz — AI/ML Engineer resume audit

## Resume bullets

- Engineered a message relevance classifier across Gmail and WhatsApp using GPT-OSS 20B, escalating uncertain predictions to GPT-OSS 120B for secondary verification.
- Recovered 9 missed Gmail matches by replacing legacy keyword filtering and replaying 9 targeted false negatives, completing reevaluation with zero deferrals.
- Developed a stratified evaluation pipeline for 120 labeled message–signal pairs, computing precision, recall, F1, confusion matrices and confidence-based error breakdowns.
- Integrated Kokoro 82M through quantized ONNX CPU inference, exposing speech synthesis through an asynchronous API with cached model loading and serialized execution.

## Top 3 interview talking points

### 1. Designing a hybrid classification pipeline

**Likely question:** Why did you combine deterministic filtering with multiple language models?

**Suggested answer**

> I treated inbox monitoring as a conditional binary classification problem. Some requests, such as matching a known sender, can be resolved deterministically. Semantic requests require more context, so I introduced structured fact extraction and GPT-OSS classification. Medium- and low-confidence predictions receive an additional verification pass using a larger model.

**Design tradeoff**

| Approach | Benefit | Limitation |
|---|---|---|
| Deterministic rules | Predictable decisions and no model inference for eligible cases | Limited semantic understanding |
| Smaller LLM | Handles natural-language intent | Can make incorrect semantic decisions |
| Larger verifier | Provides additional review | Adds inference latency and usage |
| Confidence-gated cascade | Selectively allocates inference resources | Depends on confidence reliability |

**Evidence:** `server/agents/orchestrator.js:365-423`, `server/agents/matchSourceIntent.js`, `server/config/env.js:30-35`.

**Strong follow-up:** Explain how you would compare the cascade against a TF-IDF classifier, a standalone LLM and an always-verify configuration using the same frozen evaluation set.

---

### 2. Error analysis and the precision–recall tradeoff

**Likely question:** Describe a model failure you identified and corrected.

**Suggested answer**

> The original keyword prefilter prevented some relevant messages from reaching semantic classification. Evaluation exposed nine missed cases. I changed the handling of historical prefilter decisions and replayed those cases through the updated classifier. All nine were recovered with zero deferrals.

The repository also documents a second failure in which a phone-verification email was classified as a job opening because it mentioned employment.

The corrective change instructed the classifier to identify the message's primary purpose and included contrasting examples.

**Design tradeoff**

Aggressive filtering can lower inference consumption while reducing recall. More permissive filtering preserves potentially relevant messages but increases downstream model usage.

The classifier separately prioritizes precision to reduce irrelevant notifications.

**Evidence:** `DECISIONS.md:4-35`, `server/agents/matchSignal.js:76,102-120`, `server/agents/signalMatching.js:78-108`.

**Strong follow-up:** Explain why correcting nine selected false negatives does not establish improved overall F1 without evaluating unaffected positive and negative cases.

---

### 3. Deploying a quantized neural model for CPU inference

**Likely question:** How did you serve a deep learning model efficiently without requiring GPU infrastructure?

**Suggested answer**

> I integrated a pretrained Kokoro 82M speech synthesis model using ONNX with q8 inference on CPU. I reused a shared model instance to avoid repeated initialization and serialized synthesis requests to control concurrent resource usage. The Express endpoint returns generated WAV audio.

**Design tradeoff**

| Design choice | Benefit | Limitation |
|---|---|---|
| Quantized inference | Uses lower-precision model representation | Potential quality differences require measurement |
| CPU execution | Avoids a dedicated GPU requirement | May limit inference throughput |
| Singleton loading | Avoids repeated initialization | Retains model memory between requests |
| Serialized execution | Controls concurrent inference | Can increase queueing delay |
| Browser speech fallback | Provides immediate playback | Voice quality and availability depend on the browser |

**Evidence:** `server/ttsKokoro.js:1-34`, `server/voiceRoutes.js:176-194`, `README.md:76-85`, `src/components/VoiceAgentChat.tsx:317-330`.

**Strong follow-up:** Discuss measuring first-request latency, warm P95 latency, peak memory usage, real-time factor and concurrent throughput before choosing a deployment configuration.

---

## ATS keywords

| # | ATS keyword | Repository evidence |
|---:|---|---|
| 1 | Natural Language Processing (NLP) | `server/agents/matchSignal.js` |
| 2 | Text Classification | `server/agents/orchestrator.js` |
| 3 | Information Extraction | `server/agents/extractionAgent.js` |
| 4 | Feature Engineering | `server/agents/matchSourceIntent.js`, `extractionAgent.js` |
| 5 | Large Language Models (LLMs) | `server/agents/matchSignal.js` |
| 6 | Model Evaluation | `scripts/eval-triage.js` |
| 7 | Precision, Recall and F1-Score | `scripts/eval-triage.js:89-99` |
| 8 | Stratified Sampling | `scripts/eval-triage.js:34-81` |
| 9 | ONNX | `server/ttsKokoro.js:10` |
| 10 | Quantized Inference | `server/ttsKokoro.js:17` |
| 11 | Automatic Speech Recognition (Whisper) | `server/voiceRoutes.js:14` |
| 12 | MongoDB | `server/db.js` |

These are conventional ATS descriptions of implemented capabilities. Some expanded terms describe the code's behavior rather than appearing verbatim in the source.

Avoid adding TensorFlow, PyTorch, Scikit-learn, XGBoost, MLflow or SHAP to this project's technology stack until they have been implemented.

---

## Audit details

The supporting files are linked from the original audit commit. To run the commands, save the linked scripts in an audit-tools folder beside your DailyEz checkout.

**Repository:** [charan270469/dailyez](https://github.com/charan270469/dailyez)  
**Revision:** [`ef47ce4`](https://github.com/charan270469/dailyez/commit/ef47ce4627b934154c7f214a797e08c2742f22f3)  
**Scope:** 145 tracked files and 5 commits on `main`.

The repository was analyzed specifically for an AI/ML Engineer role covering classical machine learning, deep learning, NLP, model evaluation, inference and LLM integration.

No repository files were modified.

## Executive assessment

| Competency | Evidence strength |
|---|---|
| Applied NLP | Strong |
| LLM integration | Strong |
| Multi-stage inference | Strong |
| Data preprocessing | Strong |
| Model evaluation | Moderate |
| Deep learning inference | Strong |
| Feature engineering | Moderate |
| Model serving | Strong |
| Classical machine learning | NOT FOUND |
| Deep learning training | NOT FOUND |
| Hyperparameter optimization | NOT FOUND |
| Experiment tracking | NOT FOUND |
| MLOps | Partial |
| Statistical validation | Limited |

**Best positioning:** DailyEz is an applied AI system demonstrating intelligent text classification, structured information extraction, evaluation-driven development and pretrained neural model inference.

It provides substantial AI engineering evidence. Claims about training predictive models, supervised learning experiments or developing neural network architectures would require additional implementation.

---

## Bullet sources

**Evidence for each bullet**

| Bullet | Verified source |
|---|---|
| 1 | `server/config/env.js:30-35`, `server/agents/orchestrator.js:365-423`, `server/whatsapp/connection.js` |
| 2 | `DECISIONS.md:12-35`, `server/agents/signalMatching.js:78-108`, commits [`debf5f5`](https://github.com/charan270469/dailyez/commit/debf5f5), [`2f4284c`](https://github.com/charan270469/dailyez/commit/2f4284c) |
| 3 | `scripts/eval-triage.js:34-99,192-249`, `DECISIONS.md:12-28` |
| 4 | `server/ttsKokoro.js:1-34`, `server/voiceRoutes.js:176-194` |

Use these ownership verbs for work you personally implemented or directed. The decision log attributes some evaluation labeling to Copilot.

---

## Evidence table

All file paths are relative to the [audited repository](https://github.com/charan270469/dailyez/tree/ef47ce4627b934154c7f214a797e08c2742f22f3).

## 1. Problem framing

| Capability | File path | Proof |
|---|---|---|
| Binary text classification | `server/agents/matchSignal.js:149-231` | Predicts whether a message satisfies a user-defined signal through a Boolean match decision. |
| Intent classification | `server/agents/matchSignal.js:80-102` | Identifies source, topic, event and mixed intent categories. |
| Information extraction | `server/agents/extractionAgent.js:48-119` | Converts unstructured messages into structured sender, date, amount and entity information. |
| Entity extraction | `server/agents/extractionAgent.js:79-119` | Extracts companies, roles and people alongside sender information. |
| Document understanding | `server/agents/parsePdfAttachment.js` | Uses Gemini to interpret PDF attachments. |
| Text summarization | `server/agents/summarizeEmails.js`, `summarizeWhatsApp.js` | Generates natural-language summaries of stored messages. |
| Speech recognition | `server/voiceRoutes.js:107-129` | Converts speech into text using Whisper. |
| Speech synthesis | `server/ttsKokoro.js:10-34` | Generates audio through a pretrained ONNX neural model. |
| Data source — Gmail | `server/gmail/fetchMessages.js` | Fetches and processes email messages through Gmail integration. |
| Data source — WhatsApp | `server/whatsapp/connection.js` | Processes incoming WhatsApp messages. |
| Persistent data storage | `server/db.js` | Stores application data in MongoDB. |
| Target definition | `scripts/eval-triage.js:254-280` | Defines `relevant` and `not-relevant` system verdicts for message–signal pairs. |
| Evaluation labels | `scripts/eval-triage.js:320-323` | Supports TP, FP, TN and FN assignments. |
| Historical evaluation volume | `DECISIONS.md:12-28` | Documents a labeled evaluation sample containing 120 message–signal pairs. |
| Gmail history window | `server/gmail/fetchMessages.js:32-36` | Configures a 30-day message history window. |
| Gmail fetch default | `server/gmail/fetchMessages.js:283-296` | Default fetch parameter of 50 results. |

### ML problem formulation

The main task can be formulated as conditional binary relevance classification.

\[
f(m,s)\rightarrow y
\]

Where:

- \(m\) represents a message, including sender, subject, body and optional attachment context.
- \(s\) represents a user-defined monitoring signal and its exclusions.
- \(y\in\{0,1\}\) represents irrelevant or relevant.

The system additionally generates a confidence category, reasoning and optional summary.

Evidence: `server/agents/matchSignal.js:62-127,198-231`.

### Available data volume

| Data measurement | Verified value |
|---|---:|
| Documented labeled evaluation pairs | 120 |
| Targeted false negatives replayed | 9 |
| Historical verdicts outside replay scope | 105 |
| Supported message platforms | 2 |
| Configured Gmail history window | 30 days |
| Total historical messages | NOT FOUND |
| Total training examples | NOT FOUND |
| Validation dataset size | NOT FOUND |
| Independent test dataset size | NOT FOUND |
| Positive class distribution | NOT FOUND |
| Negative class distribution | NOT FOUND |
| Number of production users | NOT FOUND |

Sources: `DECISIONS.md:12-28`, `server/gmail/fetchMessages.js:32-36`, `scripts/eval-triage.js`, `.gitignore:35-36`.

The 120-pair sample is evaluation evidence. It cannot be represented as a supervised training dataset.

---

## 2. Data preprocessing and feature engineering

This is one of DailyEz's strongest transferable areas for a broader AI/ML Engineer position.

### 2.1 Data preprocessing

| Capability | File path | Proof |
|---|---|---|
| Base64 decoding | `server/gmail/fetchMessages.js` — `decodeBodyData()` | Decodes Gmail Base64URL message bodies into UTF-8 text. |
| MIME parsing | `server/gmail/fetchMessages.js` — `collectTextParts()` | Traverses message payloads and separates plain-text and HTML content. |
| HTML cleaning | `server/gmail/fetchMessages.js` — `stripHtml()` | Removes scripts, styles, headers, comments and HTML tags. |
| HTML entity decoding | `server/gmail/fetchMessages.js` — `decodeHtmlEntities()` | Converts encoded entities into readable characters. |
| Whitespace normalization | `server/gmail/fetchMessages.js` — `normalizeWhitespace()` | Normalizes line endings, spacing and excessive blank lines. |
| Missing-text handling | `server/gmail/fetchMessages.js` — `extractBodyText()` | Prefers plain text and falls back to cleaned HTML. |
| Sender normalization | `server/agents/orchestrator.js:70-97,201-229` | Normalizes sender information and validates extracted domains. |
| PDF validation | `server/agents/parsePdfAttachment.js:89-103` | Validates file size and PDF signature before inference. |
| Missing-value handling | `server/agents/extractionAgent.js:79-119` | Normalizes missing optional fields into empty strings and arrays. |
| Text truncation | `server/config/env.js:42-44` | Configures 4,000-character content limits for extraction, classification and verification. |
| Duplicate evaluation prevention | `server/agents/signalMatching.js:78-134` | Tracks previously evaluated signals and determines pending evaluations. |
| Preprocessing tests | `server/tests/extractBodyText.test.js` | Contains dedicated message-body extraction tests. |

### 2.2 Engineered features

| Feature | File path | How it is used |
|---|---|---|
| Sender domain | `server/agents/matchSourceIntent.js:47-66` | Determines whether the sender belongs to a requested organization. |
| Sender display name | `server/agents/matchSourceIntent.js:54-66` | Supports deterministic source matching. |
| Organization identity | `server/agents/parseSignalEntity.js` | Normalizes organization-related signal information. |
| Message subject | `server/agents/matchSignal.js:102-127` | Helps determine message purpose. |
| Message body | `server/agents/matchSignal.js:62-64` | Provides semantic classification context. |
| Dates | `server/agents/extractionAgent.js:79-119` | Structured temporal information. |
| Monetary amounts | `server/agents/extractionAgent.js:79-119` | Structured financial information present in messages. |
| Companies | `server/agents/extractionAgent.js:79-119` | Structured organization entities. |
| Job roles | `server/agents/extractionAgent.js:79-119` | Structured role information. |
| People | `server/agents/extractionAgent.js:79-119` | Extracted person entities. |
| User exclusions | `server/agents/matchSignal.js:69-70` | Adds negative classification constraints. |
| Attachment context | `server/agents/orchestrator.js:109-128` | Adds PDF-derived information for eligible signals. |
| Sender history | `server/agents/senderMemory.js:1-13` | Stores total messages, matches, dismissals and historical timestamps. |
| Message recency | `server/agents/findEmail.js:53` | Orders retrieval candidates by timestamp. |

The application uses structured semantic features and rule-based attributes. Sender-history features are persisted, although their active incorporation into classification is NOT FOUND.

### 2.3 Encoding, scaling and dataset preparation

| Technique | Finding |
|---|---|
| Feature normalization | Implemented for text, domains and extracted entities |
| JSON-based feature representation | Implemented |
| Missing-value normalization | Implemented |
| TF-IDF | NOT FOUND |
| Bag of Words | NOT FOUND |
| Word2Vec | NOT FOUND |
| Sentence embeddings | NOT FOUND |
| One-hot encoding | NOT FOUND |
| LabelEncoder | NOT FOUND |
| StandardScaler | NOT FOUND |
| MinMaxScaler | NOT FOUND |
| PCA | NOT FOUND |
| SMOTE | NOT FOUND |
| Class weighting | NOT FOUND |
| Train/validation/test split | NOT FOUND |
| Temporal holdout split | NOT FOUND |
| Cross-validation | NOT FOUND |

Evidence reviewed: `server/agents/extractionAgent.js`, `matchSignal.js`, `server/gmail/fetchMessages.js`, `scripts/eval-triage.js`, `package.json`, `package-lock.json`.

### 2.4 Leakage prevention and sampling

The evaluation implementation includes useful safeguards.

| Technique | File path | Proof |
|---|---|---|
| Stratified sampling | `scripts/eval-triage.js:34-81` | Distributes samples across signals and sender domains. |
| Unique message selection | `scripts/eval-triage.js:60-81` | Tracks selected message IDs to avoid duplicate message sampling. |
| Signal diversity | `scripts/eval-triage.js:43-49` | Requires at least 2 signals. |
| Sender diversity | `scripts/eval-triage.js:43-49` | Requires at least 2 sender domains. |
| Evaluation consistency | `scripts/eval-triage.test.js` | Tests conflicting verdict labels and sampling behavior. |
| Historical filtering | `scripts/eval-triage.js:254-280` | Excludes invalid verdicts and inactive signals from exported candidates. |

**Important limitations**

- Evaluation export is restricted to Gmail messages. `scripts/eval-triage.js:300-308`
- Sampling is not an independent train/test split.
- The exported records contain system verdicts, confidence and reasoning alongside the labeling field, creating potential annotation bias. `scripts/eval-triage.js:263-280`
- Cases were reused during prompt improvement and replay. `DECISIONS.md:4-28`

An independently labeled, unseen test set is **NOT FOUND**.

---

## 3. Modeling

### 3.1 Algorithms and models implemented

| Model or algorithm | File path | Purpose |
|---|---|---|
| Deterministic domain matching | `server/agents/matchSourceIntent.js` | Classifies source-specific messages using sender identity. |
| Rule-based filtering | `server/agents/orchestrator.js:97-138` | Excludes blocked sender domains before inference. |
| Regex-based retrieval | `server/agents/findEmail.js:33-53` | Retrieves messages matching sender and subject terms. |
| GPT-OSS 20B | `server/config/env.js:30-33` | Text classification, extraction and intent routing. |
| GPT-OSS 120B | `server/config/env.js:31-35` | Verification, summarization and grounded answer generation. |
| Gemini 2.0 Flash Lite | `server/agents/parsePdfAttachment.js:11` | PDF document interpretation. |
| Whisper Large V3 Turbo | `server/voiceRoutes.js:14` | Automatic speech recognition. |
| Kokoro 82M ONNX | `server/ttsKokoro.js:10-17` | Local neural speech synthesis. |
| Confidence-gated cascade | `server/agents/orchestrator.js:398-423` | Routes uncertain predictions to a separate verification model. |
| Quantized inference | `server/ttsKokoro.js:17` | Loads the pretrained Kokoro model using `q8` on CPU. |

### 3.2 Model selection rationale

The decision log contains unusually useful evidence about model selection.

| Decision | Documented rationale | Source |
|---|---|---|
| GPT-OSS for extraction | Earlier Llama defaults returned provider errors. GPT-OSS aligned extraction with the existing reasoning pipeline. | `DECISIONS.md:665-667` |
| GPT-OSS 120B for verification | Selected as a separate reasoning model for reviewing uncertain predictions. | `DECISIONS.md:678-698` |
| Conditional verification | Limits additional inference calls to uncertain cases. | `server/agents/orchestrator.js:398-423` |
| Low reasoning effort | Reduces internal reasoning consumption while preserving room for structured responses. | `DECISIONS.md:765-766` |
| Increased output-token allowance | Earlier token limits could prevent complete JSON responses. | `DECISIONS.md:765-768` |
| Removal of keyword prefiltering | Historical keyword filtering produced false negatives. | `DECISIONS.md:12-35` |
| Primary-purpose classification | Prevents incidental references to jobs from making verification emails appear relevant. | `DECISIONS.md:4-11` |
| Local Kokoro inference | Supports CPU-based speech synthesis through a reusable loaded model. | `server/ttsKokoro.js:1-34` |
| Browser speech synthesis | Provides immediate voice responses while avoiding backend synthesis latency. | `README.md:76-85`, `src/components/VoiceAgentChat.tsx:317-330` |

### 3.3 Baselines and ensembling

| Capability | Finding | Evidence |
|---|---|---|
| Historical keyword baseline | Present | `DECISIONS.md:12-35` |
| Deterministic source-matching baseline | Present | `server/agents/matchSourceIntent.js` |
| Multi-model cascade | Present | `server/agents/orchestrator.js:365-423` |
| Conditional model routing | Present | `server/agents/orchestrator.js:398-423` |
| Formal baseline benchmark | NOT FOUND | `scripts/eval-triage.js` |
| Logistic Regression | NOT FOUND | Repository source and dependency manifests |
| Random Forest | NOT FOUND | Same |
| XGBoost | NOT FOUND | Same |
| Support Vector Machine | NOT FOUND | Same |
| Naive Bayes | NOT FOUND | Same |
| Voting ensemble | NOT FOUND | Same |
| Bagging or boosting | NOT FOUND | Same |
| Stacking | NOT FOUND | Same |

The architectural term **cascaded inference** accurately describes the classifier and verifier. Conventional statistical ensembling is absent.

### 3.4 Inference parameters

| Parameter | Verified value | File path |
|---|---:|---|
| Classification output budget | 800 tokens | `server/config/env.js:36` |
| Verification output budget | 800 tokens | `server/config/env.js:37` |
| Extraction output budget | 800 tokens | `server/config/env.js:38` |
| Intent routing output budget | 800 tokens | `server/config/env.js:39` |
| Summarization output budget | 1,024 tokens | `server/config/env.js:40` |
| General-answer output budget | 1,024 tokens | `server/config/env.js:41` |
| Classification input limit | 4,000 characters | `server/config/env.js:42` |
| Summarization temperature | 0.3 | `server/agents/summarizeEmails.js:51-80` |
| Reasoning effort | Low | `server/agents/matchSignal.js:161-186` |
| TTS precision configuration | q8 | `server/ttsKokoro.js:17` |
| TTS inference device | CPU | `server/ttsKokoro.js:17` |

These are inference configuration choices.

| Training capability | Finding |
|---|---|
| Grid search | NOT FOUND |
| Randomized search | NOT FOUND |
| Bayesian optimization | NOT FOUND |
| Optuna | NOT FOUND |
| Learning rate | NOT FOUND |
| Batch size for training | NOT FOUND |
| Training epochs | NOT FOUND |
| Optimizer | NOT FOUND |
| Loss function | NOT FOUND |
| Early stopping | NOT FOUND |
| Backpropagation | NOT FOUND |
| Fine-tuning | NOT FOUND |
| LoRA or QLoRA | NOT FOUND |

### 3.5 Optimization objective

The classifier explicitly prioritizes precision over recall.

Source: `server/agents/matchSignal.js:76`.

The evaluation harness implements precision, recall and F1.

Source: `scripts/eval-triage.js:89-99`.

This is evidence of classification objective design and metric selection. A mathematically optimized training loss is NOT FOUND.

---

## 4. Results and metrics

### 4.1 Actual documented results

| Metric | Verified result | Evaluation setup | Source |
|---|---:|---|---|
| Evaluation sample | 120 pairs | Labeled Gmail message–signal decisions | `DECISIONS.md:12-28` |
| Targeted false negatives | 9 | Historical keyword-prefilter misclassifications | `DECISIONS.md:12-19` |
| Recovered true positives | 9 | Replayed affected cases through the newer classifier | `DECISIONS.md:12-19` |
| Replay deferrals | 0 | Targeted live Groq replay | `DECISIONS.md:12-19` |
| Legacy verdicts outside replay | 105 | Existing decisions retained in the report | `DECISIONS.md:12-19` |
| Strict JSON smoke-test calls | 2 | Live matcher calls after reasoning configuration changes | `DECISIONS.md:766` |
| Successful JSON responses | 2 | Both smoke-test responses parsed | `DECISIONS.md:766` |
| Reasoning tokens | 44–45 | Two-call smoke test | `DECISIONS.md:766` |
| Completion tokens | Approximately 155–179 | Same smoke test | `DECISIONS.md:766` |
| Prompt tokens | Approximately 1,490 | Same smoke test | `DECISIONS.md:766` |
| Output-token budget change | 160 to 800 | Matcher configuration revision | `DECISIONS.md:766-768` |
| Historical inference latency observation | Greater than 1 second per call | Discussion of earlier rate-limiting alternatives | `DECISIONS.md:798` |

The historical latency statement is an engineering observation. It is not a reproducible latency benchmark.

The replay outcome is legitimate targeted error-recovery evidence. It does not establish overall model recall or a general percentage improvement.

### 4.2 Unit-test metric values

The repository contains explicit numerical metric assertions.

| Metric | Value | Evaluation setup |
|---|---:|---|
| True positives | 1 | Synthetic scorer fixture |
| False positives | 1 | Synthetic scorer fixture |
| True negatives | 1 | Synthetic scorer fixture |
| False negatives | 1 | Synthetic scorer fixture |
| Labeled rows | 4 | Synthetic scorer fixture |
| Unlabeled rows | 1 | Synthetic scorer fixture |
| Precision | 0.5 | Expected scorer output |
| Recall | 0.5 | Expected scorer output |
| F1 | 0.5 | Expected scorer output |

Source: `scripts/eval-triage.test.js:24-40`.

**Do not put these values on your resume.** They verify evaluation-code correctness and reveal nothing about production classifier quality.

### 4.3 Missing performance metrics

| Metric | Repository result |
|---|---|
| Overall accuracy | NOT FOUND |
| Overall precision | NOT FOUND |
| Overall recall | NOT FOUND |
| Overall F1 | NOT FOUND |
| Macro F1 | NOT FOUND |
| Weighted F1 | NOT FOUND |
| Per-class F1 | NOT FOUND |
| ROC-AUC | NOT FOUND |
| PR-AUC | NOT FOUND |
| Log loss | NOT FOUND |
| RMSE | NOT FOUND |
| MAE | NOT FOUND |
| Brier score | NOT FOUND |
| Expected calibration error | NOT FOUND |
| Median inference latency | NOT FOUND |
| P95 inference latency | NOT FOUND |
| Sustained throughput | NOT FOUND |
| Model disk size | NOT FOUND |
| Peak inference memory | NOT FOUND |
| Speech recognition WER | NOT FOUND |
| Speech synthesis real-time factor | NOT FOUND |
| Production inference cost | NOT FOUND |

Evidence reviewed: `README.md`, `DECISIONS.md`, `scripts/eval-triage.js`, `scripts/eval-triage.test.js`, `server/tests/`, `server/agents/`.

The final evaluation artifacts are excluded by `.gitignore:35-36`. No tracked Jupyter notebooks were found.

RMSE and MAE have limited relevance to the current binary classification problem. Precision, recall, F1 and inference efficiency deserve higher priority.

### Complete numeric inventory

The numeric inventories generated during the previous audit remain applicable to this revision.

- [Current repository numeric inventory — CSV](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/numbers.csv)
- [All five commit snapshots — ZIP](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/history-numbers.zip)

These include implementation constants, versions, dates and test values in addition to performance-related numbers.

---

## 5. Explainability and validation

| Capability | File path | Proof |
|---|---|---|
| Prediction explanations | `server/agents/matchSignal.js:127,198-231` | Returns natural-language reasoning alongside predictions. |
| Confidence categories | `server/agents/matchSignal.js:211-220` | Supports high, medium and low confidence. |
| Secondary verification | `server/agents/verificationAgent.js` | Reviews classification decisions using additional inference. |
| Prediction correction | `server/agents/orchestrator.js:413-420` | Allows verifier decisions to overturn classifications. |
| Error analysis | `scripts/eval-triage.js:175-249` | Separates and reports false positives and false negatives. |
| Confusion matrix | `scripts/eval-triage.js:222-223` | Aggregates TP, FP, TN and FN. |
| Confidence breakdown | `scripts/eval-triage.js:192-229` | Organizes errors according to confidence categories. |
| Error attribution | `scripts/eval-triage.js:195-198` | Identifies errors associated with prefiltering. |
| Failure investigation | `DECISIONS.md:4-35` | Records classification mistakes and corrective prompt or pipeline revisions. |
| Test fixture validation | `scripts/eval-triage.test.js` | Validates expected scorer behavior. |
| Pipeline testing | `server/tests/multiAgentPipeline.test.js`, `orchestrator.test.js` | Contains dedicated tests for multiple inference stages. |

### Missing explainability and statistical validation

| Technique | Finding |
|---|---|
| SHAP | NOT FOUND |
| LIME | NOT FOUND |
| Permutation feature importance | NOT FOUND |
| Integrated gradients | NOT FOUND |
| Attention visualization | NOT FOUND |
| K-fold cross-validation | NOT FOUND |
| Stratified K-fold | NOT FOUND |
| Group K-fold | NOT FOUND |
| Bootstrap confidence intervals | NOT FOUND |
| Statistical significance testing | NOT FOUND |
| Probability calibration | NOT FOUND |
| Platt scaling | NOT FOUND |
| Isotonic regression | NOT FOUND |
| Reliability diagrams | NOT FOUND |

LLM-generated explanations provide useful decision context, although their faithfulness to the model's internal decision process has not been established.

Likewise, categorical confidence should not be presented as calibrated prediction probability.

---

## 6. LLM and deep learning integration

### Architecture

```text
          Gmail                  WhatsApp
            │                       │
            └──────────┬────────────┘
                       ▼
             Text preprocessing
                       │
                       ▼
             Structured message
                       │
              ┌────────┴─────────┐
              ▼                  ▼
       Sender matching      PDF interpretation
       Domain filtering          Gemini
              │                  │
              └────────┬─────────┘
                       ▼
             Information extraction
                  GPT-OSS 20B
                       │
                       ▼
             Relevance classification
                  GPT-OSS 20B
                       │
              ┌────────┴─────────┐
              ▼                  ▼
       High confidence     Medium/low confidence
              │                  │
              │                  ▼
              │             Verification
              │             GPT-OSS 120B
              │                  │
              └────────┬─────────┘
                       ▼
                 Final decision
                       │
                       ▼
               MongoDB persistence
                       │
                       ▼
               Offline evaluation
```

Sources: `server/agents/orchestrator.js`, `server/agents/signalMatching.js`, `server/config/env.js`, `server/agents/parsePdfAttachment.js`, `scripts/eval-triage.js`.

### Model integration evidence

| Component | Implementation | File path |
|---|---|---|
| Structured extraction | GPT-OSS 20B produces normalized facts | `server/agents/extractionAgent.js` |
| Semantic classification | GPT-OSS 20B evaluates relevance | `server/agents/matchSignal.js` |
| Critique and verification | GPT-OSS 120B reviews uncertain results | `server/agents/verificationAgent.js` |
| Multimodal document processing | Gemini processes PDF content | `server/agents/parsePdfAttachment.js` |
| ASR | Whisper transcribes incoming speech | `server/voiceRoutes.js` |
| TTS | Kokoro generates WAV audio | `server/ttsKokoro.js` |
| Intent classification | GPT-OSS routes voice commands | `server/agents/routeVoiceIntent.js` |
| Grounded question answering | Injects recent database records into model context | `server/agents/generalAnswer.js` |
| Few-shot learning at inference | Provides contrasting classification examples | `server/agents/matchSignal.js:116-120` |
| Structured prediction | Enforces a strict JSON Schema | `server/agents/matchSignal.js:33-61,176-180` |

### Deep learning evidence

The strongest conventional deep learning evidence is `server/ttsKokoro.js`.

```javascript
KokoroTTS.from_pretrained(MODEL_ID, {
  dtype: 'q8',
  device: 'cpu'
});
```

This demonstrates:

- Pretrained neural model loading.
- Quantized inference configuration.
- CPU execution.
- ONNX model integration.
- Lazy model initialization.
- Shared model-instance reuse.
- Serialized inference requests.
- Recovery from unsuccessful model initialization.
- WAV audio generation.

Source: `server/ttsKokoro.js:1-34`.

A defensible technical description is **integrated quantized ONNX neural inference on CPU**.

The repository does not establish that you trained or quantized the underlying model yourself.

---

## 7. Model serving and production engineering

### 7.1 Serving infrastructure

| Capability | File path | Proof |
|---|---|---|
| Model-serving backend | `server/index.js:1-31` | Node.js Express application. |
| Asynchronous inference | `server/agents/orchestrator.js:365-423` | Async model invocation and result processing. |
| External inference APIs | `server/agents/matchSignal.js`, `parsePdfAttachment.js` | Groq and Google GenAI provider integrations. |
| Local model packaging | `server/ttsKokoro.js:10-17` | Loads pretrained ONNX weights through Kokoro JS. |
| Model caching | `server/ttsKokoro.js:12-24` | Reuses the loaded model through a singleton promise. |
| Inference queue | `server/ttsKokoro.js:26-34` | Serializes concurrent synthesis operations. |
| Signal caching | `server/agents/signalMatching.js:32-58` | 60-second signal-list cache. |
| Inference scheduling | `server/agents/orchestrator.js:149-200` | Rolling-window request pacing. |
| Budget enforcement | `server/agents/groqBudget.js` | Per-model daily quota management. |
| Error handling | `server/agents/verificationAgent.js:150-162` | Preserves original predictions during verifier failures. |
| Authentication integration | `server/authRoutes.js` | Google OAuth2 consent and authorization flow. |
| Database pooling | `server/db.js:8-25` | Database timeouts and connection pooling. |
| Realtime inference delivery | `server/messagesRoutes.js:13-16` | SSE stream for newly matched messages. |
| Environment configuration | `server/config/env.js`, `.env.example` | Configurable providers, models, limits and credentials. |

### 7.2 Relevant API endpoints

| Endpoint | Purpose | Source |
|---|---|---|
| `POST /api/voice/transcribe` | Speech recognition | `server/voiceRoutes.js:107-129` |
| `POST /api/voice/command` | Intent classification and action execution | `server/voiceRoutes.js:143-174` |
| `POST /api/voice/synthesize` | Local neural speech generation | `server/voiceRoutes.js:176-194` |
| `POST /api/gmail/fetch` | Email ingestion | `server/messagesRoutes.js:169` |
| `POST /api/messages/recheck` | Repeated message evaluation | `server/messagesRoutes.js:202` |
| `POST /api/messages/backfill-spam` | Spam processing | `server/messagesRoutes.js:217` |
| `POST /api/signals` | Monitoring signal creation | `server/signalsRoutes.js:46` |
| `POST /api/signals/quick-alert` | Deterministic alert creation | `server/signalsRoutes.js:106` |
| `GET /api/messages/matched-stream` | Real-time match delivery | `server/messagesRoutes.js:15` |
| `GET /api/system/groq-budget` | Groq inference usage | `server/systemRoutes.js:9` |
| `GET /api/system/gemini-budget` | Gemini usage | `server/systemRoutes.js:15` |

### 7.3 Serving limitations

| Capability | Finding |
|---|---|
| Dynamic inference batching | NOT FOUND |
| Vectorized batch prediction | NOT FOUND |
| Dedicated standalone classifier prediction endpoint | NOT FOUND |
| Model registry | NOT FOUND |
| Model artifact versioning | NOT FOUND |
| Docker | NOT FOUND |
| Kubernetes | NOT FOUND |
| GPU inference implementation | NOT FOUND |
| Autoscaling | NOT FOUND |
| Canary model deployment | NOT FOUND |
| Automated rollback | NOT FOUND |
| Verified cloud deployment | NOT FOUND |

`server/agents/signalMatching.js:155-157` evaluates signals sequentially through awaited orchestration calls.

`.github/workflows/ci.yml` contains a Python-oriented CI template, although `package.json` describes a Node.js application. A working CI pipeline for the implemented ML inference and evaluation code is NOT FOUND.

---

## 8. Metrics you can measure now

I created an additional standalone Python measurement script specifically for this AI/ML audit.

### Downloadable scripts

- **[AI/ML metrics benchmark — Python](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/aiml_metrics.py)**
- [LLM inference and retrieval benchmark — Node.js](https://github.com/charan270469/all-projects-overview/blob/b5c13451f69f4f1a02de3cb32c5d587358552e24/measure.mjs)

The Python script uses only standard-library dependencies. I verified its scoring mode against the repository's synthetic evaluation fixture. Live inference and production data measurements remain unexecuted.

The commands below are for PowerShell from a configured DailyEz checkout.

```powershell
$metrics = "..\audit-tools\aiml_metrics.py"

$bench = "..\audit-tools\measure.mjs"
```

### 8.1 Accuracy, precision, recall, per-class F1 and macro F1

If you already have your labeled file:

```powershell
python $metrics score eval-labels.json
```

To generate the repository's own report:

```powershell
node scripts/eval-triage.js score `
    --input eval-labels.json `
    --out eval-results.md
```

If the labeled file is unavailable, export fresh evaluation cases:

```powershell
node scripts/eval-triage.js export `
    --limit 120 `
    --out eval-labels.json
```

The exported cases require independent relevance review before scoring.

The Python script produces:

| Output | Current measured result |
|---|---|
| Accuracy | NOT FOUND |
| Relevant-class precision | NOT FOUND |
| Relevant-class recall | NOT FOUND |
| Relevant-class F1 | NOT FOUND |
| Irrelevant-class precision | NOT FOUND |
| Irrelevant-class recall | NOT FOUND |
| Irrelevant-class F1 | NOT FOUND |
| Macro F1 | NOT FOUND |
| Confusion matrix counts | NOT FOUND |
| Support per class | NOT FOUND |
| Accuracy by confidence category | NOT FOUND |

Source: `scripts/eval-triage.js:89-99,254-323`.

Scoring existing labels should take seconds. Creating trustworthy new labels may take longer than 30 minutes.

### 8.2 Local deep learning inference latency

Start the existing backend in a separate terminal:

```powershell
npm run dev:server
```

Run the benchmark:

```powershell
python $metrics tts --runs 10
```

It calls the actual `/api/voice/synthesize` endpoint using a fixed input.

Measured outputs include:

- First-request latency.
- Warm median latency.
- Warm P95 latency.
- Successful serial requests per second.
- Speech-generation real-time factor.

The first request may include model initialization, depending on the backend's existing state.

Source: `server/voiceRoutes.js:176-194`, `server/ttsKokoro.js:10-34`.

### 8.3 Inference throughput

```powershell
python $metrics tts --runs 30
```

\[
\text{Throughput} =
\frac{\text{Completed requests}}{\text{Elapsed seconds}}
\]

The script reports `serial_requests_per_second`.

This measures the local TTS endpoint with sequential requests. It does not establish maximum concurrent serving capacity.

Current throughput: **NOT FOUND**

### 8.4 Neural model disk size

Locate downloaded ONNX files in your checkout:

```powershell
Get-ChildItem . -Recurse -File -Filter *.onnx |
    Select-Object FullName, Length
```

Then supply the actual Kokoro q8 model file:

```powershell
python $metrics size "PATH_TO_KOKORO_Q8_MODEL.onnx"
```

The script reports bytes and MiB for the identified artifact.

| Metric | Value |
|---|---|
| Advertised model scale | 82M |
| Configured precision | q8 |
| Actual downloaded model size | NOT FOUND |
| Runtime memory consumption | NOT FOUND |

Source: `server/ttsKokoro.js:10-17`.

Parameter count and on-disk model size are distinct measurements.

### 8.5 LLM inference latency and token consumption

```powershell
node $bench triage
```

This uses a synthetic message and the existing classification pipeline.

The benchmark reports:

- Pipeline elapsed milliseconds.
- Provider call count.
- Input tokens.
- Output tokens.
- Total tokens.
- Model IDs.
- Filtered versus unfiltered call counts.

Source: `server/agents/orchestrator.js:365-423`, `server/agents/matchSignal.js:189-196`.

This command can incur Groq usage charges. Its database blocklist response is controlled for comparison.

### 8.6 Retrieval Hit@1

Prepare a local file named `cases.json` containing manually verified query results.

```json
[
  {
    "query": "<known search term>",
    "from": "<expected stored sender>",
    "subject": "<expected stored subject>"
  }
]
```

Run:

```powershell
node $bench hits cases.json
```

\[
Hit@1 =
\frac{\text{Correct first results}}
{\text{Total labeled queries}}
\]

Source: `server/agents/findEmail.js:21-73`.

### 8.7 Confidence reliability

```powershell
python $metrics score eval-labels.json
```

Review the `confidence` section.

The script computes empirical accuracy for each available confidence category.

\[
Accuracy_{bucket} =
\frac{TP_{bucket}+TN_{bucket}}{N_{bucket}}
\]

This can help answer whether high-confidence predictions are empirically more reliable than medium- or low-confidence predictions.

Source: `server/agents/matchSignal.js:211-220`, `scripts/eval-triage.js:192-229`.

### Measurement priorities

| Priority | Measurement | Estimated effort with prerequisites |
|---|---|---|
| 1 | Per-class F1 and macro F1 | Under 5 minutes with existing labels |
| 2 | Confidence-bucket accuracy | Under 5 minutes with existing labels |
| 3 | Kokoro model artifact size | Under 5 minutes with downloaded weights |
| 4 | TTS latency and throughput | 5–15 minutes with installed model |
| 5 | Classification latency and tokens | 5–15 minutes with provider access |
| 6 | Filter call savings | 5–15 minutes with provider access |
| 7 | Retrieval Hit@1 | 10–30 minutes with prepared queries |

These are planning estimates for running the measurements, not repository performance results.

---

## 9. Gaps versus a typical AI/ML Engineer position

The following is an engineering gap analysis against common AI/ML responsibilities. The proposed additions have not been implemented.

| Priority | Missing capability | Current evidence | Smallest meaningful fix |
|---|---|---|---|
| P0 | Classical ML model | Rule-based and LLM classification | Train TF-IDF plus Logistic Regression on independently labeled message–signal pairs. |
| P0 | Independent test set | `scripts/eval-triage.js` | Create an anonymized, frozen holdout dataset before further prompt tuning. |
| P0 | Baseline comparison | `DECISIONS.md` | Compare keyword rules, classical ML, GPT-OSS and the verified cascade on identical cases. |
| P0 | Experiment tracking | `DECISIONS.md` | Log model ID, prompt version, dataset hash, metrics and runtime in MLflow or versioned experiment records. |
| P0 | CI for models | `.github/workflows/ci.yml` | Configure Node.js tests and offline evaluation regression checks. |
| P1 | Deep learning training | `server/ttsKokoro.js` | Fine-tune a small pretrained text classifier on sufficiently large, independently labeled data. |
| P1 | Feature pipeline | `server/agents/extractionAgent.js` | Build a reproducible feature transformation pipeline for sender, subject, body and entities. |
| P1 | Cross-validation | `scripts/eval-triage.js` | Add grouped cross-validation by message or sender domain. |
| P1 | Hyperparameter optimization | `server/config/env.js` | Compare classical-model configurations using training-only cross-validation. |
| P1 | Explainable ML | `server/agents/matchSignal.js` | Report influential TF-IDF features using classifier coefficients or SHAP. |
| P1 | Probability calibration | `server/agents/matchSignal.js` | Measure confidence reliability and calibrate a probabilistic classifier on separate validation data. |
| P1 | Drift detection | `server/agents/senderMemory.js` | Track changes in sender distributions, message lengths, predicted class ratios and vocabulary. |
| P1 | Model monitoring | `server/systemRoutes.js` | Add latency histograms, error counts, abstention rates and model-specific inference counters. |
| P1 | Model versioning | `server/config/env.js` | Record model ID, prompt hash and code revision with every saved prediction. |
| P1 | Containerization | `package.json` | Add Docker packaging and a health endpoint. |
| P2 | Semantic retrieval | `server/agents/findEmail.js` | Compare embedding-based retrieval against the existing lexical search. |
| P2 | Model registry | NOT FOUND | Register trained artifacts with associated metrics and version identifiers. |
| P2 | Inference optimization | `server/agents/orchestrator.js` | Benchmark a lightweight classifier that handles confident cases before LLM escalation. |

### The most valuable addition for your resume

I would extend the existing architecture with a classical ML baseline and a measurable model-selection experiment.

```text
      Independently labeled messages
                    │
                    ▼
        Leakage-controlled splitting
                    │
        ┌───────────┼────────────┐
        ▼           ▼            ▼
   Keyword rules  TF-IDF + LR   GPT-OSS
        │           │            │
        └───────────┼────────────┘
                    ▼
          Shared evaluation set
                    │
                    ▼
        Precision · Recall · F1
        Latency · Cost · Errors
```

This would create evidence across classical ML, NLP, model comparison, validation and GenAI inference within the same project.

The existing 120-pair historical sample is useful for prototyping. Its suitability for reliable model training and generalization claims would need to be established separately.

---

# Final resume recommendation

### Project title

**DailyEz — AI-Powered Message Classification and Multimodal Intelligence System**

### Technology stack

`GPT-OSS · Gemini · Whisper · Kokoro · ONNX · Groq · Node.js · Express · MongoDB · React · TypeScript`

### Which roles does this project support?

| Target role | Current project fit |
|---|---|
| AI Engineer | Strong |
| Generative AI Engineer | Strong |
| Applied AI Engineer | Strong |
| NLP Engineer | Strong for inference and integration |
| AI/ML Engineer | Moderate |
| Machine Learning Engineer | Partial |
| Deep Learning Engineer | Partial |
| MLOps Engineer | Limited |
| Data Scientist | Limited |
| ML Research Engineer | Limited |

**My recommendation:** Keep DailyEz as your flagship applied AI project. For an AI/ML Engineer resume, complement it with a project demonstrating supervised training, numerical feature engineering, cross-validation, hyperparameter optimization and reproducible model comparisons.

Alternatively, adding those capabilities directly to DailyEz would give you a coherent end-to-end ML engineering story covering data collection, preprocessing, training, evaluation, inference and deployment.
