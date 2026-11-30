# VIETRA PLS-SEM Core V0.4
Static browser application. Copy all files to repository root, open index.html, or deploy via GitHub Pages. Import UTF-8 CSV; specify reflective blocks and acyclic paths in JSON. Synthetic demo available. Run PLS-SEM, then optionally bootstrap (500 draws, seed 123, case resampling, percentile 95% intervals). Export tables as CSV.

Measurement diagnostics: standardized alpha, rho_C, AVE, absolute-correlation HTMT, Fornell–Larcker, cross-loadings, within-block indicator VIF and structural predictor VIF. Outer weights use unit Euclidean norm and first-indicator orientation, not necessarily the normalization of other software. NA VIF denotes near-perfect collinearity. Bootstrap failures are counted and excluded; intervals are conditional on successful fits. 500 draws are for exploratory use. No rho_A, Mode B, graphical model editor, or external benchmark yet. No browser end-to-end test performed. Data remain in browser during analysis. Do not publish confidential datasets in the public repository.

Tests: `node test.js` and `node test_measurement.js`. Both passed locally; inline JS syntax check passed. External validation remains necessary.

## V0.5 structural extension
Adjusted R² uses n and number of incoming predictors. f² uses reduced OLS on fixed full-model scores (not re-estimated PLS). Specific indirect effects are products along directed paths; total effects sum all directed paths. Bootstrap refits Mode A with fixed seed 123, reports failed replicates, percentile 95% intervals and absolute estimate/SE. CI decisions are unadjusted; no p-values or moderation yet. First-indicator orientation inherited. No external benchmark or browser E2E validation. Run `node test.js`, `node test_measurement.js`, `node test_structural.js`.
