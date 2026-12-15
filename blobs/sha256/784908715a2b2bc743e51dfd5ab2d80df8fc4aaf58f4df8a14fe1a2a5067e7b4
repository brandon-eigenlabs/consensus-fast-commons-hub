---
id: "aspen"
title: "Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/late-positive.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
---

# Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Daniel Qian, Xiyu Hao, Jinkun Geng, Yuncheng Yao, Aurojit Panda, Jinyang Li, Anirudh Sivaraman · 2026 · arXiv preprint 2601.03390v3

[Primary source](https://arxiv.org/pdf/2601.03390v3#page=7) · [DOI 10.48550/arXiv.2601.03390](https://doi.org/10.48550/arXiv.2601.03390) · Source checked 2026-12-15

## Result

For n = 3f + 2p + 1 replicas, the n − p fast replies and n − f repair records share at least f + p + 1 correct replicas. When reconstructing the log beyond its checkpoint, Aspen preserves a request in place when that many records agree on its index and history digest. Matching requests can have different prefixes.

## Where to check

Version 3, model on PDF p. 3. Figure 6 and §4.5.3 on p. 7. Theorem B.1 on p. 16, Lemmas B.5–B.6 on p. 18 and the safety proof on p. 19.

## Application to ConsensusFast

Compare replies that agree on a value with replies that also identify the group used to justify it. For n = 7 and f = 2 the paper’s formula gives p = 0, so its fast quorum would need all seven. Check which proof step fails with only five.

## Limits of the comparison

Aspen uses signed messages and a replicated log. Its clocks influence speculative ordering, and its progress proof assumes partial synchrony. An exact group label in the acknowledgment experiment would still need a separate proof of what the label certifies.

## Questions using this paper

- [What does requiring the same five senders rule out?](../leads/exact-ack-group.md)
- [Can a late vote enable a return after recovery has begun?](../leads/late-positive.md)
- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)

## Concepts

[Speculative replies](../concepts/speculative-replies.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Supporting group](../concepts/supporting-group.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
