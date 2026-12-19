# MedMind — Forward Deployed Engineer

## Resume bullets

- Supported English, Hindi and Telugu users with 3 localized interface paths for symptom entry, conversational follow-up and facility search.
- Ranked up to 10 nearby hospital records by connecting browser geolocation to an Overpass query covering a 10,000-meter radius.
- Standardized symptom responses for rendering by mapping generated JSON into 4 action labels and a bounded 1–5 urgency field.
- Preserved localized feedback across 3 languages during provider failures by implementing fallback text independently of live Gemini responses.

## Customer-scenario interview stories

### 1. How would you demo when translation quality is uncertain?

**Problem.** Users may prefer different languages. **Ambiguity.** Translated interface text does not prove equivalent model behavior. **Decision.** Walk through the same synthetic fixture in each language. **Outcome.** Three interface choices are implemented. Independent language acceptance remains open.

[src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts) · [src/utils/translations.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/translations.ts) · [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts)

### 2. What if location permission is denied?

**Problem.** A nearby list needs coordinates. **Ambiguity.** A user may decline access or the browser may lack support. **Decision.** Expose permission and error states. **Outcome.** The UI can signal missing location instead of assuming a coordinate. Add manual area search for a field pilot.

[src/components/HospitalFinder.tsx:18-90](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx#L18-L90)

### 3. What would you tell a stakeholder during a provider outage?

**Problem.** The UI can display a plausible generic response. **Ambiguity.** A user could confuse it with live inference. **Decision.** Explain the fallback and propose a visible outage state. **Outcome.** Existing localized text is inspectable. Clinical reliability has not been established.

[src/services/geminiService.ts:102-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L102-L168)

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

1. [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) · [src/utils/translations.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/translations.ts) · [src/App.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/App.tsx)
2. [src/components/HospitalFinder.tsx:31-122](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx#L31-L122)
3. [src/services/geminiService.ts:102-129](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L102-L129) · [src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts)
4. [src/services/geminiService.ts:130-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L130-L168) · [src/utils/translations.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/translations.ts)

### Role-specific findings

| Capability | File path | What it proves |
|---|---|---|
| User workflow | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) · [src/App.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/App.tsx) · [src/components/SymptomChecker.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/SymptomChecker.tsx) · [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx) | Intended users can enter a question, switch languages and find facilities without manually combining separate interfaces. This is a proposed workflow benefit. Time saved, diagnoses and user adoption are NOT FOUND. |
| Messy inputs | [src/services/geminiService.ts:41-129](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L41-L129) · [src/components/HospitalFinder.tsx:63-122](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx#L63-L122) | Free text becomes requested JSON, then typed UI fields. Location search maps external results to name, coordinates and distance. Provider errors and location permission use separate paths. Webhooks and OAuth are NOT FOUND. |
| MVP and scope | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) · [package.json](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/package.json) · [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) | The MVP demonstrates a browser experience and external calls. A clinical integration, records backend, verified single sign-on and operational SLA are NOT FOUND. A same-day commit history cannot establish build duration. |
| Setup and handoff | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) · [package.json](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/package.json) · [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) | Run npm ci then npm run dev. Use the Vite URL, select a language and walk through synthetic examples. Test permission denial and recovery. A developer must replace the placeholder integration with a managed server-side gateway before live use. |
| Trust and compliance | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) · [src/components/ChatBot.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx) · [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) | Chat history and precise coordinates are sensitive inputs. Use a mock location and fabricated questions for demos. Verified consent retention, tenant isolation, compliance certification and human case review are NOT FOUND. |
| Acceptance criteria | [src/components/HospitalFinder.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx) · [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) | Use a mocked facility list. Count a false positive when a facility outside the fixed expected set appears. Measure fallback disclosure and localization separately. Avoid interpreting software checks as clinical outcomes. |
| Language coverage | [src/types/index.ts:1-26](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts#L1-L26) · [src/utils/translations.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/utils/translations.ts) · [src/services/geminiService.ts:130-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L130-L168) | English, Hindi and Telugu are declared. UI translations and localized fallback strings are separate from live model output. Translation quality and parity are NOT FOUND. |
| AI boundary | [src/services/geminiService.ts:8-40](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L8-L40) · [src/components/ChatBot.tsx:36-63](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/ChatBot.tsx#L36-L63) | The browser requests gemini-1.5-flash through GoogleGenerativeAI. The service exposes separate analysis and chat methods. A frontend credential placeholder means this checkout alone cannot establish working inference. |
| Result contract | [src/services/geminiService.ts:102-168](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts#L102-L168) · [src/types/index.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/types/index.ts) | The parser extracts JSON and normalizes fields. It clamps confidence to 0–100 and urgency to 1–5, with 4 allowed action labels. A generic fallback can emit fixed confidence 60 and urgency 2. Those numbers are not measured probabilities. |
| Location connector | [src/components/HospitalFinder.tsx:31-122](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/components/HospitalFinder.tsx#L31-L122) | Requests browser geolocation, queries Overpass for hospitals within 10,000 meters and sorts by distance, returning at most 10. Distance is not travel time. Facility availability, accuracy and freshness are NOT FOUND. |
| Runtime and demo | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) · [package.json](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/package.json) · [src/App.tsx](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/App.tsx) | README links a Hugging Face Space. package-lock.json resolves React 18.3.1, TypeScript 5.6.3 and Vite 5.4.8. Static distribution files are tracked. Hosted revision and live availability are NOT FOUND. |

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
| Customer handoff | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) | Write a one-page pilot brief with workflow owner, failure modes, acceptance tests and a rollback contact. |
| Enterprise sign-in | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) | Introduce identity-provider login with separate roles, then test access isolation using two synthetic accounts. |
| Private deployment | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) | Document a single-host container profile, required outbound connections and a data-flow diagram before a VPC trial. |
| Monitoring | [README.md](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/README.md) | Track time to first successful task, dependency failures and unresolved cases with a named escalation owner. |
| Safety review | [src/services/geminiService.ts](https://github.com/charan270469/MedMind/blob/bd838d96711488795a4ac4259619b08b7f0b6c0b/src/services/geminiService.ts) | Disable inferred scores on outage, add explicit provider status and require appropriate expert review before any real-user pilot. |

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
