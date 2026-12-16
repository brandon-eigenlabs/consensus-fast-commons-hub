---
id: "tail-at-scale"
title: "The Tail at Scale"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: motivates, target: leads/packet-order.md }
  - { rel: motivates, target: leads/rare-losses.md }
---

# The Tail at Scale

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jeffrey Dean, Luiz André Barroso · 2013 · Communications of the ACM 56(2)

[Primary source](https://cs.brown.edu/courses/csci2950-u/s18/papers/p74-dean.pdf#page=3) · [DOI 10.1145/2408776.2408794](https://doi.org/10.1145/2408776.2408794) · Source checked 2026-12-15

## Result

A request depending on many completions can be slow even when one component usually finishes quickly. The authors compare one subrequest, completion of nearly all subrequests and the wait for the final one. The last fraction can contribute heavily to tail latency.

## Where to check

Communications of the ACM 56(2), pp. 74–80. On p. 76 see the fan-out calculation and discussion of Table 1, then the distinction between waiting for all replies and waiting for most of them.

## Application to ConsensusFast

Check whether a faster node was the last required node in its execution. Then test whether that execution set the maximum of its behavior. An improvement can disappear at either step.

## Limits of the comparison

A service percentile concerns repeated requests. Here the score takes a maximum over a specified list of cases, and fault tolerance constrains which commitments can justify a return. Dropping a slow response requires a separate proof.

## Questions using this paper

- [When can a shorter vote delay agreement?](../leads/packet-order.md)
- [How much can a higher win count hide?](../leads/rare-losses.md)

## Concepts

[Timing margin](../concepts/timing-margin.md) · [Progress estimation](../concepts/progress-estimation.md) · [Sampling risk](../concepts/sampling-risk.md) · [Totality delay](../concepts/totality-delay.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
