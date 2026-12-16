---
id: "common-random-numbers"
title: "Some Guidelines and Guarantees for Common Random Numbers"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: motivates, target: leads/rare-losses.md }
---

# Some Guidelines and Guarantees for Common Random Numbers

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Paul Glasserman, David D. Yao · 1992 · Management Science 38(6)

[Primary source](https://business.columbia.edu/sites/default/files-efs/pubfiles/4261/glasserman_yao_guidelines.pdf#page=2) · [DOI 10.1287/mnsc.38.6.884](https://doi.org/10.1287/mnsc.38.6.884) · Source checked 2026-12-15

## Result

Using the same random inputs to simulate two systems can reduce the variance of a difference by increasing covariance. The paper gives sufficient conditions for several types of comparisons and explains why the correspondence between random inputs matters.

## Where to check

Management Science 38(6), pp. 884–908. Start with the variance identity and the discussion of structural comparisons and synchronization on pp. 884–885. See the conclusions on p. 904.

## Application to ConsensusFast

Generate one set of proposals, orders and audiences for a paired suite, then reuse it across all policies. Measure the covariance of their completed scores and check that a divergent branch cannot consume another sender’s draw.

## Limits of the comparison

A fixed seed alone can produce different input alignments in different programs. Changes in event order can also be discontinuous. Check the empirical paired variance separately from the error introduced by the simulator.

## Questions using this paper

- [How much can a higher win count hide?](../leads/rare-losses.md)

## Concepts

[Paired comparison](../concepts/paired-comparison.md) · [Sampling risk](../concepts/sampling-risk.md) · [Order of local events](../concepts/event-order.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
