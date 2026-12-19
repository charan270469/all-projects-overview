# LoanLens — AI/ML Engineer

## Resume bullets

- Compared 3 base classifiers and a weighted ensemble on synthetic credit data, recording ensemble AUC 0.79823606271777 across 750 test rows.
- Reduced synthetic test calibration error from 0.09484742583432634 to 0.03180787367325496 with isotonic calibration while documenting the accompanying decline in ranking performance.
- Defined a 90-day delinquency target over 12 months and authored boundary checks distinguishing 89 from 90 days past due.
- Modeled synthetic loss severity and exposure with separate 220-tree random forests, using seeded targets and minimum leaf sizes of 6.

## Design interview questions

### 1. Why compare ranking and probability quality?

AUC assesses ordering while Brier and ECE assess probability behavior. The raw ensemble ranks better than the calibrated one, yet calibration reduces aggregate probability error. A model choice needs an agreed objective.

[model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json)

### 2. How would you check leakage?

Start with the decision date and exclude future outcomes from features. Confirm borrower separation and whether later outcome windows overlap earlier splits. The split totals make a row-level audit necessary.

[back/docs/training_data_contract.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/docs/training_data_contract.md) · [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) · [model_artifacts/pd/mock_from_env/data_quality.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/data_quality.json)

### 3. What does the simulation prove?

The generator derives future delinquency from a synthetic label, making the target contract testable. It cannot establish generalization to real applications. Repeat on independently collected, time-separated outcomes before drawing operational conclusions.

[back/scripts/generate_mock_training_and_train.py:25-48](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py#L25-L48) · [model_artifacts/pd/mock_from_env/manifest.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/manifest.json)

## ATS keywords

| Keyword | Source |
|---|---|
| Python | [back/scripts/generate_mock_training_and_train.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py) |
| NumPy | [back/scripts/generate_mock_training_and_train.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py) |
| pandas | [back/scripts/generate_mock_training_and_train.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py) |
| scikit-learn | [back/scripts/generate_mock_training_and_train.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py) |
| GradientBoostingClassifier | [back/scripts/generate_mock_training_and_train.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py) |
| RandomForestRegressor | [back/scripts/generate_mock_training_and_train.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py) |
| XGBoost | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) |
| LightGBM | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) |
| isotonic | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) |
| AUC | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) |
| Brier | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) |
| PSI | [model_artifacts/pd/mock_from_env/drift_report.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/drift_report.json) |

## Evidence and scope

[loanlens at acbaed5](https://github.com/charan270469/loanlens/tree/acbaed554e1ca152258d569f5a26d8ff80ad71d6) · 65 tracked files · 9 commits reachable from the audited revision. The commit dates span 2026-03-09 to 2026-04-13. Total development time is **NOT FOUND**.

This audit distinguishes stored experimental evidence from runnable services. The snapshot is **synthetic**. `back/scripts/retrain_pd_job.py:13-14` and `back/scripts/generate_mock_training_and_train.py:17-18` import `src.service.model_service`, which is missing from the tracked tree. Do not promise fresh training, live loan decisions, verified compliance or production traffic. Paths refer to the active pointer’s mock_from_env folder unless noted.

### Bullet sources

1. [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) · [model_artifacts/pd/mock_from_env/manifest.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/manifest.json)
2. [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json)
3. [back/docs/training_data_contract.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/docs/training_data_contract.md) · [back/tests/model_service/test_label_generation.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_label_generation.py)
4. [back/scripts/generate_mock_training_and_train.py:85-130](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py#L85-L130) · [model_artifacts/credit_risk/mock_training_diagnostics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/credit_risk/mock_training_diagnostics.json)

### Role-specific findings

| Capability | File path | What it proves |
|---|---|---|
| Modeling and search | [back/scripts/generate_mock_training_and_train.py:108-130](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py#L108-L130) · [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) | The legacy classifiers use offset seeds and the regressors use 220 trees, minimum leaf size 6 and n_jobs=-1. Learned weight selection, exact champion objective, optimizer, search method, class balancing and cross-validation are NOT FOUND. |
| Evaluation rationale | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) · [back/tests/model_service/test_calibration_and_promotion.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_calibration_and_promotion.py) | AUC and KS compare separation, Brier and log loss penalize probability errors, and ECE summarizes calibration. The configured gate checks aggregate and segment performance. A specific real-world cost function is NOT FOUND. |
| Interpretability | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) · [model_artifacts/pd/mock_from_env/drift_report.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/drift_report.json) | Credit-band comparisons expose variation and PSI records feature distribution change. SHAP, per-row explanations, confusion counts, protected-group fairness and uncertainty intervals are NOT FOUND. |
| GenAI | [front/src/api/client.js](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/api/client.js) · [readme.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/readme.md) | The frontend defines askRag and document-workflow requests. A tracked retrieval implementation, model provider calls linked to PD inference, neural training and a verified model-to-LLM handoff are NOT FOUND. |
| Packaging | [model_artifacts/pd/mock_from_env/model.pkl](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/model.pkl) · [model_artifacts/pd/mock_from_env/calibrator.pkl](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/calibrator.pkl) · [back/scripts/retrain_pd_job.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/retrain_pd_job.py) | Versioned model and calibrator files exist. API execution, batching, caching, runtime throughput, training duration and deployed monitoring are NOT FOUND. |
| Problem definition | [back/docs/training_data_contract.md:1-32](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/docs/training_data_contract.md#L1-L32) · [back/tests/model_service/test_label_generation.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_label_generation.py) · [model_artifacts/pd/mock_from_env/manifest.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/manifest.json) | Binary probability of default (PD) targets maximum delinquency of at least 90 days over the next 12 months. A boundary test contrasts 89 and 90. The mock data window spans 2022-01-01 to 2025-12-30. |
| Generation and lineage | [back/scripts/generate_mock_training_and_train.py:25-48](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py#L25-L48) · [back/scripts/generate_mock_training_and_train.py:160-181](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py#L160-L181) · [model_artifacts/pd/mock_from_env/manifest.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/manifest.json) | NumPy generates seeded timestamps, case IDs and borrower IDs. Default seed 42. Inputs and labels come from a missing synthetic builder. The generated delinquency values encode that label. This is not observed repayment performance. |
| Data checks | [model_artifacts/pd/mock_from_env/data_quality.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/data_quality.json) · [back/docs/training_data_contract.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/docs/training_data_contract.md) · [model_artifacts/pd/mock_from_env/feature_schema.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/feature_schema.json) | 5,000 initial and final rows, event rate 0.2436 and zero recorded removals for leakage or duplicates. These checks do not prove isolation between borrowers. CSV and Parquet are supported by the stated contract. |
| Features | [model_artifacts/pd/mock_from_env/feature_schema.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/feature_schema.json) · [back/tests/model_service/test_feature_pipeline.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_feature_pipeline.py) | 15 ordered features include debt-to-income, balances, recency, credit and delinquency indicators. Defaults and aliases are explicit. The feature test describes ordering and alias expectations. Exact fitting, encoding and scaling logic are NOT FOUND in the surviving trainer code. |
| Splits | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) · [model_artifacts/pd/mock_from_env/data_quality.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/data_quality.json) | The artifact records 1,201 train, 750 validation, 750 test and 0 out-of-time rows. The reported split sizes do not reconcile with 5,000 final rows. Exclusion details, actual split implementation and disjoint borrower validation are NOT FOUND. |
| Model families | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) · [back/scripts/generate_mock_training_and_train.py:108-130](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py#L108-L130) | The PD report compares logistic, XGBoost, LightGBM and a weighted ensemble. Separate legacy code fits gradient boosting classifiers and random forests for related credit-risk artifacts. Do not attribute the ensemble’s AUC to the legacy model. |
| Deployment boundary | [model_artifacts/pd/active_version.txt](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/active_version.txt) · [model_artifacts/pd/mock_from_env/manifest.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/manifest.json) · [front/src/api/client.js](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/api/client.js) · [model_artifacts/pd/mock_from_env/model_card.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/model_card.md) | The pointer reads mock_from_env while the manifest says candidate. Client calls for case evaluation and workflow jobs exist. A running server, proven deployment and successful live scoring are NOT FOUND. |

### Stored scorecard

Source: [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed5/model_artifacts/pd/mock_from_env/metrics.json). Each row reports a stored evaluation. No training or pickle loading was performed.

| Model and split | AUC | KS | Brier | Log loss | ECE | Event rate | Rows |
|---|---:|---:|---:|---:|---:|---:|---:|
| logistic validation | 0.7452231237322515 | 0.3683569979716024 | 0.20077308265723728 | 0.5840396084288809 | 0.20000920634909544 | 0.22666666666666666 | 750 |
| logistic test | 0.7955931263858094 | 0.45731707317073167 | 0.18429712229822287 | 0.5446434125815435 | 0.18925888222090587 | 0.23466666666666666 | 750 |
| xgboost validation | 0.7387728194726166 | 0.36896551724137927 | 0.18269265413357433 | 0.5484123915880755 | 0.12362534379897018 | 0.22666666666666666 | 750 |
| xgboost test | 0.7770727747861894 | 0.4236815014254039 | 0.15985882772139037 | 0.48899632104463275 | 0.08668803940465053 | 0.23466666666666666 | 750 |
| lightgbm validation | 0.721288032454361 | 0.3589249492900608 | 0.19010631103392242 | 0.6026658941024462 | 0.1368911934505752 | 0.22666666666666666 | 750 |
| lightgbm test | 0.7590077605321507 | 0.4189103579347482 | 0.164094217483266 | 0.5367928219060029 | 0.10421978702525915 | 0.23466666666666666 | 750 |
| ensemble validation | 0.7464401622718053 | 0.38417849898580125 | 0.17839878144648333 | 0.5315063050120178 | 0.11584350436464703 | 0.22666666666666666 | 750 |
| ensemble test | 0.79823606271777 | 0.4632166613873931 | 0.15435445245199386 | 0.4713996723685197 | 0.09484742583432634 | 0.23466666666666666 | 750 |
| Calibrated champion test | 0.7910100570161545 | 0.4456564776686728 | 0.14639511105479164 | 0.48033688254857765 | 0.03180787367325496 | 0.23466666666666666 | 750 |
| Baseline test | 0.5108984003801076 | 0.07738755147291734 | 0.23606962147806113 | 0.664550467185104 | 0.18087784370476406 | 0.23466666666666666 | 750 |
| Calibrated validation | 0.758975659229209 | 0.39411764705882346 | 0.145858562265167 | 0.44894105328792605 | 2.0000000029699967e-8 | 0.22666666666666666 | 750 |

The weighted ensemble uses logistic 0.3278789386574905, XGBoost 0.33469581702886425 and LightGBM 0.3374252443136454. Isotonic calibration lowers test ECE and Brier while test AUC and KS decrease and log loss increases. Near-zero validation ECE is not independent generalization evidence.

| Credit segment | Candidate AUC | Baseline AUC |
|---|---:|---:|
| credit_low | 0.7805500658761527 | 0.5312911725955204 |
| credit_mid | 0.8076651609260305 | 0.512987012987013 |
| credit_high | 0.7851893538135593 | 0.4883474576271187 |

The promotion gate records minimum AUC 0.68, minimum KS 0.22, maximum ECE 0.06 and maximum segment AUC drop 0.05. It reports promotable=true. A release gate is distinct from an individual decision threshold.

The separate `model_artifacts/credit_risk/mock_training_diagnostics.json` reports 5,000 rows, PD event rate 0.2436, LGD stage-one event rate 0.4068, stage-two mean 0.4042564618275609 and EAD mean 0.8431870800710407. These describe generated targets. Accuracy, F1, RMSE, production latency, actual losses avoided and live approval outcomes are **NOT FOUND**.

## Measurements and reproduction

### Inspect artifacts without deserializing them

```powershell
$pd='model_artifacts/pd'
$version=(Get-Content "$pd/active_version.txt" -Raw).Trim()
Get-ChildItem "$pd/$version" -Filter *.pkl | Select-Object Name,Length
Get-Content "$pd/$version/metrics.json" -Raw
Get-Content "$pd/$version/drift_report.json" -Raw
git ls-files back/src
```

The inventory measures serialized bytes. An empty final listing explains why the imports need restoration. Do not load untrusted pickle files. Training time is **NOT FOUND**. Once the missing package and dependencies are restored, run this in a disposable checkout with a new version and a synthetic snapshot matching `back/docs/training_data_contract.md`.

```powershell
$seconds=Measure-Command { python back/scripts/retrain_pd_job.py --data-path mock_lending_snapshot.csv --version local_bench; if ($LASTEXITCODE) {throw 'Training failed'} }
$seconds.TotalSeconds
```

### Score a fresh test run

AUC and aggregate ECE cannot reconstruct per-class F1. The following proposed Python helper expects a trusted local prediction callable that returns positive probabilities, a held-out pandas frame, aligned binary labels and a threshold chosen on validation data. Those runtime objects are **NOT FOUND** in the checkout. This snippet times serial single-row inference, including preprocessing inside the callable. Install psutil in the benchmark environment. RSS is sampled process memory, not isolated model allocation.

```python
import time, numpy as np, psutil
from sklearn.metrics import classification_report
def measure(predict, X, y, threshold):
    assert len(X)==len(y)>0
    predict(X.iloc[:1])
    proc=psutil.Process()
    times, scores, rss = [], [], []
    for i in range(len(X)):
        row=X.iloc[i:i+1]
        t=time.perf_counter()
        scores.append(float(np.asarray(predict(row)).reshape(-1)[0]))
        times.append(time.perf_counter()-t)
        rss.append(proc.memory_info().rss)
    print("p50/p95 ms",np.percentile(times,[50,95])*1000)
    print("serial rows/s",len(X)/sum(times),"max sampled RSS",max(rss))
    print(classification_report(y,np.asarray(scores)>=threshold,labels=[0,1],zero_division=0))
```

No runnable scoring adapter or test predictions were found. These measurements are conditional on restoring them.

Commands are proposed checks from the audited checkout unless stated otherwise. No live provider, deployment or customer benchmark was run for this report. Use synthetic inputs and test accounts.

## Gaps and smallest fixes

| Gap | Evidence boundary | Proposed first change |
|---|---|---|
| Reproducibility | [back/scripts/retrain_pd_job.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/retrain_pd_job.py) · [model_artifacts/pd/mock_from_env/manifest.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/manifest.json) | Restore the builder and trainer at the recorded revision and pin dependencies. |
| Validation | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) · [model_artifacts/pd/mock_from_env/data_quality.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/data_quality.json) | Save row-ID split manifests, exclusions and time boundaries. Assert no borrower or future-window overlap. |
| Explainability | [model_artifacts/pd/mock_from_env/metrics.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/metrics.json) | Attach example feature attribution and segment sample sizes to the model card. |
| Monitoring and CI | [model_artifacts/pd/mock_from_env/drift_report.json](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/drift_report.json) · [back/tests/model_service/test_calibration_and_promotion.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_calibration_and_promotion.py) | Replay a small deterministic fixture in CI and log drift alongside calibration on later labeled windows. |

## Repository inventory

[Tracked tree](https://github.com/charan270469/loanlens/tree/acbaed554e1ca152258d569f5a26d8ff80ad71d6). NOT FOUND means the audited snapshot did not establish the claim. Stored results, implementation defaults and proposed measurements are distinct.

<details><summary>Physical lines by source file</summary>

Includes comments and blanks. Excludes generated distributions, dependencies, styles and data files.

- [back/scripts/generate_mock_training_and_train.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py) — 230
- [back/scripts/retrain_pd_job.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/retrain_pd_job.py) — 43
- [back/tests/__init__.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/__init__.py) — 1
- [back/tests/model_service/__init__.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/__init__.py) — 1
- [back/tests/model_service/test_calibration_and_promotion.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_calibration_and_promotion.py) — 41
- [back/tests/model_service/test_feature_pipeline.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_feature_pipeline.py) — 33
- [back/tests/model_service/test_label_generation.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_label_generation.py) — 57
- [back/tests/model_service/test_shadow_mode_integration.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_shadow_mode_integration.py) — 66
- [front/src/App.jsx](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/App.jsx) — 378
- [front/src/api/client.js](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/api/client.js) — 119
- [front/src/components/Layout.jsx](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/components/Layout.jsx) — 21
- [front/src/components/SectionCard.jsx](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/components/SectionCard.jsx) — 17
- [front/src/components/Stepper.jsx](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/components/Stepper.jsx) — 29
- [front/src/main.jsx](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/main.jsx) — 11
- [front/vite.config.js](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/vite.config.js) — 13

</details>

<details><summary>Numeric reference by file</summary>

Distinct short numeric tokens from selected source and documentation, including configuration and example values. Signs, units and compound literals require the linked context. These are not measured outcomes. The command below lists every digit run in tracked text, including lockfiles and notebook metadata, locally.

```sh
git grep -nI -o -E "[0-9]+([.][0-9]+)?" HEAD --
```

- [COMPREHENSIVE_ANALYSIS.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/COMPREHENSIVE_ANALYSIS.md) — 0, 0.01, 0.02, 0.03, 0.104, 0.35, 0.552, 0.92, 0.95, 0.98, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.9, 2, 2.1, 2.2, 2.3, 3, 03, 3.10, 3.3, 4, 4.1, 4.2, 4.3, 4.4, 5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 7, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.9, 8, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 9, 9.36, 10, 10.1, 11, 13.0, 15, 19, 19.1, 20, 22, 30, 32, 35, 50, 52, 60, 70, 72, 75, 78.5, 80, 85, 90, 95, 95.2, 99, 100, 300, 384, 404, 720, 2026, 5173
- [ML_MODEL_INFO.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/ML_MODEL_INFO.md) — 000, 0.03, 0.032, 0.05, 0.06, 0.077, 0.146, 0.22, 0.40, 0.446, 0.45, 0.480, 0.51, 0.68, 0.79, 0.791, 0.84, 1, 01, 2, 3, 03, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 23.5, 24.36, 30, 32.8, 33.5, 33.7, 40.68, 90, 201, 750, 2022, 2025, 2026
- [TECH_AND_APIS_CHECKLIST.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/TECH_AND_APIS_CHECKLIST.md) — 1, 2, 3, 3.1, 3.3
- [WORKFLOW.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/WORKFLOW.md) — 0.0, 0.1, 1, 2, 2.1, 3, 3.1, 3.2, 3.3, 4, 5, 5.1, 5.2, 6, 7, 8, 9, 18, 127.0, 5173, 8000
- [back/docs/training_data_contract.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/docs/training_data_contract.md) — 0, 1, 12, 90
- [back/scripts/generate_mock_training_and_train.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/generate_mock_training_and_train.py) — 0, 0.0, 0.02, 0.04, 0.05, 0.06, 0.07, 0.08, 0.10, 0.12, 0.14, 0.15, 0.18, 0.2, 0.32, 0.35, 0.45, 0.48, 0.95, 0.98, 1.0, 1, 01, 1.2, 1.5, 2, 2.0, 3, 3.0, 4, 6, 6.0, 7, 8, 8.0, 42, 90, 100.0, 100, 181, 220, 365, 365.0, 400, 500, 2022, 5000
- [back/scripts/retrain_pd_job.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/scripts/retrain_pd_job.py) — 0, 1, 2
- [back/tests/model_service/test_calibration_and_promotion.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_calibration_and_promotion.py) — 0, 0.0, 0.03, 0.05, 0.08, 0.10, 0.12, 0.2, 0.25, 0.30, 0.35, 0.60, 0.62, 0.68, 0.70, 0.71, 0.75, 0.999, 1.0, 4, 42, 600
- [back/tests/model_service/test_feature_pipeline.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_feature_pipeline.py) — 0, 6, 71.0
- [back/tests/model_service/test_label_generation.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_label_generation.py) — 0, 01, 1, 02, 12, 31, 89, 90, 2025
- [back/tests/model_service/test_shadow_mode_integration.py](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/back/tests/model_service/test_shadow_mode_integration.py) — 00, 0, 1, 03, 5, 8, 10, 2026
- [front/src/App.jsx](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/App.jsx) — 0, 0.5, 1, 2, 2.5, 3, 4, 5, 6, 8, 10, 20, 30, 50, 90, 100, 200, 300, 400, 500, 600, 700, 800, 900
- [front/src/api/client.js](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/api/client.js) — 0.1, 127.0, 200, 8000
- [front/src/components/Stepper.jsx](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/src/components/Stepper.jsx) — 1, 2, 3
- [front/vite.config.js](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/front/vite.config.js) — 5173
- [model_artifacts/pd/20260301_152938/model_card.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/20260301_152938/model_card.md) — 01, 12, 30, 90, 2022, 2025
- [model_artifacts/pd/mock_from_env/model_card.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/model_artifacts/pd/mock_from_env/model_card.md) — 01, 12, 30, 90, 2022, 2025
- [ppt.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/ppt.md) — 1, 2, 3, 3.1, 3.10, 3.3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 30, 52
- [readme.md](https://github.com/charan270469/loanlens/blob/acbaed554e1ca152258d569f5a26d8ff80ad71d6/readme.md) — 0, 0.0, 0.054, 0.15, 0.45, 0.80, 1, 2, 3, 3.10, 3.1, 3.3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12.66, 12.74, 13, 14, 15, 16, 18, 19.1, 20, 22, 30, 100, 132, 135, 929, 1040, 2026, 8000

</details>
