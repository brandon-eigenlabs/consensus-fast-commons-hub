---
id: "ociorcool"
title: "OciorCOOL: Faster Byzantine Agreement and Reliable Broadcast"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
---

# OciorCOOL: Faster Byzantine Agreement and Reliable Broadcast

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jinyuan Chen · 2024 · arXiv preprint 2409.06008

[Primary source](https://arxiv.org/abs/2409.06008) · [DOI 10.48550/arXiv.2409.06008](https://doi.org/10.48550/arXiv.2409.06008) · Source checked 2026-12-15

## Result

The paper shortens the filtering process of COOL. In its separate asynchronous reliable broadcast construction, completing the second symbol-check phase with a positive indicator implies a unique initial message among the successful honest participants.

## Where to check

Version 1. Table I on page 2 and Lemma 3 on page 6 for agreement. Algorithm 3 on page 11, Theorems 5–6 on pages 14–15 and Lemma 11 on page 16 for broadcast.

## Application to ConsensusFast

When trying to remove a confirmation exchange, identify the exact earlier event that would replace the last uniqueness check. Model two groups that have each passed the first comparison and attempt to keep both eligible through the next one.

## Limits of the comparison

The agreement construction is synchronous. The asynchronous broadcast variant has a designated source and a possible default output, and it still exchanges several kinds of evidence.

## Questions using this paper

- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)

## Concepts

[Information dispersal](../concepts/dispersal.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Erasure coding](../concepts/erasure-coding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
