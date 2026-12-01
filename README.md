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

## V0.9.3 — Experimental repeated ANN CV
Use ANN > Load unified synthetic N300 demo > Run repeated ANN CV. Defaults: 10 folds, 2 repeats; set epochs to 150 to reproduce N300_cv_results.json. Up to 10 repeats. Outer test folds never enter ANN fitting or architecture selection. Existing ANN fit internally splits outer training data 70/15/15; the last 15% is unused for selection. Optional architecture selection compares user architecture, [4], [8] on the same internal validation split; this is nested holdout selection, not full nested K-fold. OLS uses all outer training rows and rejects rank-deficient designs. Importance is computed on outer test folds; normalized mean importance clips negative values to zero. Fold SD is descriptive, not a confidence interval. Independent observations assumed; full-sample PLS scores may leak information. Browser computation is synchronous and may temporarily freeze. No external benchmark or browser E2E validation performed. All 13 existing/new Node test scripts passed. N300 benchmark: 10 folds x 2 repeats, 150 epochs, seed 123, fixed 8,4 architecture, 30 permutations.

## V0.10.1 Research Project Manager
Research Project tab: load N300 project or import CSV in Data Manager, create project with model JSON, navigate methods, export JSON. Settings captured on navigation; PLS scores are not serialized and source resets to CSV on reopen. Importing another dataset resets active project. Export contains raw data; no automatic persistent storage. Engines unchanged. Browser integration not yet end-to-end tested. ANN CV settings and analytical results not serialized in this release.

## V0.10.2 integrated analysis
Load Research Project > Load N300 project, then Integrated Analysis. Select target and conditions; verify calibration anchors (2/4/6 are demo defaults). Run and export JSON. All methods share complete cases across model indicators. NCA, QCA and ANN use unweighted indicator means, not full-sample PLS scores. PLS retains its original engine. NCA uses CE-FDH; QCA runs both outcomes with neutral directions; ANN uses fixed architecture and repeated CV. Individual stage errors are retained. Export includes case row indices and PLS scores; treat as confidential. Defaults are exploratory, not publication-grade. N300_integrated_results.json uses 10 bootstrap/permutations, 5 folds and 50 epochs as a smoke test. No browser end-to-end or external benchmark performed. Results are not persisted when leaving the panel; export first.

## V0.10.3 Joint Display
Run Integrated Analysis to render the joint display and high/low configuration tables; export each as CSV. NA means unavailable, not zero. IPMA is not included in the integrated result. N300_joint.csv and N300_configurations.csv are derived from the retained V0.10.2 benchmark (10 bootstrap/permutations, 5 ANN folds). All 16 Node test scripts passed; browser end-to-end not tested.

## V0.10.4
Integrated Analysis now renders descriptive Spearman correlations (Pearson of average ranks), tie-corrected Kendall W, and construct rank ranges. Uses complete construct rows, signed total effects, high necessity consistency and raw ANN delta RMSE. Constant ranks yield NA correlation. Rank range >=2 is a descriptive heuristic, not a significance test. No inferential concordance claim; IPMA remains unavailable. Run `node test_agreement.js`.

## V0.11.1 UI refresh
Sidebar navigation, live dataset/project summary, responsive layout, searchable checkbox controls for native multi-selects, keyboard navigation and active module indicator. Existing computational engines unchanged. All 17 existing Node test scripts passed. Browser smoke test timed out; interactive browser validation remains pending. Full bilingual UI, progress/cancellation and result tabs are deferred.

## V0.11.2
Adds three integrated figures: evidence heatmap, Spearman heatmap, rank profile. After Integrated Analysis, scroll below agreement tables. Export SVG or 3x PNG (pixel scaling, not guaranteed DPI metadata). Missing values remain NA; signed values use distinct hues. Node tests: 18 suites passed. Browser rendering and PNG export not end-to-end tested. Individual method figures and customizable fonts remain future work.

## V0.11.3 — Scientific report
Run Integrated Analysis, then declare data provenance and export HTML or Markdown. Reports use the actual result object and omit raw case-level data. N300 examples are simulated and generated from saved integrated results by `node test_report.js`. All 19 existing/new Node test scripts and JavaScript syntax checks passed. Browser export not tested. Figures remain separate SVG/PNG downloads; Word export, IPMA and full descriptive statistics are not included. Report version is separate from analysis engine version.

## V0.11.4
Academic narrative export with APA-style or IEEE-style references from three supplied JHTM papers. Template-based English writing; no external API. Browser testing pending; APA typography is plain text. Prior report tables retained.

## V0.11.5 Scientific Writing Studio
Open the new navigation tab after Integrated Analysis or import integrated JSON. Select APA/IEEE, report scope, detail and provenance. Preview and export HTML/Markdown. VSWF is a proposed writing profile; E5/C5/D6 are displayed guides, not fully implemented reasoning engines. Browser end-to-end not tested.

## V0.11.6 — N600 advanced synthetic benchmark
Load via Data Manager or Research Project. 600 rows, 45 columns, eight reflective constructs (32 Likert indicators), eight means, ID, group, group code, firm age and size. Seed 20261130. Main-effects model: 14 paths; controls and two interaction specifications are metadata only. Existing fixed-score moderation does not adjust for other predictors. No moderated mediation inference or automatic control adjustment is claimed. N300 retained. Use 1–8 substantive conditions for integrated analysis; controls are not automatically calibrated. Synthetic only.

## V0.11.7 Advanced Structural Modeling
Load N600 CSV in Data Manager, then open Advanced Structural Modeling. Edit model JSON and control path pairs. Two-stage PLS scores re-estimated in each case bootstrap; OLS with intercept, standardized controls and unscaled products. Conditional slopes and specific indirect effects at moderator -1/0/+1 SD. No direct contrast test, multiple-moderator paths omitted, no causal identification or SmartPLS equivalence claimed. N600 synthetic; 200 bootstrap replicates for smoke testing only. Export JSON and text narrative. Browser UI not tested. Independent panel, not yet connected to Studio.

## V0.11.8 Research Integration Core
Load N300/N600 in Research Project, then open Research Registry. Generate composite means or standardized PLS scores; export CSV and metadata JSON. Integrated and advanced structural runs are captured in the session result registry. Integrated results can be reopened in Writing Studio. Loading a dataset clears the session registry. Exports contain research data; handle appropriately. Score registry does not yet replace the existing analysis pipelines. Full-sample scores must not be used as leakage-free prediction inputs. No third-party code imported in this release.

## V0.11.9 QCA Lab
Load a research project, open QCA Lab, select outcome and conditions, calibration and thresholds. Both outcome polarities are evaluated. Composite means only; percentile anchors for holdout are fitted on training rows and applied unchanged to test rows. Direct anchors must be specified independently of test data. Exact crossover cases remain in fuzzy metrics but not row counts. RoN = sum(1-X)/sum(1-min(X,Y)). Directional minimization and core/peripheral labels are experimental. Export JSON, tables and C5-style narrative. No SaNaSoft code incorporated; no external R QCA validation or browser E2E performed.

## V0.11.10 — External Benchmark (incremental release)
Open External Benchmark in the sidebar, upload VIETRA_N600_SaNaSoft_Scores.csv, and run audit/QCA or ANN smoke benchmark. The reference is the supplied SaNaSoft second-run journal report. Directional expectations are assumed, frequency fixed at 5; ESA equivalence is not established. The audit blocks constructs with no scores on either side of crossover. The ANN uses existing two-hidden-layer Adam engine and inner validation holdout for tuning, not full nested k-fold CV. Outer test folds remain untouched until evaluation. Results use original score units. `node test_external.js` reproduces the included JSON outputs. Synthetic data only. Browser end-to-end not tested. Full journal/supplement exports and multi-outcome ANN remain pending.

## V0.11.11 Numerical Validation
Load the eight-column synthetic N600 score CSV in Numerical Validation. Import replaces the global dataset and clears the active project/results, as with Data Manager. Select outcome, conditions, anchors (triple or construct-keyed JSON), directional expectations and thresholds. Run three crossover policies. Exact retains 0.5 in fuzzy metrics but excludes ambiguous condition rows from frequency assignment; up/down perturb all exact memberships, including outcome, to 0.501/0.499. These are sensitivity scenarios, not recommended universal corrections. Export JSON includes case memberships, necessity, truth tables and all three solution types. Existing conservative directional minimizer is unchanged; ESA and external numerical equivalence remain unverified. No browser end-to-end test in this release.

## V0.11.11.1
Numerical Validation adds prime implicant charts, Boolean coverage checks, remainder disclosure and compatible model-pair inspection. Directions refer to selected outcome; toggling low outcome resets them to unknown. Experimental intermediate rule unchanged; no ESA or external equivalence certification.

## V0.11.12 Advanced ANN Lab
Open Advanced ANN Lab, import VIETRA_N600_SaNaSoft_Scores.csv, edit model JSON and run. Nested CV selects architecture using inner held-out folds; ANN retains internal early stopping and unused internal test subset. Fixed scores only; no fold-specific PLS estimation. UI runs synchronously; browser acceptance pending. Benchmark: 5 outer, 3 inner, 30 epochs, 1 repeat, 5 permutations. Run node test_ann_lab.js.

## V0.11.12.1
ANN Diagnostics imports nested ANN JSON; provides metric reconciliation, bias, residual SD, fold RMSE SD, architecture counts, observed/residual SVG and JSON export. RESET and rank stability not implemented. Browser acceptance pending.

### V0.11.12.2 — ANN Advanced Validation (partial scope)
Open ANN Advanced Validation; import the original unquoted numeric scores CSV and nested ANN JSON. Reconstructs outer folds and checks observed outcomes and OLS predictions before adding nested-tuned standardized ridge (lambda .01,.1,1,10,100) and fixed full quadratic OLS. Reports descriptive fold rank stability using saved permutation deltas. Run `node test_ann_validation.js` for N600. No browser acceptance, independent ANN retraining, RESET, Kendall W, additional figures or PLS rank comparison yet. CSV parser supports simple comma-separated numeric data only. Source matching via OLS is not a cryptographic provenance check.

### V0.11.12.3
ANN Statistical Validation: import original numeric scores CSV and advanced validation JSON. Classical RESET (fitted powers 2 and 3), tie-adjusted Kendall W, pooled and fold metrics, JSON export. N600 publication figures are offline Python-generated examples, not browser exports. RESET independently checked with statsmodels. No browser or full regression test. Fixed scores; no fold-specific PLS estimation.

## V0.11.13
Publication Export: import integrated or ANN statistics JSON; native DOCX, XLSX, HTML, CSV and ZIP. Separate samples; no automatic statistical inference. Browser acceptance pending.

## V0.11.13.1
Advanced Publication supports six result schemas, source-specific exports, precision 2–8, SVG and browser 3x PNG. PNG DPI metadata not guaranteed. No new statistical inference.

## V0.11.14
Rule-based VSWF Results Writer: six supported input schemas, evidence row links, Markdown and JSON. Partial E5/C5; no literature retrieval or D6 synthesis. Run node test_vswf_engine.js.

## V0.11.14.1
Evidence Synthesis: import integrated JSON, descriptive ranks, evidence matrix, JSON/CSV/Markdown. IPMA unavailable. No cross-source merging. Run node test_synthesis.js.

## V0.11.14.2 — Scientific Integrity Auditor
Import original result JSON and matching VSWF evidence or synthesis JSON. Rebuild deterministic statements and registry, check references and selected numeric domains. Run `node test_scientific_audit.js`. Exact text changes require review; no independent statistical estimation, semantic or citation validation.

## V0.11.14.3
D6 Discussion: audited source and evidence JSON, optional user-supplied literature array, Markdown and JSON export. DOI syntax only; no live verification. Run node test_discussion.js.

## V0.11.14.4
Literature Intelligence: Crossref DOI lookup, Crossref/OpenAlex search, deduplication, basic APA-like formatting and D6 evidence export. Provider responses mocked in tests; live API and browser not verified. No automatic content verification. One evidence link per DOI due to existing D6 constraint.

## V0.11.14.5
Context-specific D6 rules by audited finding category; shared DOI across findings, conflicting metadata rejected. User comparisons remain unverified. No live API or browser validation. Literature Intelligence UI may still reject duplicate DOI links; import edited JSON directly into D6.

## V0.12.0 Research Pipeline
Open Research Pipeline, import N300_integrated_results.json or run an active research project with explicit settings JSON. Select provenance. Export diagnostic JSON or research ZIP after PASS/REVIEW. REVIEW is not scientific approval. ZIP includes source results, publication tables, results, synthesis, discussion and audit. Do not share confidential results. Existing integrated engines are reused; no IPMA, advanced nested ANN or hypothesis validation added. Default anchors 2/4/6 are illustrative and must be justified. Hypotheses and literature supported in programmatic metadata only. Browser and live APIs not tested.

## V0.12.1 Reproducibility Manager
JSON archive with canonical SHA-256 fingerprints, explicit seed, hypothesis metadata, run history and verification. Use HTTPS or localhost. Archive includes raw data; do not publish private archives. Hashes are not signatures. Comparison available in JS API. No automatic persistence or cross-platform validation.

## V0.12.2
Unified dashboard: import pipeline or integrated JSON; reassemble evidence and audits; view 21 benchmark tables and export JSON. Hosted demo requires HTTP(S). No independent estimation or browser acceptance yet.

## V0.12.3.1
Advanced Analytical Pipeline: explicit seed, reference-level total effects, conditional indirect contrasts, directional hypothesis registry. N300/N600 synthetic tests use 100 resamples, no controls. Browser and external equivalence not tested.

## V0.12.3.2
Additive reflective IPMA and exploratory cIPMA-style NCA integration. Open IPMA and cIPMA after loading data; edit model and theoretical ranges. Run node test_ipma.js. N300/N600 synthetic benchmarks, 100 permutations. JSON export; no external equivalence or browser acceptance tested.

## V0.12.3.3
MICOM-style common-reference scoring and two-group permutation MGA; run node test_micom.js. Configural confirmation required. External equivalence not validated.

### V0.12.3.4 Predictive Assessment
Load CSV, open Predictive Assessment, edit model JSON and settings, run and export JSON. Uses exogenous-only recursive PLS prediction and matched exogenous-indicator OLS benchmark; all fitting occurs on training folds. Q²predict uses training-mean baseline. Loss comparison is descriptive, not inferential CVPAT. Run `node test_predictive_plus.js` and `node test_prediction.js`. Synthetic N300/N600 tested with 5 folds, 2 repeats, seed 123. No external numerical equivalence or browser acceptance claimed.

## V0.12.3.5
Advanced NCA: observed scope, dual ceilings, Holm adjustment, bottleneck JSON. Failed permutations suppress inference.

### V0.12.3.6 Advanced fsQCA
Open Advanced fsQCA after loading CSV score columns. Set theoretical anchors, conditions, target, thresholds, seed and holdout. Complex solutions only; fixed training solutions evaluated on holdout. Full-sample sensitivity is descriptive and must not be used to tune the holdout analysis. Exact crossover cases excluded from truth frequencies by existing engine. Export JSON includes split row indices, solution and term metrics, contrarian cases and scenario Jaccard. Run `node test_qca_plus.js`. Synthetic benchmarks only; no external equivalence or browser acceptance established. Prior CR-FDH issues remain unresolved.

## V0.12.3.7
Advanced Nested ANN combines existing nested architecture selection, ridge tuning, five-model benchmarks, permutation importance and rank diagnostics. Select Advanced Nested ANN, enter score-column models and settings, run and export JSON. Fixed supplied scores only; descriptive comparisons, no inferential superiority. Run node test_ann_plus.js.

## V0.12.3.8
Unified Advanced Pipeline: explicit module settings, per-module execution registry and JSON export. IPMA/MICOM require additive models; set additiveOnly:true explicitly to exclude interactions. REVIEW is not scientific validation. Run node test_unified_advanced.js.

## V0.12.3.9
Preflight blocks selected modules on incompatible input; explicit model presets; SHA-256 input fingerprints; publication gate always false pending independent audit. CR-FDH degeneracy unresolved; no p-value imputation. Fingerprints cover supplied settings, not effective defaults.

### V0.12.3.10
NCA reports attempted, valid, failed, hits and possible exceedance-count bounds. Undefined CR-FDH statistics remain undefined; bounds are diagnostics, not validated inferential p-values. Observed scope only. Unified pipeline resolves module-level defaults and hashes requested and resolved settings separately; internal algorithm constants are not fully enumerated. Model preset buttons also replace NCA/QCA/ANN CA predictor lists explicitly. Run `node test_nca_integrity.js` for analytical fixtures and N300/N600 NCA-only regression (500 permutations per test). External R equivalence and browser acceptance pending.

V0.12.3.11: cache-busted NCA scripts, reject legacy permutation payloads, display bounds and counts. Benchmark N300 B=5000, N600 B=500 (execution budget).

V0.13.1: Unified Evidence Registry imports unified advanced JSON, extracts traceable records, hashes source and audits exact regeneration. Legacy fixtures are not fresh statistical runs. Publication readiness remains false.

## V0.13.2
Journal-ready Tables: import V0.13.1 registry, export 25 table groups in Word/Excel/CSV/HTML ZIP. Full precision; missing values NA; no independent authentication. Run node test_journal_tables.js.

V0.13.3: SVG figure studio; partial coverage, no PNG or browser validation.

## V0.14.0 — Independent numerical validation (partial)
Baseline V0.13.3; no intervening V0.13.4–V0.13.8 implementations are claimed. Run `python -m pip install -r validation-requirements.txt` and `python independent_validation.py`. The bundled JSON records 680 checks on saved synthetic snapshots. The browser Independent Validation panel displays this report, not a live audit. External package equivalence, independent full model estimation, browser acceptance and scientific certification remain pending. Publication readiness is false.

## V0.14.1 UI
Professional navigation, searchable modules, Standard/Expert visibility and responsive dashboard. Existing analytical engines unchanged. Browser smoke test uses inline local assets because navigation is blocked in test environment. No hosted deployment or external validation.

## V0.14.2 UI
Visual Model Builder: reflective blocks, paths, moderation, drag layout, JSON/SVG export and model handoff. Browser acceptance pending.

V0.14.2.1: Canvas direct path drawing, moderation, numeric controls, indirect path enumeration, undo and structural-only transfer. Browser acceptance pending.

## V0.14.2.2
Mediation effect plan, construct rename and indicator removal. Existing estimation engine unchanged. Multiple distinct moderators on a route are flagged unsupported. Browser acceptance pending.

## V0.14.2.3
Control coding panel: explicit targets and reference levels, separate structural sensitivity analysis, JSON export. Numeric ordinal coding assumes equal spacing. No automatic VIF or pipeline transfer. Bootstrap coefficients standardized including dummy columns.
