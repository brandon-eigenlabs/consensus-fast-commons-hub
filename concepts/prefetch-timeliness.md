---
id: "prefetch-timeliness"
title: "Prefetch timeliness"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["feedback-prefetch"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: when-needed.md }
  - { rel: related, target: submissions/531e11b1.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: motivates, target: leads/ninth-position.md }
  - { rel: related, target: negatives/equal-coverage.md }
  - { rel: related, target: negatives/changed-ack.md }
---

# Prefetch timeliness

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

For a value requested later, ask whether the receiver had finished preparing it when the request first needed it. Record late requests among useful ones and useful requests among all speculative transmissions. The two fractions answer different questions.

## Check the assumption

Count changed acknowledgment times, then count changed completions. What do the two measurements have in common?

[Can a useful reference miss the decision?](../when-needed.md)

## Questions to investigate

- [When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Counterexamples and limits

- [Complete final coverage can miss an earlier request](../negatives/equal-coverage.md)
- [A changed acknowledgment time need not change a completion](../negatives/changed-ack.md)

## Submission studies

- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Papers

- [Feedback Directed Prefetching: Improving the Performance and Bandwidth-Efficiency of Hardware Prefetchers](../papers/feedback-prefetch.md) (2007)

## Nearby concepts

[Hint streams](../concepts/hint-streaming.md) · [Progress estimation](../concepts/progress-estimation.md) · [Order of local events](../concepts/event-order.md) · [Speculative replies](../concepts/speculative-replies.md) · [Queue headroom](../concepts/queue-headroom.md) · [Coverage by a deadline](../concepts/coverage-by-deadline.md)
