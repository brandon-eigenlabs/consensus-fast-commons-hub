---
id: "sensitivity-analysis"
title: "Sensitivity analysis"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["interference-budget", "wan-change"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: timing.md }
  - { rel: related, target: submissions/0dc2c432.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/fdc67f8d.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: related, target: negatives/larger-gap.md }
  - { rel: related, target: negatives/joint-effects.md }
  - { rel: related, target: negatives/wire-experiments.md }
---

# Sensitivity analysis

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Vary one input or a specified combination and measure which outcomes change. A schedule can tolerate a larger checkpoint shift yet miss a time limit more often when packet lengths vary. Record the perturbation, its units, which other inputs remain fixed and the outcome being counted.

## Check the assumption

Compare equal weight per control with equal weight per family. At what share of width changes do the two miss rates agree?

[Which opening schedule leaves more room for delay?](../timing.md)

## Questions to investigate

- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)
- [When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)

## Counterexamples and limits

- [A wider checkpoint margin can still miss the horizon more often](../negatives/larger-gap.md)
- [Discarding a slower change can hide a faster combination](../negatives/joint-effects.md)
- [Two shorter hint schedules can slow each other down](../negatives/wire-experiments.md)

## Submission studies

- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [fdc67f8d · Spacing · Make room for an earlier group report](../submissions/fdc67f8d.md) · rejected

## Papers

- [Robust Priority Assignment for Fixed Priority Real-Time Systems](../papers.md#interference-budget) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/interference-budget.md) (2007)
- [When and How to Change Quorums on Wide Area Networks](../papers/wan-change.md) (2009)

## Nearby concepts

[Timing margin](../concepts/timing-margin.md) · [Paired comparison](../concepts/paired-comparison.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Input pacing](../concepts/input-pacing.md) · [Sampling risk](../concepts/sampling-risk.md)
