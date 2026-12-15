---
id: "randomized-round-bound"
title: "On the Round Complexity of Randomized Byzantine Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: motivates, target: leads/two-histories.md }
---

# On the Round Complexity of Randomized Byzantine Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ran Cohen, Iftach Haitner, Nikolaos Makriyannis, Matan Orland, Alex Samorodnitsky · 2019 · DISC 2019, 12:1–12:17

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2019.12) · [DOI 10.4230/LIPIcs.DISC.2019.12](https://doi.org/10.4230/LIPIcs.DISC.2019.12) · Source checked 2026-12-15

## Result

The first-round argument compares nearby input vectors. The adversary controls the coordinates that differ and sends each recipient group the messages of one execution. Under perfect agreement and validity, the worst-case probability of all honest parties halting in one round is at most 1/2 + o(1) at the n/4 corruption threshold.

## Where to check

Sections 1.1–1.2, especially informal Theorem 2, p. 12:5. Section 2.1, neighboring executions (N1), pp. 12:9–12:10.

## Application to ConsensusFast

In a proposed two-symbol shortcut, which senders must change their behavior between the two executions, and can every honest observer in the shared prefix see exactly the same messages and private randomness?

## Limits of the comparison

The bound concerns synchronous binary agreement, static locally consistent attacks and joint halting across inputs. It gives no finite seven-node bound on a particular participant’s best-case latency. The first-round argument does not require the conjecture used for one of the paper’s second-round results.

## Questions using this paper

- [Can two possible fault sets cover the common witnesses?](../leads/two-histories.md)

## Concepts

[Indistinguishable histories](../concepts/indistinguishability.md) · [Lower bounds](../concepts/lower-bounds.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Early deciding and early stopping](../concepts/early-stopping.md) · [Possible fault sets](../concepts/fault-sets.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
