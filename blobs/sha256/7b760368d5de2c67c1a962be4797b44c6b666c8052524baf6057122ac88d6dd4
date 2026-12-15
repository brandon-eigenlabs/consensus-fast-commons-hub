---
id: "pullcast"
title: "Multivalued Consensus: General Adversaries Require More Communication"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: motivates, target: leads/after-output.md }
---

# Multivalued Consensus: General Adversaries Require More Communication

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Mose Mizrahi, Roger Wattenhofer · 2026 · DISC 2026, 43:1–43:23

[Primary source](https://arxiv.org/pdf/2608.17998#page=15) · [DOI 10.4230/LIPIcs.DISC.2026.43](https://doi.org/10.4230/LIPIcs.DISC.2026.43) · Source checked 2026-12-15

## Result

For specific projective adversary families parametrized by dimension d, terminating reliable broadcast under efficient send omissions costs Ω(Ln^(1+1/d)) expected bits when L = Ω(n^(1−1/d)) and safety probability exceeds one half by a constant. PullCast allows service after output and achieves perfect reliability against general omissions with O(Ln + n² log n) bits at fixed redundancy.

## Where to check

Full version, Theorem 3, pp. 15–16, Section 6.1 and Theorem 8, pp. 19–21. Section 7, p. 26, discusses crash faults separately.

## Application to ConsensusFast

Trace whether a lagging party needs new responses from an actor that already returned. Distinguish scheduled delivery of earlier messages from new transmissions after the return.

## Limits of the comparison

The lower bound uses non-threshold fault families and a termination requirement stronger than merely returning a value. The constructive theorem covers omissions. The full version only sketches an extension to Byzantine behavior.

## Questions using this paper

- [Who supplies the missing bytes after a return?](../leads/after-output.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Lower bounds](../concepts/lower-bounds.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
