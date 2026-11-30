# VIETRA VSWF — Results draft

Source: N600_ann_statistics.json

Provenance: Synthetic software benchmark

## E5 — Predictive performance

HDC predictive performance, repeat 1: ridge recorded the lowest RMSE (0.8049). ridge = 0.8049; quadratic = 0.8051; ols = 0.8051; ann = 0.8244; mean = 0.9989. These are descriptive comparisons, not tests of predictive superiority.

Evidence: Table 1, rows 4, 5, 2, 1, 3.

## E5 — Specification and stability

HDC RESET and concordance: RESET F(2, 592) = 0.2758, p = 0.7591. At alpha = .05, the null is not rejected. This does not establish ANN superiority or prove linearity. Kendall W = 0.9520 is descriptive across overlapping CV training partitions.

Evidence: Table 2, rows 1.

## E5 — Predictive performance

SC predictive performance, repeat 1: ols recorded the lowest RMSE (0.7240). ols = 0.7240; ridge = 0.7241; quadratic = 0.7401; ann = 0.7559; mean = 1.0053. These are descriptive comparisons, not tests of predictive superiority.

Evidence: Table 4, rows 2, 4, 5, 1, 3.

## E5 — Specification and stability

SC RESET and concordance: RESET F(2, 593) = 1.0174, p = 0.3622. At alpha = .05, the null is not rejected. This does not establish ANN superiority or prove linearity. Kendall W = 0.8080 is descriptive across overlapping CV training partitions.

Evidence: Table 5, rows 1.

## E5 — Predictive performance

CA predictive performance, repeat 1: quadratic recorded the lowest RMSE (0.6964). quadratic = 0.6964; ols = 0.7028; ridge = 0.7030; ann = 0.7072; mean = 0.9894. These are descriptive comparisons, not tests of predictive superiority.

Evidence: Table 7, rows 5, 2, 4, 1, 3.

## E5 — Specification and stability

CA RESET and concordance: RESET F(2, 592) = 0.5441, p = 0.5806. At alpha = .05, the null is not rejected. This does not establish ANN superiority or prove linearity. Kendall W = 0.8560 is descriptive across overlapping CV training partitions.

Evidence: Table 8, rows 1.

## Limitations

- Export only; no new statistical estimation.
- Separate sources are not automatically merged.
- No inference from rank or prediction alone.
- Missing values are blank. No automatic significance or core/peripheral claims.
- Do not combine separate samples as one study.
- Rule-based draft; no external literature verification.
- E5 and C5 partial implementation; D6 discussion requires verified literature and theory.