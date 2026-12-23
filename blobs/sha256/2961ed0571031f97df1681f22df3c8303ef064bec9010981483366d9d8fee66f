---
id: "hint-streaming"
title: "Hint streams"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["cachin-tessaro-avid", "locher-failure", "graded-dispersal", "supported-broadcast", "covering-bound", "enumerative", "qpack", "bandwidth-headroom", "shared-cache", "feedback-prefetch", "budgeted-coverage"]
submissions: []
report-sections: ["related experiments-latency.md#part-wire-experiments"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-latency.md }
  - { rel: related, target: submissions/53cca95d.md }
  - { rel: related, target: submissions/a7704e29.md }
  - { rel: related, target: submissions/e4fae483.md }
  - { rel: related, target: submissions/113c5b72.md }
  - { rel: related, target: submissions/6c890c93.md }
  - { rel: related, target: submissions/0c7db132.md }
  - { rel: related, target: submissions/69b6e091.md }
  - { rel: related, target: submissions/d22f3555.md }
  - { rel: related, target: submissions/30d31164.md }
  - { rel: related, target: submissions/d197dff8.md }
  - { rel: related, target: submissions/63a94a20.md }
  - { rel: related, target: submissions/1ced3b11.md }
  - { rel: related, target: submissions/335c70d0.md }
  - { rel: related, target: submissions/6dcbb17a.md }
  - { rel: related, target: submissions/9dbbeab7.md }
  - { rel: related, target: submissions/799d28ca.md }
  - { rel: related, target: submissions/ee64fa09.md }
  - { rel: related, target: submissions/5be852ee.md }
  - { rel: related, target: submissions/621a7454.md }
  - { rel: related, target: submissions/597055b7.md }
  - { rel: related, target: submissions/218e05be.md }
  - { rel: related, target: submissions/c5810572.md }
  - { rel: related, target: submissions/14cb3cd2.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: submissions/d63ef864.md }
  - { rel: related, target: submissions/2b99c208.md }
  - { rel: related, target: submissions/b8016cc3.md }
  - { rel: related, target: submissions/7922cfab.md }
  - { rel: related, target: submissions/5acab2a0.md }
  - { rel: related, target: submissions/b77fe264.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/222424fb.md }
  - { rel: related, target: submissions/531e11b1.md }
  - { rel: related, target: submissions/ac2d77a2.md }
  - { rel: related, target: submissions/0dc2c432.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: submissions/188b4c04.md }
  - { rel: related, target: submissions/fdc67f8d.md }
  - { rel: related, target: submissions/1a6291d8.md }
  - { rel: related, target: submissions/698c259f.md }
  - { rel: related, target: submissions/030b0ad4.md }
  - { rel: related, target: submissions/506fd9da.md }
  - { rel: related, target: submissions/b59d0699.md }
  - { rel: related, target: submissions/515e2a05.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: motivates, target: leads/hint-break-even.md }
  - { rel: motivates, target: leads/one-extra-event.md }
  - { rel: motivates, target: leads/pending-nomination.md }
  - { rel: motivates, target: leads/queue-depth.md }
  - { rel: motivates, target: leads/first-offset.md }
  - { rel: motivates, target: leads/last-hint.md }
  - { rel: motivates, target: leads/sampling-guard.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: motivates, target: leads/ninth-position.md }
  - { rel: related, target: negatives/equal-coverage.md }
  - { rel: related, target: negatives/changed-ack.md }
  - { rel: related, target: negatives/joint-effects.md }
  - { rel: related, target: negatives/discarded-reference.md }
  - { rel: related, target: negatives/two-unbound-symbols.md }
  - { rel: related, target: negatives/wire-experiments.md }
---

# Hint streams

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A sender transmits likely candidates before its final row is ready. A short index later refers to the receiver’s copy of that stream. Count the cost of the hint, the index and any delay before the reference becomes usable. Provide an explicit rescue path for partial delivery.

## Check the assumption

Does moving the last hint closer to a ballot delay another sender’s ballot at the same receiver?

[When two shorter transmissions slow down the last return](../experiments-latency.md#part-wire-experiments)

## Questions to investigate

- [Does a shorter row justify a separate hint?](../leads/hint-break-even.md)
- [How much can a delayed close save?](../leads/one-extra-event.md)
- [Would retaining an unresolved nomination save a full vote?](../leads/pending-nomination.md)
- [Which earlier receipt changes the slowest receiver?](../leads/queue-depth.md)

[All related entries in the concept index](../concepts.md#hint-streaming)

## Counterexamples and limits

- [Complete final coverage can miss an earlier request](../negatives/equal-coverage.md)
- [A changed acknowledgment time need not change a completion](../negatives/changed-ack.md)
- [Discarding a slower change can hide a faster combination](../negatives/joint-effects.md)
- [Repeating a packet may leave a vote unusable](../negatives/discarded-reference.md)
- [Two hidden endorsements can fit different decisions](../negatives/two-unbound-symbols.md)

[All related entries in the concept index](../concepts.md#hint-streaming)

## Submission studies

- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [e4fae483 · Restrict preferred nominations while retaining every voter](../submissions/e4fae483.md) · rejected
- [113c5b72 · Add a third family of short reports](../submissions/113c5b72.md) · rejected
- [6c890c93 · Separate the release time from the cost per recipient](../submissions/6c890c93.md) · accepted

[All related entries in the concept index](../concepts.md#hint-streaming)

## Papers

- [Asynchronous Verifiable Information Dispersal](../papers.md#cachin-tessaro-avid) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cachin-tessaro-avid.md) (2005)
- [Efficient Byzantine Reliable Broadcast in the Failure Case](../papers.md#locher-failure) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/locher-failure.md) (2026)
- [Simple Is COOL: Graded Dispersal and Its Applications for Byzantine Fault Tolerance](../papers.md#graded-dispersal) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/graded-dispersal.md) (2025)
- [Asynchronous Byzantine Lattice Agreement with Logarithmic Response Time and Optimal Resilience](../papers.md#supported-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/supported-broadcast.md) (2026)
- [Asymptotically Optimal Covering Designs](../papers.md#covering-bound) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/covering-bound.md) (1996)

[All related entries in the concept index](../concepts.md#hint-streaming)

## Nearby concepts

[Wire encoding](../concepts/wire-encoding.md) · [Progress estimation](../concepts/progress-estimation.md) · [Order of local events](../concepts/event-order.md) · [Side information](../concepts/side-information.md) · [Covering design](../concepts/covering-design.md) · [A label with one possible source value](../concepts/singleton-preimage.md) · [Context synchronization](../concepts/context-synchronization.md) · [Queue headroom](../concepts/queue-headroom.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md) · [Coverage by a deadline](../concepts/coverage-by-deadline.md)
