---
id: "delayed-replication"
title: "Efficient Straggler Replication in Large-Scale Parallel Computing"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/delayed-replica.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: motivates, target: leads/restoration-residual.md }
---

# Efficient Straggler Replication in Large-Scale Parallel Computing

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Da Wang, Gauri Joshi, Gregory W. Wornell · 2019 · ACM Transactions on Modeling and Performance Evaluation of Computing Systems 4(2)

[Primary source](https://sia.mit.edu/wp-content/uploads/2019/07/2019-wang-joshi-wornell-tompecs.pdf#page=6) · [DOI 10.1145/3310336](https://doi.org/10.1145/3310336) · Source checked 2026-12-15

## Result

Once a chosen fraction of tasks has finished, a scheduler can replicate unfinished tasks and either keep or stop the originals. A kept copy has already survived to the replication time. Its remaining duration follows that conditional distribution. The analysis separates job completion from total machine time.

## Where to check

ACM TOMPECS 4(2), Article 7. See §§2.2–2.4, Definition 1 and Figures 1–2 on PDF pp. 3–5. In §3.1, Theorem 1 on PDF p. 6 separates work before and after replication, including the conditional survival term after equation (8).

## Application to ConsensusFast

When a symbol is followed by a literal vote, record which receivers are still waiting when the second transmission starts. Among those receivers, count when the literal beats the original route to usable evidence. Count work imposed on other receivers and on the sender’s later traffic too.

## Limits of the comparison

The model assumes independent, identically distributed execution times, immediate completion feedback and cancellation of remaining copies. The delayed message can share queues with the original and may carry stronger evidence. Its sender may owe it to recovery even after one receiver has acted.

## Questions using this paper

- [Who still benefits when the full vote is sent?](../leads/restoration-residual.md)

## Concepts

[Delayed replication](../concepts/delayed-replica.md) · [Timing margin](../concepts/timing-margin.md) · [Deferred votes](../concepts/deferred-vote.md) · [Delayed correction](../concepts/delayed-correction.md) · [Paired comparison](../concepts/paired-comparison.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
