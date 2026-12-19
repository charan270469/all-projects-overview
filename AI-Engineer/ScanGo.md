# ScanGo — AI Engineer

## Resume bullets

- Grounded retail questions in 2 Supabase tables by joining store inventory to product barcodes and falling back to local catalog data.
- Integrated 2 Groq models for shopping assistance, combining Whisper speech transcription with Llama responses scoped to selected-store context.
- Supported 3 shopping input paths by connecting typed queries, recorded audio and text-list attachments to the store assistant.
- Specified 7 response rules for the shopping assistant covering category lists, product comparisons, uploaded lists and unavailable items.

## Design interview questions

### 1. Why use relational context instead of vector retrieval?

Price and stock have store-specific keys. Exact joins preserve those fields but sending an entire catalog increases tokens. Retrieve only the requested store and matched products first.

[src/services/ai.service.ts:42-92](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L42-L92) · [supabase/schema.sql](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/supabase/schema.sql)

### 2. How do you keep answers grounded?

The prompt asks for details missing from its own inventory projection. Return explicit unknown values and test absent SKUs, rather than rewarding confident but unsupported answers.

[src/services/ai.service.ts:93-115](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L93-L115)

### 3. What should happen if the source goes offline?

Local data keeps a demo usable. It may be stale, so label the source and prevent sample prices from being treated as purchase commitments.

[src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) · [src/services/product.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/product.service.ts)

## ATS keywords

| Keyword | Source |
|---|---|
| Groq | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) |
| llama-3.3-70b-versatile | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) |
| whisper-large-v3 | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) |
| Supabase | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) |
| system | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) |
| user | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) |
| MediaRecorder | [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) |
| FileReader | [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) |
| React | [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) |
| TypeScript | [tsconfig.json](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/tsconfig.json) |
| BarcodeDetector | [src/components/Scanner/Scanner.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Scanner/Scanner.tsx) |
| store_inventory | [supabase/schema.sql](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/supabase/schema.sql) |

## Evidence and scope

[scango_modified at 1e16a36](https://github.com/charan270469/scango_modified/tree/1e16a367df6cd56bf741cdd4b2f2433481d11c8f) · 92 tracked files · 22 commits reachable from the audited revision. The commit dates span 2026-02-06 to 2026-12-13. Total development time is **NOT FOUND**.

This is a project-level audit of the entire collaborative **scango_modified** fork, including the shopper app, cashier and guard terminal, server and data layer. Git history includes Charan’s UI change [f4ad96b](https://github.com/charan270469/scango_modified/commit/f4ad96b) and design and requirements documents [704ad8b](https://github.com/charan270469/scango_modified/commit/704ad8b) and [b18afd6](https://github.com/charan270469/scango_modified/commit/b18afd6). Describe shared delivery accurately. Real payments, shrink reduction, shopper adoption and production security certification are **NOT FOUND**.

### Bullet sources

1. [src/services/ai.service.ts:42-92](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L42-L92)
2. [src/services/ai.service.ts:93-140](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L93-L140) · [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx)
3. [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) · [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts)
4. [src/services/ai.service.ts:93-115](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L93-L115)

### Role-specific findings

| Capability | File path | What it proves |
|---|---|---|
| Inventory augmentation | [src/services/ai.service.ts:42-92](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L42-L92) | Fetch product_master and filter store_inventory by store ID. Join by barcode with Array.find. The local fallback joins by product ID. The system prompt includes a full inventory string, fixed reviews and offers, and optional file text when a store is selected. |
| Inference | [src/services/ai.service.ts:93-140](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L93-L140) · [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) | Groq llama-3.3-70b-versatile receives system instructions and a user query. whisper-large-v3 transcribes recorded audio to text. FileReader supports text and CSV inputs. Missing speech configuration or a transcription error can return empty text. |
| Grounding risk | [src/services/ai.service.ts:42-115](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L42-L115) | Rules request price and availability based on supplied inventory. They also ask for aisle, shelf and expiry, fields absent from the formatted product rows. Recommendations can mix demo offers with live stock. Label data provenance and suppress missing attributes. |
| Context and memory | [src/components/Chat/ChatInterface.tsx:138-165](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx#L138-L165) · [src/services/ai.service.ts:93-115](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L93-L115) | The component sends the latest text, store ID and optional attachment. Full prior chat messages, summary memory, few-shot demonstrations, provider JSON Schema, function calls and token streaming are NOT FOUND. |
| Retrieval design | [src/services/ai.service.ts:42-92](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts#L42-L92) · [src/services/product.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/product.service.ts) | Direct relational context with deterministic store selection. Embeddings, vector store, chunking, semantic reranking, citation IDs and hybrid search are NOT FOUND. The barcode product service is distinct from the prompt join. |
| Orchestration | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) · [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) | UI events call asynchronous helpers. This is a bounded assistant interaction. Planning loops, multi-agent coordination, MCP and approval tools are NOT FOUND. |
| Reliability and delivery | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) · [package.json](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/package.json) · [server/index.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.ts) | The client handles missing configuration and errors. The browser directly configures Groq. A server-side model gateway, quotas, calibrated confidence, automated evals, retries, tracing, Docker and CI are NOT FOUND. |
| Evaluation design | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) · [supabase/schema.sql](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/supabase/schema.sql) | For a frozen catalog label each query with expected store and barcodes. Mark a retrieval hit only when the relevant barcode is present in the joined context, then evaluate generated price and availability separately. |
| Capture and mapping | [src/components/Scanner/Scanner.tsx:14-29](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Scanner/Scanner.tsx#L14-L29) · [src/services/product.service.ts:5-42](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/product.service.ts#L5-L42) | Browser BarcodeDetector requests ean_13, upc_a, code_128 and qr_code. The product service looks up a master barcode and store inventory. Missing store pricing falls back to base MRP with zero discount. Missing configuration can select local data. |
| Schema | [supabase/schema.sql](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/supabase/schema.sql) | The SQL defines product_master, store_inventory, receipts and employees. Inventory uses a composite store and barcode key, product reference and cascading delete. Receipt number is unique. RLS declarations alone do not demonstrate role isolation. |
| Payment boundary | [server/index.ts:38-52](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.ts#L38-L52) · [server/routes/orders.ts:44-72](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/orders.ts#L44-L72) · [server/routes/cashier.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/cashier.ts) · [server/routes/guard.ts:9-45](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/guard.ts#L9-L45) | OTP routes return bypass responses. Checkout creates an order and waits for confirmation. A non-cash method can trigger automatic paid status. Cashier marking and guard verification are separate routes. Independent payment settlement is NOT FOUND. |
| Receipt semantics | [src/services/qrParser.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/qrParser.ts) · [server/routes/guard.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/guard.ts) | The parser checks string orderHash, txHash and receiptNumber. The guard rejects OFFLINE orders, checks isValid, calls verifyOrder and waits. Atomic single-use behavior under concurrency is not verified by these client-side contract calls. |
| Runtime | [package.json](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/package.json) · [scango-guard/package.json](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/package.json) · [server/index.ts:56-77](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.ts#L56-L77) · [src/services/config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/config.ts) · [src/services/checkout.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/checkout.ts) | The main server script starts server/index.ts over HTTPS on default port 5000. The API base defaults to HTTP 5000 and a separate helper uses 3001. Align the active client base and trusted test certificate before a demo. The guard has its own package. |
| Demo status | [README.md:7](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/README.md#L7) · [SETUP.md](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/SETUP.md) | README links a Netlify MVP. Availability and correspondence to this fork revision are NOT FOUND. Use synthetic orders and isolated test services only. |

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

Commands are proposed checks from the audited checkout unless stated otherwise. No live provider, deployment or customer benchmark was run for this report. Use synthetic inputs and test accounts.

## Gaps and smallest fixes

| Gap | Evidence boundary | Proposed first change |
|---|---|---|
| Cost | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) | Replace full-catalog serialization with a bounded projection and compare identical queries. |
| Guardrails | [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) | Validate price and stock against returned rows and mark unsupported fields unknown. |
| Evals and tracing | [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) · [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) | Capture query type, store, source and elapsed time with synthetic golden cases. |
| MCP | [src/services/product.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/product.service.ts) | Expose a read-only product lookup behind an authenticated service if a second client needs it. |

## Repository inventory

[Tracked tree](https://github.com/charan270469/scango_modified/tree/1e16a367df6cd56bf741cdd4b2f2433481d11c8f). NOT FOUND means the audited snapshot did not establish the claim. Stored results, implementation defaults and proposed measurements are distinct.

<details><summary>HTTP declarations by source file</summary>

Router paths are shown before mounting. Separate entry points can duplicate paths.

- [scango-guard/server/index.js](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/server/index.js) — POST `/api/send-otp`
- [scango-guard/server/index.js](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/server/index.js) — POST `/api/verify-otp`
- [server/index.js](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.js) — POST `/api/send-otp`
- [server/index.js](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.js) — POST `/api/verify-otp`
- [server/index.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.ts) — POST `/api/send-otp`
- [server/index.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.ts) — POST `/api/verify-otp`
- [server/routes/cashier.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/cashier.ts) — POST `/mark-paid`
- [server/routes/guard.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/guard.ts) — POST `/verify-exit`
- [server/routes/orders.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/orders.ts) — POST `/checkout`
- [server/routes/users.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/users.ts) — GET `/:walletAddress`

</details>

<details><summary>Physical lines by source file</summary>

Includes comments and blanks. Excludes generated distributions, dependencies, styles and data files.

- [data/sqlDb.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/data/sqlDb.ts) — 273
- [scango-guard/App.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/App.tsx) — 380
- [scango-guard/data/sqlDb.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/data/sqlDb.ts) — 224
- [scango-guard/index.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/index.tsx) — 16
- [scango-guard/server/index.js](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/server/index.js) — 61
- [scango-guard/services/apiService.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/services/apiService.ts) — 138
- [scango-guard/services/blockchainService.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/services/blockchainService.ts) — 113
- [scango-guard/services/supabase.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/services/supabase.ts) — 23
- [scango-guard/src/vite-env.d.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/src/vite-env.d.ts) — 1
- [scango-guard/types.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/types.ts) — 50
- [scango-guard/vite.config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/vite.config.ts) — 30
- [scripts/verify_blockchain_reward.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scripts/verify_blockchain_reward.ts) — 36
- [scripts/verify_blockchain_reward_manual.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scripts/verify_blockchain_reward_manual.ts) — 65
- [scripts/verify_frontend_update.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scripts/verify_frontend_update.ts) — 61
- [server/certs.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/certs.ts) — 28
- [server/index.js](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.js) — 61
- [server/index.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.ts) — 77
- [server/routes/cashier.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/cashier.ts) — 45
- [server/routes/guard.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/guard.ts) — 57
- [server/routes/orders.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/orders.ts) — 136
- [server/routes/users.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/users.ts) — 17
- [server/services/blockchain.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/services/blockchain.ts) — 41
- [server/services/blockchainReward.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/services/blockchainReward.service.ts) — 98
- [server/store/users.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/store/users.ts) — 17
- [services/apiService.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/services/apiService.ts) — 129
- [services/config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/services/config.ts) — 6
- [services/supabase.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/services/supabase.ts) — 23
- [src/app/App.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/app/App.tsx) — 290
- [src/app/router.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/app/router.tsx) — 0
- [src/components/CartItem.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/CartItem.tsx) — 28
- [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) — 286
- [src/components/OrderQRCode.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/OrderQRCode.tsx) — 63
- [src/components/Scanner/Scanner.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Scanner/Scanner.tsx) — 92
- [src/components/SystemArchitecture.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/SystemArchitecture.tsx) — 83
- [src/constants/index.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/constants/index.ts) — 11
- [src/index.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/index.tsx) — 17
- [src/pages/Cart.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Cart.tsx) — 67
- [src/pages/Categories.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Categories.tsx) — 126
- [src/pages/Checkout.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Checkout.tsx) — 119
- [src/pages/Employee.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Employee.tsx) — 249
- [src/pages/History.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/History.tsx) — 434
- [src/pages/Home.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Home.tsx) — 245
- [src/pages/Login.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Login.tsx) — 297
- [src/pages/Profile.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Profile.tsx) — 154
- [src/pages/QR.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/QR.tsx) — 210
- [src/pages/Scan.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Scan.tsx) — 155
- [src/pages/StoreSelect.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/StoreSelect.tsx) — 78
- [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) — 140
- [src/services/api.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/api.ts) — 323
- [src/services/blockchain.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/blockchain.ts) — 11
- [src/services/checkout.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/checkout.ts) — 11
- [src/services/config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/config.ts) — 6
- [src/services/product.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/product.service.ts) — 56
- [src/services/qrParser.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/qrParser.ts) — 46
- [src/services/reward.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/reward.service.ts) — 45
- [src/services/supabase.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/supabase.ts) — 23
- [src/types/index.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/types/index.ts) — 36
- [src/types/order.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/types/order.ts) — 45
- [src/types/product.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/types/product.ts) — 17
- [src/vite-env.d.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/vite-env.d.ts) — 1
- [supabase/schema.sql](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/supabase/schema.sql) — 127
- [vite.config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/vite.config.ts) — 26

</details>

<details><summary>Numeric reference by file</summary>

Distinct short numeric tokens from selected source and documentation, including configuration and example values. Signs, units and compound literals require the linked context. These are not measured outcomes. The command below lists every digit run in tracked text, including lockfiles and notebook metadata, locally.

```sh
git grep -nI -o -E "[0-9]+([.][0-9]+)?" HEAD --
```

- [DOCUMENTATION.md](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/DOCUMENTATION.md) — 1, 2, 3, 19
- [README.md](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/README.md) — 1, 2, 3, 19, 5000
- [SETUP.md](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/SETUP.md) — 1, 1.23, 2, 3, 4, 5, 6, 7, 8, 9, 192.168, 1234, 5000, 5173, 5174, 123456
- [design.md](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/design.md) — 1, 2, 3, 4, 5, 10, 8192
- [requirements.md](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/requirements.md) — 0, 0.344, 0.37, 0.563, 1, 1.20, 1.4, 2, 2.0, 2.1, 2.39, 2.8, 2.93, 3, 4, 4.18, 4.2, 4.20, 4.21, 5, 5.1, 5.3, 5.5, 5.9, 6.16, 7, 7.3, 10, 17.2, 18.2, 19.2
- [scango-guard/App.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/App.tsx) — 0, 1, 1.02, 1.5, 2, 3, 4, 6, 7.2, 8, 10, 12, 14, 16.7, 16.8, 18, 20, 24, 27, 32, 48, 50, 52, 60, 64, 80, 90, 95, 100, 300, 400, 500, 600, 700, 720, 800, 900, 1280, 5000
- [scango-guard/server/index.js](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/server/index.js) — 400, 500, 3000
- [scango-guard/services/apiService.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/services/apiService.ts) — 500, 5000
- [scango-guard/services/blockchainService.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/services/blockchainService.ts) — 0, 1, 2, 3, 500, 1000
- [scango-guard/services/supabase.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/services/supabase.ts) — 54321
- [scango-guard/vite.config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scango-guard/vite.config.ts) — 0.0, 5174
- [scripts/verify_blockchain_reward.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scripts/verify_blockchain_reward.ts) — 0, 2, 100, 1000
- [scripts/verify_blockchain_reward_manual.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scripts/verify_blockchain_reward_manual.ts) — 1, 2, 18, 100, 1000
- [scripts/verify_frontend_update.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/scripts/verify_frontend_update.ts) — 1, 18, 50
- [server/certs.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/certs.ts) — 365
- [server/index.js](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.js) — 400, 500, 3000
- [server/index.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/index.ts) — 5000
- [server/routes/cashier.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/cashier.ts) — 400, 500
- [server/routes/guard.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/guard.ts) — 400, 403, 500
- [server/routes/orders.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/routes/orders.ts) — 0, 0.5, 1, 2, 2.5, 3, 4, 4.1, 4.2, 5, 16, 100, 250, 400, 500
- [server/services/blockchain.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/services/blockchain.ts) — 1, 2, 16, 8545
- [server/services/blockchainReward.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/services/blockchainReward.service.ts) — 0, 1, 2, 3, 4, 18, 66
- [server/store/users.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/server/store/users.ts) — 0
- [services/apiService.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/services/apiService.ts) — 1, 2, 3, 5, 8, 300, 450, 500, 600, 800, 1250, 2000
- [services/config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/services/config.ts) — 10.123, 12.12, 2000, 5000
- [services/supabase.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/services/supabase.ts) — 54321
- [src/app/App.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/app/App.tsx) — 0, 1, 2, 4, 6, 16, 50, 400, 2500, 3000
- [src/components/CartItem.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/CartItem.tsx) — 1, 2, 3, 4, 6, 14, 16, 50, 100, 400, 600, 800
- [src/components/Chat/ChatInterface.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Chat/ChatInterface.tsx) — 0, 1, 1.5, 2, 3, 4, 6, 10, 14, 18, 20, 28, 50, 75, 80, 85, 90, 95, 100, 150, 200, 300, 400, 500, 600, 800
- [src/components/OrderQRCode.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/OrderQRCode.tsx) — 0, 1, 2, 3, 4, 8, 24, 100, 160, 200, 300, 400
- [src/components/Scanner/Scanner.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/Scanner/Scanner.tsx) — 0, 2, 4, 8, 10, 30, 40, 48, 64, 80, 400, 500, 1080, 1920
- [src/components/SystemArchitecture.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/components/SystemArchitecture.tsx) — 0.5, 1, 001, 2, 3, 4, 8, 10, 50, 100, 123, 200, 500, 600, 700, 800, 900
- [src/constants/index.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/constants/index.ts) — 0.18, 18
- [src/pages/Cart.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Cart.tsx) — 0, 0.05, 1, 2, 3, 4, 6, 10, 20, 24, 50, 64, 100, 300, 400, 500, 600, 800, 900
- [src/pages/Categories.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Categories.tsx) — 0, 0.5, 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 20, 40, 48, 90, 95, 100, 105, 400, 500, 800, 900
- [src/pages/Checkout.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Checkout.tsx) — 1, 2, 3, 4, 6, 8, 20, 24, 50, 70, 100, 200, 600, 800
- [src/pages/Employee.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Employee.tsx) — 1, 2, 3, 4, 6, 8, 10, 20, 24, 30, 32, 48, 50, 60, 80, 110, 180, 400, 500, 700, 800, 900
- [src/pages/History.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/History.tsx) — 0, 0.5, 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 16, 20, 24, 30, 40, 48, 50, 60, 90, 95, 100, 200, 300, 400, 500, 600, 700, 800
- [src/pages/Home.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Home.tsx) — 00, 0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 16, 20, 24, 30, 32, 40, 44, 50, 90, 95, 100, 300, 400, 500, 600, 700, 800, 900, 5000
- [src/pages/Login.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Login.tsx) — 0, 0.98, 1, 001, 2, 3, 4, 6, 8, 10, 16, 20, 21, 24, 30, 32, 40, 48, 50, 70, 72, 80, 91, 100, 120, 200, 300, 400, 500, 600, 700, 800, 900, 43210, 98765, 123456
- [src/pages/Profile.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Profile.tsx) — 0, 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20, 28, 32, 40, 50, 90, 95, 100, 200, 250, 300, 400, 700, 800, 900
- [src/pages/QR.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/QR.tsx) — 0, 1, 2, 3, 4, 6, 7.2, 8, 10, 12, 14, 16, 16.7, 16.8, 20, 24, 27, 32, 40, 48, 50, 52, 100, 160, 200, 300, 400, 500, 600, 700, 800, 900, 2500, 3000, 5000
- [src/pages/Scan.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/Scan.tsx) — 0, 0.5, 0.98, 1, 1.5, 2, 3, 4, 6, 8, 10, 12, 14, 18, 20, 24, 30, 40, 50, 60, 80, 100, 180, 200, 300, 400, 500, 600, 700, 800, 900
- [src/pages/StoreSelect.tsx](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/pages/StoreSelect.tsx) — 0.98, 1, 1.5, 002, 2, 3, 003, 4, 6, 10, 16, 20, 50, 70, 95, 100, 180, 300, 400, 500, 600, 700, 800
- [src/services/ai.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/ai.service.ts) — 0, 1, 2, 3, 3.3, 3.9, 4, 4.3, 4.5, 4.6, 4.7, 4.8, 4.9, 5, 6, 7, 10, 15, 20, 99.9
- [src/services/api.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/api.ts) — 0, 1, 001, 002, 2, 3, 003, 4, 6, 8, 12, 19.1197, 19.1860, 19.2183, 36, 72.8485, 72.9051, 72.9781, 200, 500, 600, 800, 1234, 3000, 100000, 123456, 900000
- [src/services/checkout.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/checkout.ts) — 3001
- [src/services/config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/config.ts) — 2000, 5000
- [src/services/product.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/product.service.ts) — 0, 1, 2, 3
- [src/services/qrParser.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/qrParser.ts) — 1, 2, 3, 4
- [src/services/reward.service.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/reward.service.ts) — 0, 1, 12, 18, 20
- [src/services/supabase.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/src/services/supabase.ts) — 54321
- [supabase/schema.sql](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/supabase/schema.sql) — 0, 1, 001, 002, 2, 3, 003, 4, 004, 5, 005, 6, 006, 7, 8, 10, 11, 12, 13, 14, 15, 17, 20, 22, 25, 28, 30, 80, 85, 90, 95, 100, 105, 110, 115, 125, 190, 200, 208, 240, 245, 1234
- [vite.config.ts](https://github.com/charan270469/scango_modified/blob/1e16a367df6cd56bf741cdd4b2f2433481d11c8f/vite.config.ts) — 5173

</details>
