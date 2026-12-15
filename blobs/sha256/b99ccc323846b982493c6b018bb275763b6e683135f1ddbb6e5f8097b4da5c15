---
id: "fast-tendermint"
title: "Fast Tendermint: Speeding Up a Foundational Consensus Protocol"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/two-early-rows.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
---

# Fast Tendermint: Speeding Up a Foundational Consensus Protocol

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Preston Vander Vos, Daniel Cason · 2026 · arXiv preprint, version 2

[Primary source](https://arxiv.org/abs/2608.13434) · [DOI 10.48550/arXiv.2608.13434](https://doi.org/10.48550/arXiv.2608.13434) · Source checked 2026-12-15

## Result

With n > 5f, a decision supported by n − f precommits forces every correct entrant to the next round to observe at least n − 3f > 2f votes for that identifier. The round transition records a value supported by 2f + 1 precommits before proceeding.

## Where to check

Version 2, Algorithm 1, especially lines 32–34 and 48–49. Section 4, Lemmas 1–2 and the second base case of Lemma 2, PDF pp. 4–5.

## Application to ConsensusFast

Which fact about a possible early return must be recorded before the first public lock candidate is sent, and can that fact still be established if the full vote arrives after the recovery reports?

## Limits of the comparison

The protocol assumes partial synchrony, enough replicas for n > 5f and collision-resistant identifiers. At seven replicas and f = 2 its n − 3f lower bound is only one. A symbol that omits the identifier also loses the equality test used in the proof.

## Questions using this paper

- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)
- [Is one early report more useful than two?](../leads/two-early-rows.md)
- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Fallback and locks](../concepts/fallback.md) · [Binding a vote](../concepts/binding.md) · [External validity](../concepts/external-validity.md) · [Adopting a preference](../concepts/adoption.md) · [Equivocation](../concepts/equivocation.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
