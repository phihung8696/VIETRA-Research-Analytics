# D6 Discussion working draft

Source: N600_ann_statistics.json

Provenance: Synthetic software benchmark

Audit: PASS

## Finding 1

**D1 Discovery:** HDC predictive performance, repeat 1: ridge recorded the lowest RMSE (0.8049). ridge = 0.8049; quadratic = 0.8051; ols = 0.8051; ann = 0.8244; mean = 0.9989. These are descriptive comparisons, not tests of predictive superiority.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** HDC predictive performance — Compare errors on identical held-out cases and scales.

**D4 Deepening:** HDC predictive performance — Consider model complexity, tuning and leakage before explaining performance differences.

**D5 Development:** HDC predictive performance — Descriptive error differences do not establish predictive superiority.

**D6 Direction:** HDC predictive performance — Use repeated nested validation and quantify paired prediction uncertainty.

## Finding 2

**D1 Discovery:** HDC RESET and concordance: RESET F(2, 592) = 0.2758, p = 0.7591. At alpha = .05, the null is not rejected. This does not establish ANN superiority or prove linearity. Kendall W = 0.9520 is descriptive across overlapping CV training partitions.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** HDC RESET and concordance — Distinguish specification tests from predictive comparisons.

**D4 Deepening:** HDC RESET and concordance — Non-rejection does not establish linearity.

**D5 Development:** HDC RESET and concordance — Avoid inferring ANN superiority from RESET or concordance.

**D6 Direction:** HDC RESET and concordance — Evaluate alternative specifications and independent predictive performance.

## Finding 3

**D1 Discovery:** SC predictive performance, repeat 1: ols recorded the lowest RMSE (0.7240). ols = 0.7240; ridge = 0.7241; quadratic = 0.7401; ann = 0.7559; mean = 1.0053. These are descriptive comparisons, not tests of predictive superiority.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** SC predictive performance — Compare errors on identical held-out cases and scales.

**D4 Deepening:** SC predictive performance — Consider model complexity, tuning and leakage before explaining performance differences.

**D5 Development:** SC predictive performance — Descriptive error differences do not establish predictive superiority.

**D6 Direction:** SC predictive performance — Use repeated nested validation and quantify paired prediction uncertainty.

## Finding 4

**D1 Discovery:** SC RESET and concordance: RESET F(2, 593) = 1.0174, p = 0.3622. At alpha = .05, the null is not rejected. This does not establish ANN superiority or prove linearity. Kendall W = 0.8080 is descriptive across overlapping CV training partitions.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** SC RESET and concordance — Distinguish specification tests from predictive comparisons.

**D4 Deepening:** SC RESET and concordance — Non-rejection does not establish linearity.

**D5 Development:** SC RESET and concordance — Avoid inferring ANN superiority from RESET or concordance.

**D6 Direction:** SC RESET and concordance — Evaluate alternative specifications and independent predictive performance.

## Finding 5

**D1 Discovery:** CA predictive performance, repeat 1: quadratic recorded the lowest RMSE (0.6964). quadratic = 0.6964; ols = 0.7028; ridge = 0.7030; ann = 0.7072; mean = 0.9894. These are descriptive comparisons, not tests of predictive superiority.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** CA predictive performance — Compare errors on identical held-out cases and scales.

**D4 Deepening:** CA predictive performance — Consider model complexity, tuning and leakage before explaining performance differences.

**D5 Development:** CA predictive performance — Descriptive error differences do not establish predictive superiority.

**D6 Direction:** CA predictive performance — Use repeated nested validation and quantify paired prediction uncertainty.

## Finding 6

**D1 Discovery:** CA RESET and concordance: RESET F(2, 592) = 0.5441, p = 0.5806. At alpha = .05, the null is not rejected. This does not establish ANN superiority or prove linearity. Kendall W = 0.8560 is descriptive across overlapping CV training partitions.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** CA RESET and concordance — Distinguish specification tests from predictive comparisons.

**D4 Deepening:** CA RESET and concordance — Non-rejection does not establish linearity.

**D5 Development:** CA RESET and concordance — Avoid inferring ANN superiority from RESET or concordance.

**D6 Direction:** CA RESET and concordance — Evaluate alternative specifications and independent predictive performance.

## Reference registry (unverified)

## Limitations

DOI syntax is not DOI verification.

Literature comparisons are user-authored and unverified.

Synthetic benchmarks are not empirical evidence.