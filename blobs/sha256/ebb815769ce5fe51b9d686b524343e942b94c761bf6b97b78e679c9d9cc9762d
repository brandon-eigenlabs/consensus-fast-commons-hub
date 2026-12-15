---
id: "authenticated-good-case"
title: "Good-case Latency of Byzantine Broadcast: A Complete Categorization"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: motivates, target: leads/last-sender.md }
---

# Good-case Latency of Byzantine Broadcast: A Complete Categorization

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Kartik Nayak, Ling Ren, Zhuolun Xiang · 2021 · ACM PODC 2021, pages 331–341

[Primary source](https://arxiv.org/abs/2102.07240) · [DOI 10.1145/3465084.3467899](https://doi.org/10.1145/3465084.3467899) · Source checked 2026-12-15

## Result

For authenticated partially synchronous broadcast, the two-round good case requires at least 5f − 1 parties. The argument keeps track of preliminary messages when matching the visible parts of different executions. The asynchronous reliable-broadcast result has different termination requirements.

## Where to check

Extended version v3, Theorem 5 on page 7, Theorem 7 and Figure 4 on pages 11–12, and Theorems 12–15 on pages 24–25.

## Application to ConsensusFast

List the exact first-wave packets already sent before an actor receives its proposal. Any argument that imitates a different fast execution must account for these preliminary transmissions as well as the final votes.

## Limits of the comparison

This paper uses authentication with transferable evidence and a designated broadcaster. The lower bound uses honest-broadcaster validity in the good case. It does not directly constrain a protocol that may select any externally validated value.

## Questions using this paper

- [Can a receiver finish without a third message from one active sender?](../leads/last-sender.md)

## Concepts

[Lower bounds](../concepts/lower-bounds.md) · [Optimistic decisions](../concepts/fast-path.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Message delays](../concepts/communication-depth.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
