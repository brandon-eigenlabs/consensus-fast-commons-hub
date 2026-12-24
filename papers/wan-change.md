---
id: "wan-change"
title: "When and How to Change Quorums on Wide Area Networks"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-choice.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: motivates, target: leads/last-receiver.md }
---

# When and How to Change Quorums on Wide Area Networks

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Michael G. Merideth, Florian Oprea, Michael K. Reiter · 2009 · IEEE International Symposium on Reliable Distributed Systems (SRDS) 2009

[Primary source](https://reitermk.github.io/papers/2009/SRDS.pdf#page=4) · [DOI 10.1109/SRDS.2009.35](https://doi.org/10.1109/SRDS.2009.35) · Source checked 2026-12-24

## Result

Clients that repeatedly choose the quorum with the lowest estimated response time can shift traffic together. The authors compare this policy with moving only part of the access probability at each step. Their grid experiment shows why both load and the cost of making the choice matter.

## Where to check

Proceedings, pp. 12–21. See §IV-B–C, Figures 2–3 on p. 15 (PDF p. 4), and Figure 4 with Table I on p. 16 (PDF p. 5).

## Application to ConsensusFast

Try two locally valid rosters at the same sender. Change only the reply selected there, then measure the packet that blocks the last receiver. Separately vary the timing of a competing short vote.

## Limits of the comparison

The clients adapt across requests using response-time histories. A single ConsensusFast instance has no such measurements. Only observed and validated local events can select a protocol action. The grid experiment supplies a comparison method, without predicting the sign of the timing change.

## Questions using this paper

- [Can changing one byte help a receiver that lacks a vote?](../leads/last-receiver.md)

## Concepts

[Choosing among valid quorums](../concepts/quorum-choice.md) · [Order of local events](../concepts/event-order.md) · [Paired comparison](../concepts/paired-comparison.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
