---
id: "dgv-best-case"
title: "Best-Case Complexity of Asynchronous Byzantine Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: motivates, target: leads/two-waves.md }
---

# Best-Case Complexity of Asynchronous Byzantine Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Partha Dutta, Rachid Guerraoui, Marko Vukolić · 2005 · EPFL I&C Technical Report 200499, February 2005 revision

[Primary source](https://lpdwww.epfl.ch/upload/documents/publications/567931850DGV-feb-05.pdf) · Source checked 2026-12-15

## Result

With one privileged proposer who is also an acceptor, two-round learning with Q failures in the favorable case requires more than 2Q + F + 2M − 2 acceptors. F and M distinguish the total and malicious failure budgets. The report gives a matching authenticated construction.

## Where to check

Definitions 1–3 on page 2. Section 4.2, Propositions L.4 and L.5 on page 19. Proposition Alg.4 on page 46.

## Application to ConsensusFast

Separate the number of failures that permit a shortcut from the number for which recovery must make progress. The same calculation with Q = F = M = 2 calls for at least nine acceptors under the report’s assumptions.

## Limits of the comparison

The report assumes eventual synchrony, differentiated roles and a correct privileged proposer as the sole proposer in the favorable execution. The signed proposal in the matching construction is unavailable to ConsensusFast.

## Questions using this paper

- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)

## Concepts

[Lower bounds](../concepts/lower-bounds.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Message delays](../concepts/communication-depth.md) · [Local knowledge](../concepts/local-knowledge.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
