---
id: "sender-mask"
title: "Can an incremental sender mask preserve every certificate choice?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["finite-counter-verification", "crusader-rounds"]
submissions: ["0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "663430bd-31a1-4033-a6dc-c2acbef85c1a", "6dcbb17a-6a17-4aef-a532-6782a6b458e7"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: negatives/proof-experiments.md }
---

# Can an incremental sender mask preserve every certificate choice?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Equivalence test

A receiver may already have a positive vote when it records a row from the same faulty source. A count of three votes and two rows covers anywhere from three to five senders.

## What to test

For a fixed roster of five, pair every three-voter set with every two-row set. Compare a mask of distinct senders with the list implementation after each arrival. Then vary the roster, prefix role, local sender and candidate. Compare the selected ballot as well as the Boolean guard.

## What the evidence must show

Preserve the roster-specific checks, one contribution per sender to coverage, eligible row content and the original order when more than one target qualifies. A mask indexes evidence. The receiver still checks the evidence itself.

## When to stop

Stop if two histories that share a cache entry admit different ballots, or maintaining the cache costs more than the saved scans.

## Known limitations

- [Three votes and two rows can count the same sender twice](../negatives/proof-experiments.md)

## Related submissions

- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [663430bd · Use a repeat as a timing sample without counting another vote](../submissions/663430bd.md) · rejected
- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted

## Research to consult

- [Parameterized Verification of Asynchronous Round-Based Distributed Algorithms via Reduction to Finite-Counter Systems](../papers.md#finite-counter-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-counter-verification.md) (2026)
- [On the Round Complexity of Asynchronous Crusader Agreement](../papers.md#crusader-rounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-rounds.md) (2024)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Decision evidence](../concepts/quorum-certificates.md)

[Research question register](../data/leads.json)
