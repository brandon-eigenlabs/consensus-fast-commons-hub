---
id: "independent-voters"
title: "Two local voters cannot act independently"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["velisarios", "asphalion", "johnson-cliques"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-voters.json"]
relations:
  - { rel: derives-from, target: voter.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/ordered-local-voters.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: related, target: concepts/non-equivocation.md }
---

# Two local voters cannot act independently

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Requiring every ordinary group to include both voters leaves the case of two local uses unresolved.

## Witness

Groups 01235 and 01246 use the same report at 1 with faulty voters 0 and 2. The honest local voters 3 and 4 can cast opposite votes, each outside the other group.

## Scope

Independent local checks admit 731 pairs. Requiring the later voter to retain the earlier one leaves zero in the same search. That test omits delivery order and recovery.

## Check the argument

- [Whose vote can change the meaning of a report?](../voter.md)
- [Supporting data · voters.json](../COMMONS.md#file-voters.json)

## What to try next

[Which earlier voters must a second local voter retain?](../leads/ordered-local-voters.md)

## Background

- [Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq](../papers.md#velisarios) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/velisarios.md) (2018)
- [Asphalion: Trustworthy Shielding against Byzantine Faults](../papers.md#asphalion) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asphalion.md) (2019)
- [The Clique Structure of Johnson Graphs](../papers.md#johnson-cliques) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/johnson-cliques.md) (2022)

## Concepts

[Designated local voter](../concepts/designated-voter.md) · [Required explicit vote](../concepts/required-vote.md) · [Reusing a group report](../concepts/row-reuse.md) · [Priority among omissions](../concepts/priority-order.md) · [Non-equivocation](../concepts/non-equivocation.md)
