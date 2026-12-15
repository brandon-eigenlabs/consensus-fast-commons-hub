---
id: "bosco"
title: "Bosco: One-Step Byzantine Asynchronous Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: motivates, target: leads/last-sender.md }
  - { rel: motivates, target: leads/queue-depth.md }
---

# Bosco: One-Step Byzantine Asynchronous Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Yee Jiun Song, Robbert van Renesse · 2008 · DISC 2008, LNCS 5218, pages 438–450

[Primary source](https://research.cs.cornell.edu/Quicksilver/public_pdfs/52180438.pdf) · [DOI 10.1007/978-3-540-87779-0_30](https://doi.org/10.1007/978-3-540-87779-0_30) · Source checked 2026-12-15

## Result

The construction uses a strong vote count for an immediate decision and a weaker threshold to bias subsequent agreement. For identical initial values its one-step guarantees require n > 7t with faults or n > 5t when no processor fails in the favorable execution.

## Where to check

Definitions 5–6 on page 440. Algorithm 1 on page 443. Theorems 7–8 on page 446.

## Application to ConsensusFast

Check whether every participant who misses a fast decision is nevertheless forced to enter fallback with the decided value. Distinguish pre-existing agreement on a local value from agreement reached after receiving advertisements.

## Limits of the comparison

The one-step guarantee begins with unanimous inputs. Neither stated size condition holds for n = 7 and t = 2. This is a different task from deciding an externally validated value after two waves on distinct inputs.

## Questions using this paper

- [Can a receiver finish without a third message from one active sender?](../leads/last-sender.md)
- [Which earlier receipt changes the slowest receiver?](../leads/queue-depth.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Fallback and locks](../concepts/fallback.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Message delays](../concepts/communication-depth.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
