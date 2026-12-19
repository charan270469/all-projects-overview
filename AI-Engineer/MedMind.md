# MedMind — AI Engineer

## Resume bullets

- Built a multilingual Gemini prototype with 2 prompt paths for structured symptom input and conversational follow-up across English, Hindi and Telugu.
- Normalized generated JSON into 4 allowed action categories and bounded urgency to a 1–5 scale for consistent interface rendering.
- Implemented fallback messages in 3 languages for model and parsing failures, preserving the interface’s expected response structure.
- Connected browser geolocation to Overpass search, ranking up to 10 hospital records by distance within a 10,000-meter query radius.

## Design interview questions

### 1. What is the difference between a well-formed result and a trustworthy one?

Parsing and bounds limit the values the UI sees. A fixed confidence on provider failure is especially misleading. Preserve availability with a clearly marked unavailable state and no fabricated score.

[src/services/geminiService.ts:102-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L102-L168)

### 2. How is chat context assembled?

The UI appends the current user text to history, then passes both current text and history. Joining that history into a prompt can duplicate the latest turn and grow cost. Bound the context and remove repeated input.

[src/components/ChatBot.tsx:35-62](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx#L35-L62) · [src/services/geminiService.ts:63-101](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L63-L101)

### 3. Does nearby search ground the response?

Overpass results power a separate list sorted by distance. The Gemini service does not include these results as cited evidence. Evaluate search and generation separately.

[src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) · [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts)

## ATS keywords

| Keyword | Source |
|---|---|
| GoogleGenerativeAI | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) |
| gemini-1.5-flash | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) |
| generateContent | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) |
| JSON.parse | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) |
| AnalysisResult | [src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts) |
| TypeScript | [tsconfig.app.json](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/tsconfig.app.json) |
| React | [src/App.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/App.tsx) |
| Vite | [package.json](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/package.json) |
| geolocation | [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) |
| fetch | [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) |
| useEffect | [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) |
| conversationHistory | [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx) |

## Evidence and scope

[MedMind at bd838d9](https://github.com/charan270469/MedMind/tree/bd838d96711488795a4ac4259619b08b7f0b6c0b) · 27 tracked files · 3 commits reachable from the audited revision. The commit dates span 2025-07-11 to 2025-07-11. Total development time is **NOT FOUND**.

A browser prototype for multilingual symptom input, conversational responses and nearby-facility search. Clinical validation, care delivery and health outcomes are **NOT FOUND**. `src/services/geminiService.ts:8-12` contains a placeholder credential. Live model availability and language-quality scores are **NOT FOUND**.

### Bullet sources

1. [src/services/geminiService.ts:8-100](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L8-L100) · [src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts) · [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx)
2. [src/services/geminiService.ts:102-129](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L102-L129) · [src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts)
3. [src/services/geminiService.ts:102-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L102-L168) · [src/utils/translations.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/translations.ts)
4. [src/components/HospitalFinder.tsx:31-122](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx#L31-L122)

### Role-specific findings

| Capability | File path | What it proves |
|---|---|---|
| Prompt design | [src/services/geminiService.ts:41-101](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L41-L101) | Single text prompts include role instructions, language choice and an example object with confidence, action and disclaimer fields. The chat prompt interpolates history. Dedicated system-role messages, labeled few-shot examples, provider-enforced schema and native tool calling are NOT FOUND. |
| Grounding and memory | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) · [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx) · [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) | Chat history is UI state. The hospital finder is a standalone geospatial query. RAG, embeddings, vector store, chunking, reranking, citations and persistent cross-session memory are NOT FOUND. |
| Orchestration | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) · [src/components/SymptomChecker.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/SymptomChecker.tsx) · [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx) | UI handlers await generateContent and process a complete response. Model token streaming, agent loops, automatic retries, multi-agent coordination and human approval gates are NOT FOUND. |
| Reliability | [src/services/geminiService.ts:102-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L102-L168) · [src/components/SymptomChecker.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/SymptomChecker.tsx) | A fallback can be produced after parsing or provider failure. TypeScript declarations and numerical bounds cannot validate the truth of generated content. Independent evidence checks and calibrated confidence are NOT FOUND. |
| Observability and production | [package.json](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/package.json) · [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) · [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) | Browser logs report failures. No model API backend, request budget, trace store, outcome evaluation dataset, model cache, Docker or CI was established. For testing use synthetic non-personal strings, not real patient data. |
| Language coverage | [src/types/index.ts:1-26](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts#L1-L26) · [src/utils/translations.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/translations.ts) · [src/services/geminiService.ts:130-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L130-L168) | English, Hindi and Telugu are declared. UI translations and localized fallback strings are separate from live model output. Translation quality and parity are NOT FOUND. |
| AI boundary | [src/services/geminiService.ts:8-40](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L8-L40) · [src/components/ChatBot.tsx:36-63](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx#L36-L63) | The browser requests gemini-1.5-flash through GoogleGenerativeAI. The service exposes separate analysis and chat methods. A frontend credential placeholder means this checkout alone cannot establish working inference. |
| Result contract | [src/services/geminiService.ts:102-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L102-L168) · [src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts) | The parser extracts JSON and normalizes fields. It clamps confidence to 0–100 and urgency to 1–5, with 4 allowed action labels. A generic fallback can emit fixed confidence 60 and urgency 2. Those numbers are not measured probabilities. |
| Location connector | [src/components/HospitalFinder.tsx:31-122](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx#L31-L122) | Requests browser geolocation, queries Overpass for hospitals within 10,000 meters and sorts by distance, returning at most 10. Distance is not travel time. Facility availability, accuracy and freshness are NOT FOUND. |
| Runtime and demo | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) · [package.json](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/package.json) · [src/App.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/App.tsx) | README links a Hugging Face Space. package-lock.json resolves React 18.3.1, TypeScript 5.6.3 and Vite 5.4.8. Static distribution files are tracked. Hosted revision and live availability are NOT FOUND. |

## Measurements and reproduction

### Reproducible provider measurements

Use an approved test build and synthetic queries. For this proposed instrumentation, wrap each awaited SDK round trip with `const start=performance.now()` and record `performance.now()-start` after success. Record failures separately. Extract input/output token counts from provider response usage when present. Do not guess counts from text length. In a local CSV use one row per user request with summed provider costs in USD from the actual invoice rates. Use a 1 for a correct expected result, 0 for incorrect, and leave unavailable measures empty.

```text
elapsed_ms,input_tokens,output_tokens,usd,calls,baseline_calls,hit
```
```python
import csv,math,statistics as st
with open("requests.csv",newline="",encoding="utf-8-sig") as f: rows=list(csv.DictReader(f))
def col(k): return [float(r[k]) for r in rows if r[k].strip()]
t=sorted(col("elapsed_ms"))
if t: print("p95 ms",t[math.ceil(.95*len(t))-1])
if col("usd"): print("USD per 1K requests",1000*st.mean(col("usd")))
if col("hit"): print("hit rate",st.mean(col("hit")))
if all(len(col(k))==len(rows) for k in ("calls","input_tokens","output_tokens")) and sum(col("calls")):
    print("tokens per call",(sum(col("input_tokens"))+sum(col("output_tokens")))/sum(col("calls")))
pairs=[int(r["baseline_calls"])-int(r["calls"]) for r in rows if r["baseline_calls"] and r["calls"]]
if pairs: print("calls avoided",sum(pairs))
```

Latency, token averages, billed cost per 1,000 requests, observed hit rate and calls avoided are **NOT FOUND**. Omit non-applicable fields. Keep model and input mix constant across comparisons.

Measure JSON contract success before normalization and fallback frequency separately. For a fixed mocked location, score whether the expected facility appears in the returned list. This is a location-search hit rate, not an LLM retrieval score.

Commands are proposed checks from the audited checkout unless stated otherwise. No live provider, deployment or customer benchmark was run for this report. Use synthetic inputs and test accounts.

## Gaps and smallest fixes

| Gap | Evidence boundary | Proposed first change |
|---|---|---|
| Evals | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) · [src/utils/translations.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/translations.ts) | Test malformed JSON, language matching and missing fields in all supported languages with synthetic inputs. |
| Guardrails | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) | Return a typed unavailable result with no percentage when inference fails. |
| Context and cost | [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx) | Deduplicate the latest message and set a bounded history budget. |
| Tracing | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) | Record provider duration, parser failures and fallback category without raw user input. |
| MCP | [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) | Only introduce a read-only location tool if an agent needs lookup. Keep explicit location consent. |

## Repository inventory

[Tracked tree](https://github.com/charan270469/MedMind/tree/bd838d96711488795a4ac4259619b08b7f0b6c0b). NOT FOUND means the audited snapshot did not establish the claim. Stored results, implementation defaults and proposed measurements are distinct.

<details><summary>Physical lines by source file</summary>

Includes comments and blanks. Excludes generated distributions, dependencies, styles and data files.

- [eslint.config.js](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/eslint.config.js) — 28
- [postcss.config.js](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/postcss.config.js) — 6
- [src/App.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/App.tsx) — 45
- [src/components/About.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/About.tsx) — 98
- [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx) — 236
- [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) — 319
- [src/components/Sidebar.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/Sidebar.tsx) — 99
- [src/components/SymptomChecker.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/SymptomChecker.tsx) — 263
- [src/main.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/main.tsx) — 10
- [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) — 181
- [src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts) — 32
- [src/utils/mockData.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/mockData.ts) — 98
- [src/utils/translations.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/translations.ts) — 118
- [src/vite-env.d.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/vite-env.d.ts) — 1
- [tailwind.config.js](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/tailwind.config.js) — 8
- [vite.config.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/vite.config.ts) — 10

</details>

<details><summary>Numeric reference by file</summary>

Distinct short numeric tokens from selected source and documentation, including configuration and example values. Signs, units and compound literals require the linked context. These are not measured outcomes. The command below lists every digit run in tracked text, including lockfiles and notebook metadata, locally.

```sh
git grep -nI -o -E "[0-9]+([.][0-9]+)?" HEAD --
```

- [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) — 5173
- [eslint.config.js](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/eslint.config.js) — 2020
- [src/App.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/App.tsx) — 1, 8, 50
- [src/components/About.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/About.tsx) — 0, 1, 2, 3, 4, 6, 7, 8, 12, 24, 50, 100, 200, 600, 700, 800, 900
- [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx) — 0, 1, 2, 3, 4, 5, 6, 50, 70, 100, 105, 200, 300, 400, 500, 600, 700, 900
- [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) — 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 25, 50, 100, 180, 200, 400, 600, 700, 800, 900, 6371, 10000, 300000
- [src/components/Sidebar.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/Sidebar.tsx) — 1, 2, 3, 4, 5, 6, 50, 64, 100, 200, 300, 500, 600, 700, 900
- [src/components/SymptomChecker.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/SymptomChecker.tsx) — 1, 2, 3, 4, 5, 6, 8, 32, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900
- [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) — 0, 1, 1.5, 2, 3, 4, 5, 6, 50, 60, 75, 100
- [src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts) — 1, 2, 3, 4, 5

</details>
