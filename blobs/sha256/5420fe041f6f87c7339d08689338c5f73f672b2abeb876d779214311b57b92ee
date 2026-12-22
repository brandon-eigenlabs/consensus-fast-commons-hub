---
id: "rank-ordering"
title: "Proposal ranking"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["das-setup-free", "reducer", "bottom-k", "border", "rank-majorization", "correlated-selection", "banyan"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: mixed.md }
  - { rel: related, target: submissions/fe1de47f.md }
  - { rel: related, target: submissions/e4fae483.md }
  - { rel: related, target: submissions/28c427b2.md }
  - { rel: related, target: submissions/aa4d049d.md }
  - { rel: related, target: submissions/335c70d0.md }
  - { rel: related, target: submissions/6dcbb17a.md }
  - { rel: related, target: submissions/9dbbeab7.md }
  - { rel: related, target: submissions/2b99c208.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/1be45381.md }
  - { rel: related, target: submissions/90900dcc.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/leader-election.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/rank-conditioning.md }
  - { rel: motivates, target: leads/collision.md }
  - { rel: motivates, target: leads/row-distance.md }
  - { rel: motivates, target: leads/row-combination.md }
---

# Proposal ranking

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Order validated values under one total order and use full bytes to break short-key ties. A reversible rank may replace part of the wire value when the rest of the value is carried along. This deterministic key has a different job from a secret random rank.

## Check the assumption

If two values have equal short keys, how do two receivers break the tie consistently?

[Comparing mixed-roster acceptance and vote pacing](../mixed.md)

## Questions to investigate

- [What does a two-byte rank erase?](../leads/collision.md)
- [Can a small difference between sets still need a large edit sketch?](../leads/row-distance.md)
- [Can one positive voter combine reports from two different groups?](../leads/row-combination.md)

## Submission studies

- [fe1de47f · Look up a proposal by four bytes and vote for the full value](../submissions/fe1de47f.md) · rejected
- [e4fae483 · Restrict preferred nominations while retaining every voter](../submissions/e4fae483.md) · rejected
- [28c427b2 · Move priority from frame length to bounded release work](../submissions/28c427b2.md) · rejected
- [aa4d049d · Rank the whole value and recover its first word](../submissions/aa4d049d.md) · accepted
- [335c70d0 · Skip one redundant hint when another candidate ranks lower](../submissions/335c70d0.md) · rejected

[All related entries in the concept index](../concepts.md#rank-ordering)

## Papers

- [Asynchronous Consensus without Trusted Setup or Public-Key Cryptography](../papers.md#das-setup-free) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/das-setup-free.md) (2024)
- [Hash-Based Asynchronous MVBA with Optimal Complexity and Near-Optimal Resilience](../papers.md#reducer) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reducer.md) (2026)
- [Tighter Estimation using Bottom-k Sketches](../papers.md#bottom-k) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bottom-k.md) (2008)
- [Implementation of Reduced Form Auctions: A Geometric Approach](../papers.md#border) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/border.md) (1991)
- [Extreme Points and Majorization: Economic Applications](../papers.md#rank-majorization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/rank-majorization.md) (2021)

[All related entries in the concept index](../concepts.md#rank-ordering)

## Nearby concepts

[Wire encoding](../concepts/wire-encoding.md) · [Leader election](../concepts/leader-election.md) · [Input pacing](../concepts/input-pacing.md) · [Conditioning on the competing rank](../concepts/rank-conditioning.md)
