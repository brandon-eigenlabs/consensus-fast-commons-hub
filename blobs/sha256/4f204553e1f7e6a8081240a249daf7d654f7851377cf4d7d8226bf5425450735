---
id: "minimmit"
title: "Minimmit: Fast Finality with Even Faster Blocks"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/nullification.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: motivates, target: leads/missing-voter.md }
---

# Minimmit: Fast Finality with Even Faster Blocks

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Brendan Kobayashi Chou, Andrew Lewis-Pye, Patrick O’Grady · 2026 · Financial Cryptography 2026, authors’ arXiv version 7

[Primary source](https://arxiv.org/pdf/2508.10862v7#page=11) · [DOI 10.48550/arXiv.2508.10862](https://doi.org/10.48550/arXiv.2508.10862) · Source checked 2026-12-15

## Result

A voter that already supported a block can nullify its view after seeing 2f + 1 distinct signers who either nullified the view or voted for another block. The proof considers the first correct supporter of a block with n − f votes who could nullify. At most 2f parties lie outside its correct supporters, and none of those supporters could yet have supplied the missing evidence.

## Where to check

Version 7, §2, p. 4 and §4, pp. 8–9. Algorithm 1, lines 13–14 and 24–28, and Lemmas 5.1–5.3, PDF pp. 10–12.

## Application to ConsensusFast

If an acknowledgment and a later refusal can come from the same honest sender, identify the earliest such refusal among the honest supporters. Count the distinct sources available before that event, including senders whose reports fit two values.

## Limits of the comparison

The protocol assumes n ≥ 5f + 1, signatures, a public-key infrastructure and partial synchrony. At seven participants and two faults the two certificate sizes both become five, and the paper’s view-progress argument cannot simply be reused.

## Questions using this paper

- [When can a report of silence help cancel a value?](../leads/missing-voter.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Neutral reports](../concepts/neutral-report.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Nullification](../concepts/nullification.md) · [Refusals and contrary votes](../concepts/refusals.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
