---
id: "changed-ack"
title: "A changed acknowledgment time need not change a completion"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["budgeted-coverage", "feedback-prefetch", "instant-decode"]
submissions: []
relations:
  - { rel: derives-from, target: when-needed.md }
  - { rel: derives-from, target: deadline.json }
  - { rel: motivates, target: leads/ninth-position.md }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/paired-comparison.md }
---

# A changed acknowledgment time need not change a completion

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Defer validation 9 until the last release at 6. Hold coverage, the later pacing policy and synthetic inputs fixed. Compare the 3,250 paired suites across all four behaviors.

## Witness

The measured acknowledgment times differ at 1,101 participants in split executions. The number of changed completion times among 273,000 pairs is zero. The alternative sends 344 more modeled bytes overall.

## Scope

The replay has distinct ranks and approximates encoding and queue timing. A tie on these workloads allows a difference on another schedule.

## Check the argument

- [Can a useful reference miss the decision?](../when-needed.md)
- [Supporting data · deadline.json](../deadline.json)

## What to try next

[When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Background

- [The Budgeted Maximum Coverage Problem](../papers/budgeted-coverage.md) (1999)
- [Feedback Directed Prefetching: Improving the Performance and Bandwidth-Efficiency of Hardware Prefetchers](../papers/feedback-prefetch.md) (2007)
- [On Throughput and Decoding Delay Performance of Instantly Decodable Network Coding](../papers/instant-decode.md) (2013)

## Concepts

[Coverage by a deadline](../concepts/coverage-by-deadline.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md) · [Hint streams](../concepts/hint-streaming.md) · [Eventual spread of validation](../concepts/validation-spread.md) · [Paired comparison](../concepts/paired-comparison.md)
