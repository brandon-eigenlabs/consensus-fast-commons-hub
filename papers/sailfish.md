---
id: "sailfish"
title: "Sailfish: Towards Improving the Latency of DAG-Based BFT"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/conditional-denial.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: motivates, target: leads/two-options.md }
---

# Sailfish: Towards Improving the Latency of DAG-Based BFT

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nibesh Shrestha, Rohan Shrothrium, Aniket Kate, Kartik Nayak · 2025 · IEEE Symposium on Security and Privacy 2025

[Primary source](https://opencryptology.org/2024/472/versions/20260428T172000Z.pdf#page=16) · [DOI 10.1109/SP61157.2025.00021](https://doi.org/10.1109/SP61157.2025.00021) · Source checked 2026-12-15

## Result

A directly committed leader has 2f + 1 references in the next round. If the next leader is outside the honest part of that set, at least f + 1 honest nonleaders reference the earlier leader. They cannot also send a no-vote for that round, so a no-vote quorum cannot justify omitting it.

## Where to check

Proceedings, pp. 1928–1946. In the linked revision of ePrint 2024/472 see Figure 2, lines 63–69 on PDF p. 6 and Appendix B, Claim 1 on PDF p. 16.

## Application to ConsensusFast

Name the action that makes a later negative impossible. At 3 an ordinary refusal alone can coexist with a preliminary reply to 6. Check which additional statement eliminates the possibility that 6 used it.

## Limits of the comparison

The argument concerns a path in a reliably broadcast graph. Its no-vote certificate is signed and its rounds use timeouts. A local collection of negatives in ConsensusFast cannot automatically be transferred to a second observer.

## Questions using this paper

- [Can two recipients clear their options separately?](../leads/two-options.md)

## Concepts

[When a negative reply counts](../concepts/conditional-denial.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Causal paths](../concepts/causal-paths.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
