---
id: "performance-profile"
title: "Performance profile"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["performance-profiles"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: tolerance.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: submissions/dd15b619.md }
  - { rel: related, target: submissions/b8ab603b.md }
  - { rel: related, target: submissions/c000ed94.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: motivates, target: leads/rare-losses.md }
  - { rel: related, target: negatives/wins-or-time.md }
---

# Performance profile

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

For every workload divide a method’s score by the best score among the specified competitors on that workload. At each factor of one or more, count the fraction of workloads at or below that ratio. Ties count for every method that attains the minimum. State the competitor set, the treatment of failures and whether the horizontal scale is a ratio or an absolute difference.

## Check the assumption

Keep exact ties and move the allowed gap from 96 to 112 ns. Which policy covers more trials at each gap?

[Which vote would you make one byte shorter?](../tolerance.md)

## Questions to investigate

- [How much can a higher win count hide?](../leads/rare-losses.md)

## Counterexamples and limits

- [A higher win count can hide a slower mean](../negatives/wins-or-time.md)

## Submission studies

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [dd15b619 · A reported public gain did not carry to the evaluator](../submissions/dd15b619.md) · rejected
- [b8ab603b · Run a binary agreement instance per proposal](../submissions/b8ab603b.md) · rejected

[All related entries in the concept index](../concepts.md#performance-profile)

## Papers

- [Benchmarking Optimization Software with Performance Profiles](../papers.md#performance-profiles) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/performance-profiles.md) (2002)

## Nearby concepts

[Paired comparison](../concepts/paired-comparison.md) · [Sampling risk](../concepts/sampling-risk.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Progress estimation](../concepts/progress-estimation.md) · [Critical path switch](../concepts/critical-path-switch.md)
