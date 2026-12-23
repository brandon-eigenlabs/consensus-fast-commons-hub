---
id: "basil"
title: "Basil: Breaking up BFT with ACID (transactions)"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/conditional-denial.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/two-options.md }
---

# Basil: Breaking up BFT with ACID (transactions)

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Florian Suri-Payer, Matthew Burke, Zheng Wang, Yunhao Zhang, Lorenzo Alvisi, Natacha Crooks · 2021 · ACM SOSP 2021

[Primary source](https://www.cs.cornell.edu/~fsp/reports/Suri21Basil.pdf#page=6) · [DOI 10.1145/3477132.3483552](https://doi.org/10.1145/3477132.3483552) · Source checked 2026-12-15

## Result

In a shard with 5f + 1 replicas, f + 1 abort votes show that at least one correct replica objected. That tally needs a further stage to become durable. A set of 3f + 1 abort votes rules out a competing commit tally. An abort carrying proof of a conflicting committed transaction can also suffice.

## Where to check

Proceedings, pp. 1–17. See §4.2 on PDF pp. 5–7, particularly the Stage 1 reply and abort cases (2), (4) and (5) on pp. 6–7.

## Application to ConsensusFast

Distinguish what one observer can infer from a negative and what must remain impossible for every observer. Test the two reasons 3 might be cleared for x separately, including a run in which 6 stays silent.

## Limits of the comparison

These are signed votes on a transaction with dependencies and possible conflicting commits. Neither the thresholds nor a transferable proof of a conflicting transaction are available from a seven-party exchange of ordinary acknowledgments.

## Questions using this paper

- [Can two recipients clear their options separately?](../leads/two-options.md)

## Concepts

[When a negative reply counts](../concepts/conditional-denial.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
