---
id: "two-step-bounds"
title: "Brief Announcement: Revisiting Lower Bounds for Two-Step Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/restore-price.md }
---

# Brief Announcement: Revisiting Lower Bounds for Two-Step Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Fedor Ryabinin, Alexey Gotsman, Pierre Sutra · 2025 · ACM Symposium on Principles of Distributed Computing (PODC 2025)

[Primary source](https://arxiv.org/pdf/2505.03627v2#page=2) · [DOI 10.1145/3732772.3733541](https://doi.org/10.1145/3732772.3733541) · Source checked 2026-12-15

## Result

For their two-step conditions with e initial crashes in fast executions and f crashes tolerated overall, the tight process counts are max(2e + f, 2f + 1) for the consensus task and max(2e + f − 1, 2f + 1) for the object. The task requires a fast decision by some process for each input configuration and stronger coverage under unanimity.

## Where to check

PODC 2025, pp. 58–61. The linked extended version is titled Revisiting Lower Bounds for Two-Step Consensus. See Definitions 2–4 and Theorems 1–2 on PDF p. 2, Lemma 1 on p. 3 and Definition 5 and Appendix B on pp. 5–6.

## Application to ConsensusFast

State who must return early before proving a bound. Compare a run in which only 0 needs five acknowledgments with one in which a designated follower also has to return early. Identify which information a later participant must reconstruct in each case.

## Limits of the comparison

The results concern crash failures and partial synchrony. The object permits a process never to propose, and its fast executions have their own definition. Neither formula is a Byzantine threshold for seven participants.

## Questions using this paper

- [What does requiring the same five senders rule out?](../leads/exact-ack-group.md)
- [Does saving a byte now make an explicit vote arrive too late?](../leads/restore-price.md)

## Concepts

[Lower bounds](../concepts/lower-bounds.md) · [Optimistic decisions](../concepts/fast-path.md) · [Message delays](../concepts/communication-depth.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Merging executions](../concepts/execution-merging.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
