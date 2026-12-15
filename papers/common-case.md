---
id: "common-case"
title: "Byzantine Consensus in the Common Case"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/launch-margin.md }
---

# Byzantine Consensus in the Common Case

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Guy Goren, Yoram Moses · 2019 · arXiv preprint 1905.06087v1

[Primary source](https://arxiv.org/pdf/1905.06087v1#page=9) · [DOI 10.48550/arXiv.1905.06087](https://doi.org/10.48550/arXiv.1905.06087) · Source checked 2026-12-15

## Result

Two short protocols can precede a multivalued Byzantine consensus protocol with n greater than kt for k at least three. They choose a plurality value in the failure-free case after two or three synchronous rounds. The three-round variant halves the stated leading bit bound for that case.

## Where to check

Version 1, §2.1, pp. 3–4. Theorem 4, p. 9 and proof on pp. 20–21. Theorems 5 and 6, pp. 10–11.

## Application to ConsensusFast

When one participant returns early, identify the exact information that forces a participant still running the base protocol to favor the same result. Also check which messages the early participant must continue sending.

## Limits of the comparison

The fast case uses synchrony and the paper’s own validity rule. A plurality need not be a locally validated proposal. The protocol here must also make progress in the face of arbitrary finite delays.

## Questions using this paper

- [Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)
- [Which order changes actually move the last decision?](../leads/launch-margin.md)

## Concepts

[Silence and null messages](../concepts/silence.md) · [Optimistic decisions](../concepts/fast-path.md) · [Fallback and locks](../concepts/fallback.md) · [External validity](../concepts/external-validity.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
