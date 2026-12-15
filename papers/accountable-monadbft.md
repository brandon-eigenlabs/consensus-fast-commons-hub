---
id: "accountable-monadbft"
title: "Accountable MonadBFT: Fast, Responsive, Fork-Resistant Consensus with Speculation Accountability"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/nullification.md }
  - { rel: motivates, target: leads/missing-voter.md }
---

# Accountable MonadBFT: Fast, Responsive, Fork-Resistant Consensus with Speculation Accountability

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Mohammad Mussadiq Jalalzai, Kushal Babel, Jovan Komatovic, Tobias Klenze, Sourav Das, Fatima Elsheimy, Mike Setrin, John Bergschneider, Babak Poorebrahim Gilkalaye · 2026 · DISC 2026, LIPIcs 397, article 47

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol397-disc2026/LIPIcs.DISC.2026.47/LIPIcs.DISC.2026.47.pdf#page=14) · [DOI 10.4230/LIPIcs.DISC.2026.47](https://doi.org/10.4230/LIPIcs.DISC.2026.47) · Source checked 2026-12-15

## Result

An incomplete timeout certificate drawn from 2f + 1 validators must have a unique highest proposal. When the highest proposals conflict, a complete certificate accounts for every validator with either a local tip or a combined proof of silence. The leader selects a most frequent tip among those at the highest view. A silence proof combines attestations from 2f + 1 validators.

## Where to check

Sections 5.2.1–5.2.2, pp. 47:14–47:15. Section 5.3 on p. 47:16 distinguishes evidence of silence from direct evidence of misbehavior.

## Application to ConsensusFast

In a recovery table, give an absent sender its own column. Compare a missing message, a received refusal and several peers saying that they heard nothing. Which one actually constrains what the sender could have told a different observer?

## Limits of the comparison

A silence report depends on a waiting interval and its accuracy depends on network stabilization. The challenge permits unbounded finite delays and supplies no transferable signed attestations. Accountability for reversing speculation is also weaker than irrevocable agreement.

## Questions using this paper

- [When can a report of silence help cancel a value?](../leads/missing-voter.md)

## Concepts

[Silence and null messages](../concepts/silence.md) · [Equivocation](../concepts/equivocation.md) · [Speculative replies](../concepts/speculative-replies.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Nullification](../concepts/nullification.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
