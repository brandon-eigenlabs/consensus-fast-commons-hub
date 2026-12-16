---
id: "paxos-commit"
title: "Consensus on Transaction Commit"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: motivates, target: leads/pooled-receipts.md }
---

# Consensus on Transaction Commit

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jim Gray, Leslie Lamport · 2006 · ACM Transactions on Database Systems 31(1)

[Primary source](https://lamport.azurewebsites.net/video/consensus-on-transaction-commit.pdf#page=15) · [DOI 10.1145/1132863.1132867](https://doi.org/10.1145/1132863.1132867) · Source checked 2026-12-15

## Result

Paxos Commit runs one consensus instance per resource manager. Choosing Prepared requires a proposal of Prepared by that manager in ballot zero. An Aborted proposal from the manager in ballot zero rules that out. A later leader can send an Aborted proposal even in an instance that ultimately chooses Prepared.

## Where to check

ACM Transactions on Database Systems 31(1), pp. 133–160. In the linked revision of 5 July 2017, see §4.1, Phase 2a on PDF p. 12, and §4.2 on PDF pp. 14–15, especially the ballot-zero shortcut on p. 15.

## Application to ConsensusFast

An early vote and a terminal disclosure justify different inferences. For each rule that uses a prior vote in recovery, ask what rules out a later change of commitment. Then test whether the same inference would survive if the terminal disclosure were missing.

## Limits of the comparison

The shortcut depends on the special role of the ballot-zero sender and the benign failure model. It cannot justify trusting an arbitrary Byzantine statement. A rule about a chosen value also need not hold for every proposal.

## Questions using this paper

- [What can a disagreement prove when only two supporters remain?](../leads/one-more-backer.md)
- [Which facts survive when a sender’s private view is hidden?](../leads/pooled-receipts.md)

## Concepts

[Evidence of receipt](../concepts/receipt-evidence.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md) · [Decision preconditions](../concepts/decision-conditions.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
