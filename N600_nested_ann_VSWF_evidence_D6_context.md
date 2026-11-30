# D6 Discussion working draft

Source: N600_nested_ann.json

Provenance: Synthetic software benchmark

Audit: PASS

## Finding 1

**D1 Discovery:** HDC permutation importance: DIR (0.1449), OA (0.1194), TMS (0.0320), DT (0.0083), MCP (-0.0014) in descending raw delta RMSE. Importance is not a signed structural effect.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** HDC permutation importance — Distinguish permutation importance from signed structural effects.

**D4 Deepening:** HDC permutation importance — Correlated predictors can redistribute predictive importance.

**D5 Development:** HDC permutation importance — Importance does not establish causal direction.

**D6 Direction:** HDC permutation importance — Assess stability across folds and alternative predictor sets.

## Finding 2

**D1 Discovery:** HDC predictive performance, repeat 1: ols recorded the lowest RMSE (0.8051). ols = 0.8051; ann = 0.8244; mean = 0.9989. These are descriptive comparisons, not tests of predictive superiority.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** HDC predictive performance — Compare errors on identical held-out cases and scales.

**D4 Deepening:** HDC predictive performance — Consider model complexity, tuning and leakage before explaining performance differences.

**D5 Development:** HDC predictive performance — Descriptive error differences do not establish predictive superiority.

**D6 Direction:** HDC predictive performance — Use repeated nested validation and quantify paired prediction uncertainty.

## Finding 3

**D1 Discovery:** SC permutation importance: OA (0.1092), DIR (0.1055), HDC (0.0586), TMS (0.0308) in descending raw delta RMSE. Importance is not a signed structural effect.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** SC permutation importance — Distinguish permutation importance from signed structural effects.

**D4 Deepening:** SC permutation importance — Correlated predictors can redistribute predictive importance.

**D5 Development:** SC permutation importance — Importance does not establish causal direction.

**D6 Direction:** SC permutation importance — Assess stability across folds and alternative predictor sets.

## Finding 4

**D1 Discovery:** SC predictive performance, repeat 1: ols recorded the lowest RMSE (0.7240). ols = 0.7240; ann = 0.7559; mean = 1.0053. These are descriptive comparisons, not tests of predictive superiority.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** SC predictive performance — Compare errors on identical held-out cases and scales.

**D4 Deepening:** SC predictive performance — Consider model complexity, tuning and leakage before explaining performance differences.

**D5 Development:** SC predictive performance — Descriptive error differences do not establish predictive superiority.

**D6 Direction:** SC predictive performance — Use repeated nested validation and quantify paired prediction uncertainty.

## Finding 5

**D1 Discovery:** CA permutation importance: HDC (0.1871), SC (0.0763), DT (0.0476), DIR (0.0455), OA (-0.0010) in descending raw delta RMSE. Importance is not a signed structural effect.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** CA permutation importance — Distinguish permutation importance from signed structural effects.

**D4 Deepening:** CA permutation importance — Correlated predictors can redistribute predictive importance.

**D5 Development:** CA permutation importance — Importance does not establish causal direction.

**D6 Direction:** CA permutation importance — Assess stability across folds and alternative predictor sets.

## Finding 6

**D1 Discovery:** CA predictive performance, repeat 1: ols recorded the lowest RMSE (0.7028). ols = 0.7028; ann = 0.7072; mean = 0.9894. These are descriptive comparisons, not tests of predictive superiority.

**D2 Dialogue:** Literature evidence required.

**D3 Differentiation:** CA predictive performance — Compare errors on identical held-out cases and scales.

**D4 Deepening:** CA predictive performance — Consider model complexity, tuning and leakage before explaining performance differences.

**D5 Development:** CA predictive performance — Descriptive error differences do not establish predictive superiority.

**D6 Direction:** CA predictive performance — Use repeated nested validation and quantify paired prediction uncertainty.

## Reference registry (unverified)

## Limitations

DOI syntax is not DOI verification.

Literature comparisons are user-authored and unverified.

Synthetic benchmarks are not empirical evidence.