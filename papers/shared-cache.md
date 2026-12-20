---
id: "shared-cache"
title: "A Protocol-Independent Technique for Eliminating Redundant Network Traffic"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/restored-index.md }
---

# A Protocol-Independent Technique for Eliminating Redundant Network Traffic

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Neil T. Spring, David Wetherall · 2000 · ACM SIGCOMM 2000

[Primary source](https://conferences.sigcomm.org/sigcomm/2000/conf/paper/sigcomm2000-3-1.pdf#page=3) · [DOI 10.1145/347059.347408](https://doi.org/10.1145/347059.347408) · Source checked 2026-12-15

## Result

The trace analysis finds byte ranges shared with earlier packets. The proposed two-cache design would send a short token for repeated bytes. If the caches diverge, the far end can encounter a token it cannot expand. The authors discuss requesting the missing packet.

## Where to check

Proceedings, pp. 87–95. See §2.3 on p. 88, then Figure 1 and §3 on p. 89. The conference PDF starts at p. 87, so §3 is on PDF p. 3.

## Application to ConsensusFast

A successful check against the sender’s table establishes what a restoration index denotes there. At the receiver, also ask which authenticated batch supplied the entry and when that batch was processed. An independent full vote can resolve a missing entry.

## Limits of the comparison

The paper implements the redundancy analysis. It leaves synchronization of the two caches as a design problem. Fingerprints and measured repetition provide no guarantee against equivocation or two distinct votes sharing a label.

## Questions using this paper

- [What can a receiver use when a restoration overtakes its hint?](../leads/restored-index.md)

## Concepts

[Context synchronization](../concepts/context-synchronization.md) · [Hint streams](../concepts/hint-streaming.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
