---
id: "fire"
title: "Fire!"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/vote-before-receipt.md }
  - { rel: motivates, target: leads/identify-relay.md }
---

# Fire!

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Krisztina Fruzsa, Roman Kuznets, Ulrich Schmid · 2021 · TARK 2021, EPTCS 335

[Primary source](https://arxiv.org/pdf/2106.11499v1#page=7) · [DOI 10.4204/EPTCS.335.13](https://doi.org/10.4204/EPTCS.335.13) · Source checked 2026-12-15

## Result

An agent with perfect recall can reason from its own action conditional on its correctness. In the firing task, unforgeability requires a correct agent that acts to believe a correct start occurred. Remark 11 explains why reasoning about another agent’s future beliefs needs a separate condition on that agent’s correctness.

## Where to check

Definition 3 on p. 144 (PDF p. 6). Lemmas 6–7 on p. 145 and Theorem 10 with Remark 11 on p. 146 (PDF pp. 7–8). Proof of Lemma 6 on p. 151 (PDF p. 13).

## Application to ConsensusFast

Compare two statements about the same vote. In a proof about a reachable step by honest 3, its own matching vote can exclude another value. At 6, learning that an authenticated statement came from 3 leaves open whether 3 is faulty. Which premise for the local inference survives the move to 6?

## Limits of the comparison

The paper allows faults that corrupt an agent’s perception and defines belief through alternative local histories. ConsensusFast proves claims about honest transitions directly. An honest participant need never decide at runtime whether it is honest.

## Questions using this paper

- [Which participant can rely on its own vote?](../leads/local-signer.md)
- [Which packet arrived before the acknowledgment?](../leads/vote-before-receipt.md)
- [Must a receiver identify the honest relay?](../leads/identify-relay.md)

## Concepts

[Local knowledge](../concepts/local-knowledge.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Causal paths](../concepts/causal-paths.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Designated local voter](../concepts/designated-voter.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
