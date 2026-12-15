---
id: "paxos-epr"
title: "Paxos Made EPR: Decidable Reasoning about Distributed Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: motivates, target: leads/binding-symbol.md }
  - { rel: motivates, target: leads/local-commit.md }
---

# Paxos Made EPR: Decidable Reasoning about Distributed Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Oded Padon, Giuliano Losa, Mooly Sagiv, Sharon Shoham · 2017 · arXiv preprint 1710.07191v1

[Primary source](https://arxiv.org/pdf/1710.07191v1#page=24) · [DOI 10.48550/arXiv.1710.07191](https://doi.org/10.48550/arXiv.1710.07191) · Source checked 2026-12-15

## Result

Derived relations can record facts that would otherwise require inconvenient patterns of quantification. The paper gives a soundness argument for the transformed safety proof and treats several Paxos variants. Fast Paxos uses an intersection involving one classic quorum and two fast quorums.

## Where to check

Extended paper, Figure 2 on PDF p. 7 and Theorem 3.1 on p. 9. Quorum sorts on p. 15. Fast Paxos in §8.2 on pp. 24–25.

## Application to ConsensusFast

Introduce a relation saying that a named voter has already sent a genuine positive for x. Prove its preservation on each handler before using the relation to compare an ordinary report with a switch.

## Limits of the comparison

The transformation preserves the safety conclusions under the stated conditions. It supplies neither Byzantine authentication nor a proof of eventual delivery. The intersection axioms for Paxos would need new justifications here.

## Questions using this paper

- [Can a short vote count without the receiver checking the advertised value?](../leads/binding-symbol.md)
- [What can a local commitment establish when the last five acknowledgments arrive?](../leads/local-commit.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Protocol refinement](../concepts/protocol-refinement.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
