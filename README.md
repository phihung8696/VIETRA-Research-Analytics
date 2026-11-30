# VIETRA PLS-SEM Core V0.4
Static browser application. Copy all files to repository root, open index.html, or deploy via GitHub Pages. Import UTF-8 CSV; specify reflective blocks and acyclic paths in JSON. Synthetic demo available. Run PLS-SEM, then optionally bootstrap (500 draws, seed 123, case resampling, percentile 95% intervals). Export tables as CSV.

Measurement diagnostics: standardized alpha, rho_C, AVE, absolute-correlation HTMT, Fornell–Larcker, cross-loadings, within-block indicator VIF and structural predictor VIF. Outer weights use unit Euclidean norm and first-indicator orientation, not necessarily the normalization of other software. NA VIF denotes near-perfect collinearity. Bootstrap failures are counted and excluded; intervals are conditional on successful fits. 500 draws are for exploratory use. No rho_A, Mode B, graphical model editor, or external benchmark yet. No browser end-to-end test performed. Data remain in browser during analysis. Do not publish confidential datasets in the public repository.

Tests: `node test.js` and `node test_measurement.js`. Both passed locally; inline JS syntax check passed. External validation remains necessary.

## V0.5 structural extension
Adjusted R² uses n and number of incoming predictors. f² uses reduced OLS on fixed full-model scores (not re-estimated PLS). Specific indirect effects are products along directed paths; total effects sum all directed paths. Bootstrap refits Mode A with fixed seed 123, reports failed replicates, percentile 95% intervals and absolute estimate/SE. CI decisions are unadjusted; no p-values or moderation yet. First-indicator orientation inherited. No external benchmark or browser E2E validation. Run `node test.js`, `node test_measurement.js`, `node test_structural.js`.

## V0.6.1 exploratory extension
Adds weighted indicator performance (common theoretical bounds, nonnegative Euclidean weights) paired with standardized total effects. This is an IPMA-style diagnostic, NOT conventional unstandardized IPMA. Fixed-score OLS moderation includes predictor, moderator and product; no inference, controls or latent interaction re-estimation. Simple slopes at moderator -1, 0, +1 SD. Use at least three constructs for moderation. Demo data are not Likert 1–7; use appropriate theoretical bounds or own data. Predictive assessment, MICOM, MGA and PLSpredict are deferred. No external benchmark or browser E2E validation. Run node test_advanced.js.

## V0.6.2
Adds bounded synthetic Likert demo with X/M/Y, construct selectors, observed indicator ranges, inline advanced errors and disables moderation for fewer than three constructs. Exploratory estimators unchanged; no external benchmark or browser integration test.

## V0.6.3 experimental group analysis
Import CSV with a categorical group column not used as an indicator. Fit PLS, choose two groups, confirm configural checklist, run permutations. Common pooled indicator standardization and pooled composite variance normalization are used for exploratory MICOM-style statistics; not validated against SmartPLS. MGA uses two-sided absolute permutation differences. Bootstrap MGA not implemented. Seed 123. No browser end-to-end validation. Minimum 10 per group is a computational guard, not statistical power guidance.

## V0.6.4 experimental predictive CV
Repeated shuffled K-fold; fit PLS and standardization on training rows only. Predict endogenous scores recursively from exogenous indicators, then map to indicators using training loadings and scale. LM uses all exogenous indicators, with intercept; mean baseline uses training means. Pooled held-out RMSE, MAE and Q2 relative to mean baseline. Export full prediction records; preview first 100. Singular LM or failed fold stops analysis. Independent rows assumed; not suitable for panel/time-series without blocked splitting. Not validated against official PLSpredict; CVPAT not implemented. Run `node test_prediction.js`.

## V0.7 experimental NCA
Open NCA, load the synthetic demo or select CSV columns / latest PLS scores. Positive-direction CE-FDH staircase and CR-FDH OLS on frontier points, observed rectangular scope, pairwise complete observations, percentage bottlenecks based on observed ranges. NN means no restriction beyond observed minimum; blank export means unattainable. CR-FDH permutations with undefined frontier regressions return no p-value rather than silently dropping permutations. Permutation inference assumes exchangeable independent observations; conditional on fixed PLS scores. No R NCA benchmark or browser end-to-end validation yet. Run `node test_nca.js` for analytical examples and reproducibility checks.

## V0.8.1 experimental fsQCA
Direct logistic calibration (common anchors), calibrated CSV or PLS scores, positive/negative outcome, necessity, truth table, PRI and complex solutions via prime implicants and minimum-term exact cover. Up to eight conditions. Exact crossover cases are excluded from truth-row counts but retained in fuzzy metrics. No remainders in minimization. No external R QCA benchmark, intermediate/parsimonious solutions, unique coverage or browser end-to-end tests yet. Run `node test_qca.js`.

## V0.8.2 experimental advanced QCA
Directional expectations are relative to the selected outcome, in selected condition order: + presence, - absence, ? unspecified. Intermediate minimization uses a conservative term-local easy-counterfactual rule; it is not a verified replication of R QCA enhanced standard analysis. Low-frequency rows are treated as remainders as in V0.8.1. Core/peripheral symbols compare each intermediate solution against each parsimonious solution; ? indicates ambiguous or unmatched classification. Unique coverage is the incremental outcome overlap of a term relative to the union of all other terms in its solution. Maximum eight conditions; bounded exact-cover search. All nine Node test scripts passed; external benchmark and browser interaction testing pending.

## V0.8.3 experimental validation
Use fsQCA validation controls with at least 10 complete cases. Fixed per-variable anchor triples are optional; blank means already calibrated. Separate directional expectations for high and low outcomes. Seeded 70/30 random split, intermediate solutions estimated only on training data and evaluated unchanged on holdout. Five threshold scenarios and two crossover perturbations (when anchors supplied). Full sample and split audit CSV. No contrarian analysis, XY plots or heatmap yet. No external benchmark. Fixed anchors must be theory-based or independently established, not estimated from holdout. Random split assumes independent cases. Existing conservative intermediate minimization limitations remain.

## N300 demo
Synthetic benchmark only. All demo buttons load the same 300 rows; QCA/NCA use observed item means, not PLS scores. ANN remains planned. Calibration anchors 2/4/6 are illustrative.

## V0.9.1 ANN
Open ANN, load unified N300, select DIR/OA/MCP/TMS/HDC and CA. Seeded 70/15/15 split, train-only scaling, online Adam, validation early stopping, linear output. Exports metrics, predictions, loss and model JSON. Raw construct averages only in this UI; no direct PLS score integration yet. No external benchmark or browser E2E validation. Synthetic data only. Run `node test_ann.js` for reproducibility and holdout checks.

## V0.9.2 ANN interpretation
After training, the fixed model is evaluated on its original test split with 30 seeded permutations per predictor. Signed delta RMSE is retained; normalized importance clips negative changes to zero and divides by the largest positive change (NA if none). Permutation SD is descriptive, not a confidence interval. Olden is a signed connection-weight sum, not a causal effect; Garson is only computed for one hidden layer. Partial dependence averages predictions over test rows at seven observed quantiles and may extrapolate across correlated predictors. Do not tune the model on these test results. External benchmark and browser end-to-end validation pending.
