---
id: "asphalion"
title: "Asphalion: Trustworthy Shielding against Byzantine Faults"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/ordered-local-voters.md }
---

# Asphalion: Trustworthy Shielding against Byzantine Faults

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ivana Vukotic, Vincent Rahli, Paulo Esteves-Veríssimo · 2019 · Proceedings of the ACM on Programming Languages 3 (OOPSLA), article 138

[Primary source](https://ilyasergey.net/CS6213/_static/papers/asphalion.pdf#page=21) · [DOI 10.1145/3360564](https://doi.org/10.1145/3360564) · Source checked 2026-12-15

## Result

The distributed lifting theorem compares two observations of trusted records. With the same owner and identifier, the underlying data agree when the system satisfies the paper’s assumptions. The proof traces both observations to their owner and applies uniqueness there. The MinBFT example spells out the assumptions needed for that step.

## Where to check

§6.6, equations (2)–(6), on p. 138:20. §6.7, Theorem 6.1, on p. 138:21. §7.2 on pp. 138:23–24 (PDF pp. 20–21 and 23–24).

## Application to ConsensusFast

Suppose two receivers use the same honest report locally. What forces the same voter to act in both cases? Fix that choice from the reporter and its original label, then use the uniqueness of the honest voter’s explicit vote. An ordinary use must still retain the designated voter in its group.

## Limits of the comparison

The paper relies on trusted components that enforce identifier discipline even at a faulty host. ConsensusFast has no such counter. A fixed label identifies a voter, while the proof separately needs an honest local action and a binding vote before it can conclude equality.

## Questions using this paper

- [Which participant can rely on its own vote?](../leads/local-signer.md)
- [Which earlier voters must a second local voter retain?](../leads/ordered-local-voters.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Evidence of origin](../concepts/origin-evidence.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Local knowledge](../concepts/local-knowledge.md) · [Designated local voter](../concepts/designated-voter.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
