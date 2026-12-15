---
id: "pbft-recovery"
title: "Practical Byzantine Fault Tolerance and Proactive Recovery"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: motivates, target: leads/frozen-cut.md }
---

# Practical Byzantine Fault Tolerance and Proactive Recovery

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Miguel Castro, Barbara Liskov · 2002 · ACM Transactions on Computer Systems 20(4), pages 398–461

[Primary source](https://pages.cs.wisc.edu/~remzi/Classes/739/Fall2018/Papers/p398-castro.pdf) · [DOI 10.1145/571637.571640](https://doi.org/10.1145/571637.571640) · Source checked 2026-12-15

## Result

A prepared certificate constrains one view. A local commitment requires that certificate and 2f + 1 commits for the position and view. The later view change reads evidence of preparation to protect prior commitments.

## Where to check

Section 4.3, especially pages 408–409, and Section 4.5 on view change.

## Application to ConsensusFast

Write down the fact that sending an acknowledgment implies about its sender. Taking away one prepare-like input can invalidate that implication even if the final count stays at five.

## Limits of the comparison

Sequence numbers, view change and proactive recovery in a replicated state machine differ from an asynchronous one-shot return. Neither the liveness argument nor its timing assumptions transfer directly.

## Questions using this paper

- [What does a reply still permit its sender to do?](../leads/frozen-cut.md)

## Concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Fallback and locks](../concepts/fallback.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
