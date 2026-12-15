---
id: "scalable-accountability"
title: "Scalable Accountable Byzantine Agreement and Beyond"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
---

# Scalable Accountable Byzantine Agreement and Beyond

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Pierre Civit, Daniel Collins, Vincent Gramoli, Rachid Guerraoui, Jovan Komatovic, Manuel Vidigueira, Pouriya Zarbafian · 2026 · IEEE Symposium on Security and Privacy 2026, pp. 1215–1234

[Primary source](https://gramoli.github.io/pubs/2026-Scalable-Accountability.pdf#page=10) · [DOI 10.1109/SP63933.2026.00029](https://doi.org/10.1109/SP63933.2026.00029) · Source checked 2026-12-15

## Result

The ABC++ transformation sends a preliminary agreement result to a ratifier. Confirmation permits a decision. A separate propagator distributes certificates for detection. Under Theorem 4’s parameter conditions the transformation adds one decision round, with a negligible loss in the success probability within the fault threshold.

## Where to check

Algorithm 2 and Theorem 2, PDF p. 7. Algorithm 5, lines 5–14, and Theorem 4, PDF pp. 10–11.

## Application to ConsensusFast

Which part of a switching sender’s full commitment must reach a recipient before it returns, and which fields could arrive later solely to help another participant recover? Test the split after both faulty senders stop.

## Limits of the comparison

The construction uses sampled committees, signatures and cryptographic assumptions. Its accountability result assumes a delayed adaptive adversary. A delayed dissemination step here must still guarantee recovery for every allowed fault set under the challenge’s own delivery assumptions.

## Questions using this paper

- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)

## Concepts

[Equivocation](../concepts/equivocation.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Message delays](../concepts/communication-depth.md) · [Sampling risk](../concepts/sampling-risk.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
