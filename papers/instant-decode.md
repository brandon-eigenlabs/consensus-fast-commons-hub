---
id: "instant-decode"
title: "On Throughput and Decoding Delay Performance of Instantly Decodable Network Coding"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: motivates, target: leads/restored-index.md }
  - { rel: motivates, target: leads/ninth-position.md }
---

# On Throughput and Decoding Delay Performance of Instantly Decodable Network Coding

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Mingchao Yu, Parastoo Sadeghi, Neda Aboutorab · 2013 · arXiv:1309.0607v1

[Primary source](https://arxiv.org/pdf/1309.0607#page=3) · [DOI 10.48550/arXiv.1309.0607](https://doi.org/10.48550/arXiv.1309.0607) · Source checked 2026-12-15

## Result

The same XOR helps a receiver that lacks exactly one of its component packets. A receiver missing two cannot extract either immediately. A receiver with all components learns nothing new. The paper records the time of each recovery separately from completion of the whole block.

## Where to check

Version 1, §II.B–C, PDF pp. 2–3. Figure 1, Definitions 3–7, Example 2 and Table I on p. 3 distinguish a useful packet, a missing dependency and a decoding time.

## Application to ConsensusFast

Classify a compact restore separately at every recipient. One has the complete hinted value, another has only a fragment and a third already holds the vote. The same number of delivered packets can therefore produce different changes in usable evidence.

## Limits of the comparison

The coding model uses feedback, erasures and receivers that discard undecodable combinations. A ConsensusFast reference selects a sender’s entry. It carries no parity equation. Whether a blocked reply is retried depends on the actual handler.

## Questions using this paper

- [What can a receiver use when a restoration overtakes its hint?](../leads/restored-index.md)
- [When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Concepts

[Instant decoding](../concepts/instant-decoding.md) · [Side information](../concepts/side-information.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Progress estimation](../concepts/progress-estimation.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
