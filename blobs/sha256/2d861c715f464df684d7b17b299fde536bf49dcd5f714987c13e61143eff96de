---
id: "silence"
title: "Silence"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/missing-voter.md }
---

# Silence

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Guy Goren, Yoram Moses · 2020 · Journal of the ACM 67(1), article 3

[Primary source](https://arxiv.org/pdf/1805.07954v1#page=7) · [DOI 10.1145/3377883](https://doi.org/10.1145/3377883) · Source checked 2026-12-15

## Result

In the synchronous crash model, suppose a process learns a source bit without a message chain from the source. At the end of the preceding round, count the processes reachable by a chain from the source, together with the processes that fail. The union must exceed the fault budget.

## Where to check

Authors’ 2018 manuscript, §3.2, Theorem 2, PDF p. 7. The DOI identifies the journal article.

## Application to ConsensusFast

Try removing an acknowledgment. List who could have learned the missing fact soon enough to speak if the fact were false. Include the faulty identities when counting the potential witnesses.

## Limits of the comparison

A receiver in ConsensusFast has no synchronous deadline for ruling out a late sender. A delivered zero-byte message still has a sender and costs a handler.

## Questions using this paper

- [Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)
- [When can a report of silence help cancel a value?](../leads/missing-voter.md)

## Concepts

[Silence and null messages](../concepts/silence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Possible fault sets](../concepts/fault-sets.md) · [Network assumptions](../concepts/network-assumptions.md) · [Neutral reports](../concepts/neutral-report.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
