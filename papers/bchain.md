---
id: "bchain"
title: "BChain: Byzantine Replication with High Throughput and Embedded Reconfiguration"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/recipient-upgrade.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: motivates, target: leads/late-upgrade.md }
---

# BChain: Byzantine Replication with High Throughput and Embedded Reconfiguration

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Sisi Duan, Hein Meling, Sean Peisert, Haibin Zhang · 2014 · OPODIS 2014, Lecture Notes in Computer Science

[Primary source](https://userpages.cs.umbc.edu/hbzhang/files/bchain.pdf#page=27) · [DOI 10.1007/978-3-319-14472-6_7](https://doi.org/10.1007/978-3-319-14472-6_7) · Source checked 2026-12-15

## Result

A faulty sender can produce a valid authenticator for its successor and an invalid one for the next replica. The first replica accepts and forwards the request. The next one refuses it, which can lead an honest forwarder to suspect the wrong neighbor.

## Where to check

Proceedings, pp. 91–106. In the longer author manuscript see Appendix D, “Replacing most signatures with MACs” on PDF p. 27.

## Application to ConsensusFast

Ask whether the proof seen at 6 would still convince 5. To make an ordinary acknowledgment available there, require an authenticated send from 3 to 5 or prove a separate rule for that transfer.

## Limits of the comparison

The example concerns a vector of message authentication codes in chain replication. ConsensusFast supplies authenticated direct deliveries. An eligibility rule for the preliminary packet and the receiver’s own commitment still have to be proved separately.

## Questions using this paper

- [What survives an acknowledgment delivered out of order?](../leads/late-upgrade.md)

## Concepts

[Who can use an upgraded reply](../concepts/recipient-upgrade.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Equivocation](../concepts/equivocation.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
