---
id: "equal-coverage"
title: "Complete final coverage can miss an earlier request"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["budgeted-coverage", "feedback-prefetch", "instant-decode"]
submissions: []
relations:
  - { rel: derives-from, target: deadline.md }
  - { rel: derives-from, target: deadline.json }
  - { rel: derives-from, target: when-needed.md }
  - { rel: motivates, target: leads/ninth-position.md }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/paired-comparison.md }
---

# Complete final coverage can miss an earlier request

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Two plans cover all positions 2 through 24. Require position 17 by the seventeenth local validation.

## Witness

Sending positions 9 through 16 at validation 16 leaves 17 for the last release. Holding 9 instead allows 17 on time, but delays 9. Seven other positions move one validation later.

## Scope

The arithmetic assumes distinct entries in the ordinary three-batch plan and counts releases at the sender. The recipient may have a different deadline.

## Check the argument

- [When does a one-byte reference become a vote?](../deadline.md)
- [Supporting data · deadline.json](../deadline.json)
- [Can a useful reference miss the decision?](../when-needed.md)

## What to try next

[When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Background

- [The Budgeted Maximum Coverage Problem](../papers/budgeted-coverage.md) (1999)
- [Feedback Directed Prefetching: Improving the Performance and Bandwidth-Efficiency of Hardware Prefetchers](../papers/feedback-prefetch.md) (2007)
- [On Throughput and Decoding Delay Performance of Instantly Decodable Network Coding](../papers/instant-decode.md) (2013)

## Concepts

[Coverage by a deadline](../concepts/coverage-by-deadline.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md) · [Hint streams](../concepts/hint-streaming.md) · [Eventual spread of validation](../concepts/validation-spread.md) · [Paired comparison](../concepts/paired-comparison.md)
