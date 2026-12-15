---
id: "flutter"
title: "Fast Byzantine Total Order Broadcast"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: motivates, target: leads/late-positive.md }
  - { rel: motivates, target: leads/restore-price.md }
---

# Fast Byzantine Total Order Broadcast

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Matteo Monti, Martina Camaioni, Pierre-Louis Roman · 2026 · ACM Symposium on Principles of Distributed Computing (PODC 2026)

[Primary source](https://arxiv.org/pdf/2412.14061v2#page=4) · [DOI 10.1145/3796701.3815946](https://doi.org/10.1145/3796701.3815946) · Source checked 2026-12-15

## Result

With 5f + 1 servers, Blink submits the majority of its first 4f + 1 binary suggestions to an underlying consensus protocol. It keeps collecting suggestions. If one correct server ever has 4f + 1 for x, no correct server can collect 2f + 1 for the opposite value, so the two decision paths agree.

## Where to check

PODC 2026, pp. 500–511. Full version 2, Blink in §3.2 and Algorithm 1 on PDF p. 4. Lemmas 2–4 on pp. 14–15. Appendix A.3 on p. 16 compares the timing of the decision test with Bosco.

## Application to ConsensusFast

When a late explicit vote arrives, check whether the fast return it would enable is compatible with every fallback input already sent. A five-vote set and a three-vote set among seven can intersect in just one identity. What extra evidence prevents that identity from equivocating?

## Limits of the comparison

The majority rule uses a binary choice. At f = 2 the construction needs eleven servers. Its latency analysis distinguishes a message delay from a communication step, and its good-case timing assumptions do not follow from asynchronous fairness.

## Questions using this paper

- [Can a late vote enable a return after recovery has begun?](../leads/late-positive.md)
- [Does saving a byte now make an explicit vote arrive too late?](../leads/restore-price.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Fallback and locks](../concepts/fallback.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Message delays](../concepts/communication-depth.md) · [Delayed correction](../concepts/delayed-correction.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
