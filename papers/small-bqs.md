---
id: "small-bqs"
title: "Small Byzantine Quorum Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/guard-order.md }
  - { rel: motivates, target: leads/local-signer.md }
---

# Small Byzantine Quorum Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jean-Philippe Martin, Lorenzo Alvisi, Michael Dahlin · 2002 · DSN 2002

[Primary source](https://www.cs.utexas.edu/~lorenzo/papers/smallByz_DSN.pdf#page=4) · [DOI 10.1109/DSN.2002.1028922](https://doi.org/10.1109/DSN.2002.1028922) · Source checked 2026-12-15

## Result

After collecting timestamps, a writer can send the update and return locally while correct servers still process it. Reliable delivery supports a separate definition of global completion. For generic data a reader looks for a matching pair of timestamp and value backed by enough servers to include a correct one. For self-verifying data it can check the pair directly.

## Where to check

§3 on PDF p. 3, Figures 1–2 and §3.1.1 on PDF p. 4, §3.2 on PDF p. 5. Table 1 on PDF p. 7. The proceedings article spans pp. 374–383.

## Application to ConsensusFast

For Triangle (3cefc635), ask two questions of the same report from 1. Which groups can it fill? In which of them has the receiver also seen 1 advertise the proposed value? The group 01234 accepts the position but gives the row no credit as an origin.

## Limits of the comparison

The protocols model correct clients and Byzantine servers. They provide safe register semantics for generic data and regular semantics for self-verifying data. Eventual delivery cannot establish that a particular receiver already holds the extra advertisement.

## Questions using this paper

- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)
- [Which missing participant gets priority?](../leads/guard-order.md)
- [Can the signer’s own vote replace one required remote vote?](../leads/local-signer.md)

## Concepts

[Quorum intersection](../concepts/quorum-intersection.md) · [Quorum families](../concepts/quorum-families.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Local knowledge](../concepts/local-knowledge.md) · [Neutral reports](../concepts/neutral-report.md) · [Required explicit vote](../concepts/required-vote.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
