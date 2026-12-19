# Heart Disease Prediction — ML Engineer

## Resume bullets

- Defined a binary classification workflow with a 20% test partition and fixed split seed 42 for tabular modeling experiments.
- Configured 4-fold cross-validation across 100 randomized forest settings and extracted feature importances from the selected estimator.
- Benchmarked support vector classifiers across 4 kernels and 10 regularization values, recording configuration-level scores for comparative analysis.
- Captured 100 epochs of neural training metrics alongside batched evaluation at batch size 32 to compare training and evaluation behavior.

## Design interview questions

### 1. What would you gate before release?

This project is offline. First establish a versioned source, training-only transforms, independent holdout and consistent loss. Do not turn a tuned notebook score into a deployment threshold.

[Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb)

### 2. How would you serve the same features?

A fitted preprocessing and estimator pipeline keeps encoded columns aligned. A fresh get_dummies call on each request can change dimensions. Validate the input schema and compare offline predictions to the packaged pipeline.

[Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb)

### 3. What would you monitor first?

Track missingness and source distribution before trusting outcome metrics. Dataset is one of the encoded features, so a change in source mix could change predictions even when aggregate accuracy looks stable.

[Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb)

## ATS keywords

| Keyword | Source |
|---|---|
| Python | [README.md](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/README.md) |
| NumPy | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| pandas | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| StandardScaler | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| train_test_split | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| KNeighborsClassifier | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| SVC | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| DecisionTreeClassifier | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| RandomForestClassifier | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| RandomizedSearchCV | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| TensorFlow | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |
| Keras | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) |

## Evidence and scope

[Heart_Disease_Prediction_project at 8e2d6b5](https://github.com/charan270469/Heart_Disease_Prediction_project/tree/8e2d6b5e84e50c273487f24972169784d7b29923) · 2 tracked files · 4 commits reachable from the audited revision. The commit dates span 2025-08-29 to 2025-08-31. Total development time is **NOT FOUND**.

An educational classification notebook. `Heart_Disease_Prediction.ipynb` references below use zero-based cell positions, including Markdown. The tracked tree contains this notebook and README only. Clinical validity, deployment and prospective impact are **NOT FOUND**. Use the modeling work as evidence and avoid a headline accuracy claim.

### Bullet sources

1. [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb)
2. [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb)
3. [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb)
4. [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb)

### Role-specific findings

| Capability | File path | What it proves |
|---|---|---|
| Role fit | [README.md](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/README.md) · [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Secondary modeling example for an ML Engineer resume. The repo contains a notebook and README. Production ML delivery evidence is NOT FOUND. |
| Selection and utility | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Accuracy is easy to compare but hides class-specific errors. The forest is the ensemble. Search spans estimator count. Class weights, resampling, probability calibration, explicit loss-based threshold selection and a cost matrix are NOT FOUND. |
| Explainability and fairness | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Sorted forest feature importances in cell 47 support inspection. Per-site performance, sex-group error rates, attribution stability, SHAP and row-level error review are NOT FOUND. |
| Serving and lifecycle | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) · [README.md](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/README.md) | Batch size 32 refers to neural training and evaluation. Serialization, HTTP inference, input validation service, caches, load balancing, model registry, static typing gates and scheduled retraining are NOT FOUND. |
| Reproducibility | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) · [README.md](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/README.md) | Seeded partition and tree settings are partial controls. Colab upload, absolute input path and missing dependency lock impede reproducibility. CI, automated data checks, distributed tracing and production drift alerts are NOT FOUND. |
| Data and target | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) · [README.md](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/README.md) | Cells 1, 6–7 and 20 describe UCI data, upload heart.csv in Colab and convert num > 0 into a binary target. The introduction mentions 14 columns and more than 300 examples. The actual CSV, checksum, exact fitted row count and class distribution are NOT FOUND. |
| Cleaning and features | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Cells 10 and 13 explore missing thal and ca, reload the original CSV, dummy-encode sex, cp, fbs, restecg, exang, slope, ca, thal and dataset, then drop remaining null rows. Scaling applies to age, trestbps, chol, thalch and oldpeak. No explicit ID exclusion beyond dropping the target is shown in cell 20. |
| Leakage and splitting | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Cell 13 fits the scaler and dummy vocabulary before cell 20 creates a 20% test split with random_state=42. No stratification is specified. Cells 25, 31 and 39 tune against the test data. Report the outputs as exploratory only. |
| Algorithms | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Cells 25–27 try k=1 through 39 then set k=8. Cell 31 varies C=1–10 and linear, polynomial, RBF and sigmoid kernels with polynomial degrees 3–9. Cells 39–41 try Gini and entropy then run Gini with max_features=14. Tree scores accumulate across criteria, so the reported second best index is ambiguous. |
| Random forest | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Cells 45 and 47 use RandomizedSearchCV with 100 iterations, 4 folds, accuracy scoring and n_estimators from range(1,1000,10). The forest and search omit fixed seeds. Cell 47 sorts impurity-based importances. Saved ranked values and a reproducible best estimator are NOT FOUND. |
| Deep learning | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Cells 51–54 define ReLU layers of 20, 25, 45 and 10 units, dropout 0.2 and 0.5, and 2 sigmoid outputs. Adam uses 0.001, batch size 32 and 100 epochs. SparseCategoricalCrossentropy expects logits here. The stored warning mentions softmax while the source uses sigmoid. Re-execute from a clean kernel after reconciling the head and loss. |

### Stored results and conflicting narrative

| Source in Heart_Disease_Prediction.ipynb | Evidence | Interpretation |
|---|---|---|
| 26–28 | Narrative around 91.8% KNN accuracy | No saved numerical output in the k=8 scoring cell. |
| 31, 33–36 | Linear C=6 prints 0.8855421686746988. RBF C=1 prints 0.7349397590361446 in the sweep and standalone run. | Prose reports about 90.2% and 90.1% for RBF. The saved search also reports C=2 for RBF. The test set was reused. |
| 39–41 | Search reports indices 15 and 65, entropy preferred. The separate Gini run prints 0.8012048192771084. | Prose says 85.2%. The code does not reset the scores between criteria. |
| 45–47 | Prose says approximately 86.8% with 100 trees. | No saved search score or holdout result in the forest cells. |
| 54–55 | Final training accuracy 0.6626 and loss 0.6275. Evaluation returns loss 0.6330263614654541 and accuracy 0.608433723449707. | The narrative claims roughly 95% training and 85.2% evaluation accuracy, loss 0.485 and 8 seconds. Output and text disagree. The printed 52 ms per evaluation step is not online request latency. |

Verified independent generalization accuracy, precision, per-class F1, ROC-AUC, calibration, external validation, reproducible end-to-end training time and runtime memory are **NOT FOUND**. RMSE is not the primary metric for this binary target.

<details><summary>Complete recorded SVC sweep and neural training output from cells 31 and 54</summary>

```text
Training model with kernel: linear, C: 1
Score for model with kernel linear, C: 1: 0.8493975903614458
Training model with kernel: linear, C: 2
Score for model with kernel linear, C: 2: 0.8614457831325302
Training model with kernel: linear, C: 3
Score for model with kernel linear, C: 3: 0.8493975903614458
Training model with kernel: linear, C: 4
Score for model with kernel linear, C: 4: 0.8674698795180723
Training model with kernel: linear, C: 5
Score for model with kernel linear, C: 5: 0.8674698795180723
Training model with kernel: linear, C: 6
Score for model with kernel linear, C: 6: 0.8855421686746988
Training model with kernel: linear, C: 7
Score for model with kernel linear, C: 7: 0.8795180722891566
Training model with kernel: linear, C: 8
Score for model with kernel linear, C: 8: 0.8795180722891566
Training model with kernel: linear, C: 9
Score for model with kernel linear, C: 9: 0.8674698795180723
Training model with kernel: linear, C: 10
Score for model with kernel linear, C: 10: 0.8674698795180723
Best choice of c for linear: 6
Training model with kernel: poly, C: 1, degree: 3
Score for model with kernel poly, C: 1, degree: 3: 0.7289156626506024
Training model with kernel: poly, C: 1, degree: 4
Score for model with kernel poly, C: 1, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 1, degree: 5
Score for model with kernel poly, C: 1, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 1, degree: 6
Score for model with kernel poly, C: 1, degree: 6: 0.6325301204819277
Training model with kernel: poly, C: 1, degree: 7
Score for model with kernel poly, C: 1, degree: 7: 0.6325301204819277
Training model with kernel: poly, C: 1, degree: 8
Score for model with kernel poly, C: 1, degree: 8: 0.6265060240963856
Training model with kernel: poly, C: 1, degree: 9
Score for model with kernel poly, C: 1, degree: 9: 0.6204819277108434
Best polynomial score: 3
Training model with kernel: poly, C: 2, degree: 3
Score for model with kernel poly, C: 2, degree: 3: 0.7289156626506024
Training model with kernel: poly, C: 2, degree: 4
Score for model with kernel poly, C: 2, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 2, degree: 5
Score for model with kernel poly, C: 2, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 2, degree: 6
Score for model with kernel poly, C: 2, degree: 6: 0.6325301204819277
Training model with kernel: poly, C: 2, degree: 7
Score for model with kernel poly, C: 2, degree: 7: 0.6445783132530121
Training model with kernel: poly, C: 2, degree: 8
Score for model with kernel poly, C: 2, degree: 8: 0.6445783132530121
Training model with kernel: poly, C: 2, degree: 9
Score for model with kernel poly, C: 2, degree: 9: 0.6325301204819277
Best polynomial score: 3
Training model with kernel: poly, C: 3, degree: 3
Score for model with kernel poly, C: 3, degree: 3: 0.7289156626506024
Training model with kernel: poly, C: 3, degree: 4
Score for model with kernel poly, C: 3, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 3, degree: 5
Score for model with kernel poly, C: 3, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 3, degree: 6
Score for model with kernel poly, C: 3, degree: 6: 0.6385542168674698
Training model with kernel: poly, C: 3, degree: 7
Score for model with kernel poly, C: 3, degree: 7: 0.6385542168674698
Training model with kernel: poly, C: 3, degree: 8
Score for model with kernel poly, C: 3, degree: 8: 0.6385542168674698
Training model with kernel: poly, C: 3, degree: 9
Score for model with kernel poly, C: 3, degree: 9: 0.6385542168674698
Best polynomial score: 3
Training model with kernel: poly, C: 4, degree: 3
Score for model with kernel poly, C: 4, degree: 3: 0.7228915662650602
Training model with kernel: poly, C: 4, degree: 4
Score for model with kernel poly, C: 4, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 4, degree: 5
Score for model with kernel poly, C: 4, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 4, degree: 6
Score for model with kernel poly, C: 4, degree: 6: 0.6385542168674698
Training model with kernel: poly, C: 4, degree: 7
Score for model with kernel poly, C: 4, degree: 7: 0.6506024096385542
Training model with kernel: poly, C: 4, degree: 8
Score for model with kernel poly, C: 4, degree: 8: 0.6385542168674698
Training model with kernel: poly, C: 4, degree: 9
Score for model with kernel poly, C: 4, degree: 9: 0.6325301204819277
Best polynomial score: 3
Training model with kernel: poly, C: 5, degree: 3
Score for model with kernel poly, C: 5, degree: 3: 0.7228915662650602
Training model with kernel: poly, C: 5, degree: 4
Score for model with kernel poly, C: 5, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 5, degree: 5
Score for model with kernel poly, C: 5, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 5, degree: 6
Score for model with kernel poly, C: 5, degree: 6: 0.6445783132530121
Training model with kernel: poly, C: 5, degree: 7
Score for model with kernel poly, C: 5, degree: 7: 0.6506024096385542
Training model with kernel: poly, C: 5, degree: 8
Score for model with kernel poly, C: 5, degree: 8: 0.6445783132530121
Training model with kernel: poly, C: 5, degree: 9
Score for model with kernel poly, C: 5, degree: 9: 0.6325301204819277
Best polynomial score: 3
Training model with kernel: poly, C: 6, degree: 3
Score for model with kernel poly, C: 6, degree: 3: 0.7228915662650602
Training model with kernel: poly, C: 6, degree: 4
Score for model with kernel poly, C: 6, degree: 4: 0.6807228915662651
Training model with kernel: poly, C: 6, degree: 5
Score for model with kernel poly, C: 6, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 6, degree: 6
Score for model with kernel poly, C: 6, degree: 6: 0.6445783132530121
Training model with kernel: poly, C: 6, degree: 7
Score for model with kernel poly, C: 6, degree: 7: 0.6506024096385542
Training model with kernel: poly, C: 6, degree: 8
Score for model with kernel poly, C: 6, degree: 8: 0.6385542168674698
Training model with kernel: poly, C: 6, degree: 9
Score for model with kernel poly, C: 6, degree: 9: 0.6325301204819277
Best polynomial score: 3
Training model with kernel: poly, C: 7, degree: 3
Score for model with kernel poly, C: 7, degree: 3: 0.7228915662650602
Training model with kernel: poly, C: 7, degree: 4
Score for model with kernel poly, C: 7, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 7, degree: 5
Score for model with kernel poly, C: 7, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 7, degree: 6
Score for model with kernel poly, C: 7, degree: 6: 0.6506024096385542
Training model with kernel: poly, C: 7, degree: 7
Score for model with kernel poly, C: 7, degree: 7: 0.6506024096385542
Training model with kernel: poly, C: 7, degree: 8
Score for model with kernel poly, C: 7, degree: 8: 0.6385542168674698
Training model with kernel: poly, C: 7, degree: 9
Score for model with kernel poly, C: 7, degree: 9: 0.6325301204819277
Best polynomial score: 3
Training model with kernel: poly, C: 8, degree: 3
Score for model with kernel poly, C: 8, degree: 3: 0.7228915662650602
Training model with kernel: poly, C: 8, degree: 4
Score for model with kernel poly, C: 8, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 8, degree: 5
Score for model with kernel poly, C: 8, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 8, degree: 6
Score for model with kernel poly, C: 8, degree: 6: 0.6506024096385542
Training model with kernel: poly, C: 8, degree: 7
Score for model with kernel poly, C: 8, degree: 7: 0.6506024096385542
Training model with kernel: poly, C: 8, degree: 8
Score for model with kernel poly, C: 8, degree: 8: 0.6385542168674698
Training model with kernel: poly, C: 8, degree: 9
Score for model with kernel poly, C: 8, degree: 9: 0.6325301204819277
Best polynomial score: 3
Training model with kernel: poly, C: 9, degree: 3
Score for model with kernel poly, C: 9, degree: 3: 0.7228915662650602
Training model with kernel: poly, C: 9, degree: 4
Score for model with kernel poly, C: 9, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 9, degree: 5
Score for model with kernel poly, C: 9, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 9, degree: 6
Score for model with kernel poly, C: 9, degree: 6: 0.6506024096385542
Training model with kernel: poly, C: 9, degree: 7
Score for model with kernel poly, C: 9, degree: 7: 0.6506024096385542
Training model with kernel: poly, C: 9, degree: 8
Score for model with kernel poly, C: 9, degree: 8: 0.6385542168674698
Training model with kernel: poly, C: 9, degree: 9
Score for model with kernel poly, C: 9, degree: 9: 0.6325301204819277
Best polynomial score: 3
Training model with kernel: poly, C: 10, degree: 3
Score for model with kernel poly, C: 10, degree: 3: 0.7228915662650602
Training model with kernel: poly, C: 10, degree: 4
Score for model with kernel poly, C: 10, degree: 4: 0.6746987951807228
Training model with kernel: poly, C: 10, degree: 5
Score for model with kernel poly, C: 10, degree: 5: 0.6445783132530121
Training model with kernel: poly, C: 10, degree: 6
Score for model with kernel poly, C: 10, degree: 6: 0.6506024096385542
Training model with kernel: poly, C: 10, degree: 7
Score for model with kernel poly, C: 10, degree: 7: 0.6506024096385542
Training model with kernel: poly, C: 10, degree: 8
Score for model with kernel poly, C: 10, degree: 8: 0.6445783132530121
Training model with kernel: poly, C: 10, degree: 9
Score for model with kernel poly, C: 10, degree: 9: 0.6385542168674698
Best polynomial score: 3
Best choice of c for poly: 1
Training model with kernel: rbf, C: 1
Score for model with kernel rbf, C: 1: 0.7349397590361446
Training model with kernel: rbf, C: 2
Score for model with kernel rbf, C: 2: 0.7469879518072289
Training model with kernel: rbf, C: 3
Score for model with kernel rbf, C: 3: 0.7469879518072289
Training model with kernel: rbf, C: 4
Score for model with kernel rbf, C: 4: 0.7469879518072289
Training model with kernel: rbf, C: 5
Score for model with kernel rbf, C: 5: 0.7469879518072289
Training model with kernel: rbf, C: 6
Score for model with kernel rbf, C: 6: 0.7469879518072289
Training model with kernel: rbf, C: 7
Score for model with kernel rbf, C: 7: 0.7469879518072289
Training model with kernel: rbf, C: 8
Score for model with kernel rbf, C: 8: 0.7469879518072289
Training model with kernel: rbf, C: 9
Score for model with kernel rbf, C: 9: 0.7469879518072289
Training model with kernel: rbf, C: 10
Score for model with kernel rbf, C: 10: 0.7469879518072289
Best choice of c for rbf: 2
Training model with kernel: sigmoid, C: 1
Score for model with kernel sigmoid, C: 1: 0.7168674698795181
Training model with kernel: sigmoid, C: 2
Score for model with kernel sigmoid, C: 2: 0.7168674698795181
Training model with kernel: sigmoid, C: 3
Score for model with kernel sigmoid, C: 3: 0.7168674698795181
Training model with kernel: sigmoid, C: 4
Score for model with kernel sigmoid, C: 4: 0.7168674698795181
Training model with kernel: sigmoid, C: 5
Score for model with kernel sigmoid, C: 5: 0.7228915662650602
Training model with kernel: sigmoid, C: 6
Score for model with kernel sigmoid, C: 6: 0.7289156626506024
Training model with kernel: sigmoid, C: 7
Score for model with kernel sigmoid, C: 7: 0.7289156626506024
Training model with kernel: sigmoid, C: 8
Score for model with kernel sigmoid, C: 8: 0.7289156626506024
Training model with kernel: sigmoid, C: 9
Score for model with kernel sigmoid, C: 9: 0.7289156626506024
Training model with kernel: sigmoid, C: 10
Score for model with kernel sigmoid, C: 10: 0.7289156626506024
Best choice of c for sigmoid: 6
Epoch 1/100
21/21 - 0s - 5ms/step - accuracy: 0.5280 - loss: 16.6224
Epoch 2/100
21/21 - 0s - 6ms/step - accuracy: 0.5144 - loss: 6.7722
Epoch 3/100
21/21 - 0s - 5ms/step - accuracy: 0.5174 - loss: 4.8676
Epoch 4/100
21/21 - 0s - 5ms/step - accuracy: 0.5280 - loss: 3.6427
Epoch 5/100
21/21 - 0s - 7ms/step - accuracy: 0.5356 - loss: 3.0632
Epoch 6/100
21/21 - 0s - 6ms/step - accuracy: 0.5159 - loss: 2.6764
Epoch 7/100
21/21 - 0s - 14ms/step - accuracy: 0.5325 - loss: 2.1448
Epoch 8/100
21/21 - 0s - 7ms/step - accuracy: 0.5446 - loss: 2.0083
Epoch 9/100
21/21 - 0s - 14ms/step - accuracy: 0.5477 - loss: 1.6080
Epoch 10/100
21/21 - 0s - 14ms/step - accuracy: 0.5219 - loss: 1.4012
Epoch 11/100
21/21 - 0s - 14ms/step - accuracy: 0.5386 - loss: 1.3946
Epoch 12/100
21/21 - 0s - 14ms/step - accuracy: 0.5416 - loss: 1.2097
Epoch 13/100
21/21 - 0s - 15ms/step - accuracy: 0.5068 - loss: 1.1868
Epoch 14/100
21/21 - 0s - 12ms/step - accuracy: 0.5431 - loss: 1.0125
Epoch 15/100
21/21 - 0s - 6ms/step - accuracy: 0.5356 - loss: 1.0569
Epoch 16/100
21/21 - 0s - 5ms/step - accuracy: 0.5446 - loss: 0.8827
Epoch 17/100
21/21 - 0s - 6ms/step - accuracy: 0.5461 - loss: 0.8469
Epoch 18/100
21/21 - 0s - 7ms/step - accuracy: 0.5643 - loss: 0.8204
Epoch 19/100
21/21 - 0s - 5ms/step - accuracy: 0.5537 - loss: 0.8823
Epoch 20/100
21/21 - 0s - 6ms/step - accuracy: 0.5295 - loss: 0.8307
Epoch 21/100
21/21 - 0s - 8ms/step - accuracy: 0.5613 - loss: 0.8032
Epoch 22/100
21/21 - 0s - 6ms/step - accuracy: 0.5658 - loss: 0.8081
Epoch 23/100
21/21 - 0s - 7ms/step - accuracy: 0.5673 - loss: 0.7813
Epoch 24/100
21/21 - 0s - 7ms/step - accuracy: 0.5416 - loss: 0.7691
Epoch 25/100
21/21 - 0s - 6ms/step - accuracy: 0.5159 - loss: 0.7662
Epoch 26/100
21/21 - 0s - 5ms/step - accuracy: 0.5189 - loss: 0.7360
Epoch 27/100
21/21 - 0s - 4ms/step - accuracy: 0.5809 - loss: 0.6831
Epoch 28/100
21/21 - 0s - 4ms/step - accuracy: 0.5809 - loss: 0.6947
Epoch 29/100
21/21 - 0s - 7ms/step - accuracy: 0.5688 - loss: 0.6949
Epoch 30/100
21/21 - 0s - 5ms/step - accuracy: 0.5598 - loss: 0.6959
Epoch 31/100
21/21 - 0s - 5ms/step - accuracy: 0.5749 - loss: 0.7125
Epoch 32/100
21/21 - 0s - 7ms/step - accuracy: 0.5643 - loss: 0.6913
Epoch 33/100
21/21 - 0s - 6ms/step - accuracy: 0.5809 - loss: 0.6850
Epoch 34/100
21/21 - 0s - 5ms/step - accuracy: 0.5809 - loss: 0.6753
Epoch 35/100
21/21 - 0s - 4ms/step - accuracy: 0.5598 - loss: 0.6963
Epoch 36/100
21/21 - 0s - 7ms/step - accuracy: 0.5643 - loss: 0.7260
Epoch 37/100
21/21 - 0s - 5ms/step - accuracy: 0.5825 - loss: 0.6654
Epoch 38/100
21/21 - 0s - 7ms/step - accuracy: 0.5582 - loss: 0.6849
Epoch 39/100
21/21 - 0s - 6ms/step - accuracy: 0.5961 - loss: 0.6901
Epoch 40/100
21/21 - 0s - 5ms/step - accuracy: 0.6157 - loss: 0.6858
Epoch 41/100
21/21 - 0s - 4ms/step - accuracy: 0.5900 - loss: 0.6714
Epoch 42/100
21/21 - 0s - 7ms/step - accuracy: 0.5961 - loss: 0.6723
Epoch 43/100
21/21 - 0s - 5ms/step - accuracy: 0.5991 - loss: 0.6673
Epoch 44/100
21/21 - 0s - 6ms/step - accuracy: 0.5673 - loss: 0.6785
Epoch 45/100
21/21 - 0s - 5ms/step - accuracy: 0.6188 - loss: 0.6413
Epoch 46/100
21/21 - 0s - 6ms/step - accuracy: 0.5688 - loss: 0.6720
Epoch 47/100
21/21 - 0s - 5ms/step - accuracy: 0.5628 - loss: 0.6567
Epoch 48/100
21/21 - 0s - 6ms/step - accuracy: 0.5915 - loss: 0.6734
Epoch 49/100
21/21 - 0s - 4ms/step - accuracy: 0.5825 - loss: 0.6496
Epoch 50/100
21/21 - 0s - 4ms/step - accuracy: 0.6021 - loss: 0.6667
Epoch 51/100
21/21 - 0s - 7ms/step - accuracy: 0.5961 - loss: 0.6689
Epoch 52/100
21/21 - 0s - 4ms/step - accuracy: 0.5976 - loss: 0.6675
Epoch 53/100
21/21 - 0s - 7ms/step - accuracy: 0.6188 - loss: 0.6542
Epoch 54/100
21/21 - 0s - 4ms/step - accuracy: 0.5749 - loss: 0.6662
Epoch 55/100
21/21 - 0s - 7ms/step - accuracy: 0.5976 - loss: 0.6614
Epoch 56/100
21/21 - 0s - 6ms/step - accuracy: 0.5961 - loss: 0.6542
Epoch 57/100
21/21 - 0s - 4ms/step - accuracy: 0.5673 - loss: 0.6559
Epoch 58/100
21/21 - 0s - 6ms/step - accuracy: 0.5703 - loss: 0.6826
Epoch 59/100
21/21 - 0s - 7ms/step - accuracy: 0.5976 - loss: 0.6357
Epoch 60/100
21/21 - 0s - 6ms/step - accuracy: 0.5840 - loss: 0.6595
Epoch 61/100
21/21 - 0s - 4ms/step - accuracy: 0.6097 - loss: 0.6363
Epoch 62/100
21/21 - 0s - 5ms/step - accuracy: 0.6051 - loss: 0.6371
Epoch 63/100
21/21 - 0s - 4ms/step - accuracy: 0.6097 - loss: 0.6505
Epoch 64/100
21/21 - 0s - 8ms/step - accuracy: 0.6097 - loss: 0.6356
Epoch 65/100
21/21 - 0s - 4ms/step - accuracy: 0.6248 - loss: 0.6349
Epoch 66/100
21/21 - 0s - 6ms/step - accuracy: 0.6369 - loss: 0.6338
Epoch 67/100
21/21 - 0s - 7ms/step - accuracy: 0.5900 - loss: 0.6566
Epoch 68/100
21/21 - 0s - 6ms/step - accuracy: 0.6172 - loss: 0.6481
Epoch 69/100
21/21 - 0s - 7ms/step - accuracy: 0.5946 - loss: 0.6517
Epoch 70/100
21/21 - 0s - 4ms/step - accuracy: 0.6036 - loss: 0.6451
Epoch 71/100
21/21 - 0s - 6ms/step - accuracy: 0.6021 - loss: 0.6638
Epoch 72/100
21/21 - 0s - 5ms/step - accuracy: 0.6233 - loss: 0.6374
Epoch 73/100
21/21 - 0s - 6ms/step - accuracy: 0.6188 - loss: 0.6406
Epoch 74/100
21/21 - 0s - 4ms/step - accuracy: 0.6233 - loss: 0.6507
Epoch 75/100
21/21 - 0s - 7ms/step - accuracy: 0.6097 - loss: 0.6461
Epoch 76/100
21/21 - 0s - 4ms/step - accuracy: 0.6309 - loss: 0.6344
Epoch 77/100
21/21 - 0s - 4ms/step - accuracy: 0.6036 - loss: 0.6315
Epoch 78/100
21/21 - 0s - 4ms/step - accuracy: 0.6263 - loss: 0.6448
Epoch 79/100
21/21 - 0s - 4ms/step - accuracy: 0.6399 - loss: 0.6237
Epoch 80/100
21/21 - 0s - 7ms/step - accuracy: 0.6384 - loss: 0.6480
Epoch 81/100
21/21 - 0s - 4ms/step - accuracy: 0.6263 - loss: 0.6376
Epoch 82/100
21/21 - 0s - 7ms/step - accuracy: 0.6339 - loss: 0.6176
Epoch 83/100
21/21 - 0s - 6ms/step - accuracy: 0.6142 - loss: 0.6363
Epoch 84/100
21/21 - 0s - 4ms/step - accuracy: 0.6626 - loss: 0.6156
Epoch 85/100
21/21 - 0s - 7ms/step - accuracy: 0.6399 - loss: 0.6311
Epoch 86/100
21/21 - 0s - 7ms/step - accuracy: 0.6581 - loss: 0.6222
Epoch 87/100
21/21 - 0s - 7ms/step - accuracy: 0.6203 - loss: 0.6356
Epoch 88/100
21/21 - 0s - 7ms/step - accuracy: 0.6233 - loss: 0.6168
Epoch 89/100
21/21 - 0s - 8ms/step - accuracy: 0.6339 - loss: 0.6171
Epoch 90/100
21/21 - 0s - 6ms/step - accuracy: 0.6339 - loss: 0.6239
Epoch 91/100
21/21 - 0s - 4ms/step - accuracy: 0.6339 - loss: 0.6331
Epoch 92/100
21/21 - 0s - 7ms/step - accuracy: 0.6445 - loss: 0.6114
Epoch 93/100
21/21 - 0s - 4ms/step - accuracy: 0.6626 - loss: 0.6036
Epoch 94/100
21/21 - 0s - 8ms/step - accuracy: 0.6793 - loss: 0.5948
Epoch 95/100
21/21 - 0s - 8ms/step - accuracy: 0.6853 - loss: 0.6157
Epoch 96/100
21/21 - 0s - 6ms/step - accuracy: 0.6460 - loss: 0.6127
Epoch 97/100
21/21 - 0s - 8ms/step - accuracy: 0.6142 - loss: 0.6227
Epoch 98/100
21/21 - 0s - 7ms/step - accuracy: 0.6536 - loss: 0.6126
Epoch 99/100
21/21 - 0s - 7ms/step - accuracy: 0.6611 - loss: 0.6076
Epoch 100/100
21/21 - 0s - 7ms/step - accuracy: 0.6626 - loss: 0.6275
6/6 - 0s - 52ms/step - accuracy: 0.6084 - loss: 0.6330
```

</details>

## Measurements and reproduction

### Proposed clean benchmark

This is a new measurement protocol for a random-forest baseline. It deliberately fits preprocessing on the training partition only. It does not reproduce the historical results or restore independence to an already inspected dataset. Obtain the intended heart.csv and verify its provenance first. A genuinely unseen external holdout is still required. Run in a local environment with `python -m pip install numpy pandas scikit-learn psutil`. Save the snippet temporarily as `bench.py` beside the CSV and run `python bench.py`.

```python
import time, pickle, psutil, numpy as np, pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, roc_auc_score
df=pd.read_csv("heart.csv",na_values=["?"]).dropna(subset=["num"])
cat="sex cp fbs restecg exang slope ca thal dataset".split()
num="age trestbps chol thalch oldpeak".split()
X=df[cat+num]
y=(df.num>0).astype(int)
A,B,a,b=train_test_split(X,y,test_size=.2,random_state=42,stratify=y)
prep=ColumnTransformer([
 ("cat",make_pipeline(SimpleImputer(strategy="most_frequent"),OneHotEncoder(handle_unknown="ignore")),cat),
 ("num",make_pipeline(SimpleImputer(strategy="median"),StandardScaler()),num)])
model=make_pipeline(prep,RandomForestClassifier(n_estimators=100,random_state=42))
t=time.perf_counter()
model.fit(A,a)
print("fit seconds",time.perf_counter()-t,"serialized bytes",len(pickle.dumps(model)))
print(classification_report(b,model.predict(B),zero_division=0))
print("AUC",roc_auc_score(b,model.predict_proba(B)[:,1]))
proc=psutil.Process()
times,rss=[],[]
for i in range(len(B)):
    row=B.iloc[i:i+1]
    t=time.perf_counter()
    model.predict(row)
    times.append(time.perf_counter()-t)
    rss.append(proc.memory_info().rss)
print("p50/p95 ms",1000*np.percentile(times,[50,95]))
print("serial rows/s",len(B)/sum(times),"max sampled process RSS bytes",max(rss))
```

This script times model calls after warm evaluation. Report input size, dependency versions and hardware with any results. Sampled RSS is not a true lifetime peak. Test for site leakage separately by holding out dataset groups and excluding the site identifier from the model.

Commands are proposed checks from the audited checkout unless stated otherwise. No live provider, deployment or customer benchmark was run for this report. Use synthetic inputs and test accounts.

## Gaps and smallest fixes

| Gap | Evidence boundary | Proposed first change |
|---|---|---|
| Feature management | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Extract a typed feature specification and persist its fitted transformer. |
| Versioning and tracking | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Store dataset fingerprints, code SHA, fold assignments, parameters and validation reports. |
| Pipeline and CI | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Separate ingest, validate, train and evaluate commands with a synthetic smoke test. |
| Monitoring | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Track missingness, distribution drift and delayed class-specific error rates by source. |
| A/B testing | [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) | Compare candidate and baseline offline or in shadow mode before considering any user-facing evaluation. |

## Repository inventory

[Tracked tree](https://github.com/charan270469/Heart_Disease_Prediction_project/tree/8e2d6b5e84e50c273487f24972169784d7b29923). NOT FOUND means the audited snapshot did not establish the claim. Stored results, implementation defaults and proposed measurements are distinct.

<details><summary>Numeric reference by file</summary>

Distinct short numeric tokens from selected source and documentation, including configuration and example values. Signs, units and compound literals require the linked context. These are not measured outcomes. The command below lists every digit run in tracked text, including lockfiles and notebook metadata, locally.

```sh
git grep -nI -o -E "[0-9]+([.][0-9]+)?" HEAD --
```

- [Heart_Disease_Prediction.ipynb](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/Heart_Disease_Prediction.ipynb) — 0, 0.001, 0.2, 0.5, 0.5068, 0.5144, 0.5159, 0.5174, 0.5189, 0.5219, 0.5280, 0.5295, 0.5325, 0.5356, 0.5386, 0.5416, 0.5431, 0.5446, 0.5461, 0.5477, 0.5537, 0.5582, 0.5598, 0.5613, 0.5628, 0.5643, 0.5658, 0.5673, 0.5688, 0.5703, 0.5749, 0.5809, 0.5825, 0.5840, 0.5900, 0.5915, 0.5946, 0.5948, 0.5961, 0.5976, 0.5991, 0.6021, 0.6036, 0.6051, 0.6076, 0.6084, 0.6097, 0.6114, 0.6126, 0.6127, 0.6142, 0.6156, 0.6157, 0.6168, 0.6171, 0.6172, 0.6176, 0.6188, 0.6203, 0.6222, 0.6227, 0.6233, 0.6237, 0.6239, 0.6248, 0.6263, 0.6275, 0.6309, 0.6311, 0.6315, 0.6330, 0.6331, 0.6338, 0.6339, 0.6344, 0.6349, 0.6356, 0.6357, 0.6363, 0.6369, 0.6371, 0.6374, 0.6376, 0.6384, 0.6399, 0.6406, 0.6413, 0.6445, 0.6448, 0.6451, 0.6460, 0.6461, 0.6480, 0.6481, 0.6496, 0.6505, 0.6507, 0.6517, 0.6536, 0.6542, 0.6559, 0.6566, 0.6567, 0.6581, 0.6595, 0.6611, 0.6614, 0.6626, 0.6638, 0.6654, 0.6662, 0.6667, 0.6673, 0.6675, 0.6689, 0.6714, 0.6720, 0.6723, 0.6734, 0.6753, 0.6785, 0.6793, 0.6826, 0.6831, 0.6849, 0.6850, 0.6853, 0.6858, 0.6901, 0.6913, 0.6947, 0.6949, 0.6959, 0.6963, 0.7125, 0.7260, 0.7360, 0.7662, 0.7691, 0.7813, 0.8032, 0.8081, 0.8204, 0.8307, 0.8469, 0.8823, 0.8827, 1, 1.0125, 1.0569, 1.1868, 1.2097, 1.3946, 1.4012, 1.6080, 2, 2.0083, 2.1448, 2.6764, 3, 3.0632, 3.6427, 4, 4.8676, 5, 6, 6.7722, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 16.6224, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 717, 1000
- [README.md](https://github.com/charan270469/Heart_Disease_Prediction_project/blob/8e2d6b5e84e50c273487f24972169784d7b29923/README.md) — 1, 2, 3, 4, 5, 17, 19, 113626760

</details>
