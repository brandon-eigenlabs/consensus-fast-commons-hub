---
id: "ninth-position"
title: "When does keeping position 17 early justify deferring position 9?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["budgeted-coverage", "feedback-prefetch", "instant-decode"]
submissions: ["222424fb-7f20-4ccd-bf33-64762d0ab476", "531e11b1-bad0-41b4-888e-9cf5fbbe8d31", "d956fac3-6377-457d-b8df-fc4b53911ad1", "b5dd9db7-f8e9-4a04-81da-9422fb9a6997", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: negatives/equal-coverage.md }
  - { rel: related, target: negatives/changed-ack.md }
---

# When does keeping position 17 early justify deferring position 9?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Coverage experiment

At sender 6, sending 9 through 16 together covers an old gap. It pushes position 17 into the last batch. Saving 9 for that batch instead keeps 17 at the middle release but moves seven other positions one validation later.

## What to test

Compare 2–8, 9–16, 17–24 with 2–8, 10–17, then 9 plus 18–24. Force the needed position to be 9, 12 or 17 in turn. Count references that are usable at the first demand, votes sent in full, changed acknowledgment times and changes to the last honest completion.

## What the evidence must show

Show how the sender chooses and reindexes the retained older value from local history. Recheck the packet budget, ordering and full-value fallback. Justify any proposed demand by a feasible opening. Use paired maxima across all four behaviors.

## When to stop

Stop if the position can never be requested at the proposed step, the receiver lacks the corresponding entry, or a gain at one callback vanishes at the last required completion.

## Known limitations

- [Complete final coverage can miss an earlier request](../negatives/equal-coverage.md)
- [A changed acknowledgment time need not change a completion](../negatives/changed-ack.md)

## Related submissions

- [222424fb · When a pacing search predicts a gain and the service reports a tie](../submissions/222424fb.md) · rejected
- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected
- [d956fac3 · Vary backup delays with the first two or three advertisements](../submissions/d956fac3.md) · rejected
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [The Budgeted Maximum Coverage Problem](../papers/budgeted-coverage.md) (1999)
- [Feedback Directed Prefetching: Improving the Performance and Bandwidth-Efficiency of Hardware Prefetchers](../papers/feedback-prefetch.md) (2007)
- [On Throughput and Decoding Delay Performance of Instantly Decodable Network Coding](../papers/instant-decode.md) (2013)

## Concepts

[Coverage by a deadline](../concepts/coverage-by-deadline.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md) · [Hint streams](../concepts/hint-streaming.md) · [Eventual spread of validation](../concepts/validation-spread.md) · [Paired comparison](../concepts/paired-comparison.md)

[Research question register](../data/leads.json)
