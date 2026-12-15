---
id: "frugal"
title: "Frugal Byzantine Computing"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: motivates, target: leads/vote-before-receipt.md }
---

# Frugal Byzantine Computing

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Marcos K. Aguilera, Naama Ben-David, Rachid Guerraoui, Dalia Papuc, Athanasios Xygkis, Igor Zablotchi · 2021 · DISC 2021, LIPIcs 209, article 3

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol209-disc2021/LIPIcs.DISC.2021.3/LIPIcs.DISC.2021.3.pdf#page=11) · [DOI 10.4230/LIPIcs.DISC.2021.3](https://doi.org/10.4230/LIPIcs.DISC.2021.3) · Source checked 2026-12-15

## Result

The consistent broadcast receiver can deliver after seeing the same message in every slot. The slower rule checks n − f copies with the sender’s signature and excludes a conflicting signed value. A single pass over the slots can miss a concurrent conflict. The algorithm rereads empty slots until a pass fills none.

## Where to check

Role definitions and §5.1 on p. 3:10. Algorithm 1, lines 21–40, and the example immediately below on p. 3:11 (PDF pp. 10–11).

## Application to ConsensusFast

Label each fact by who could check it. A recipient can verify the signature on a copied value. Seeing no conflicting signed slot is a fact about that recipient’s scan. Likewise, learning that 5 reported a group leaves open whether 3 checked a matching vote at the time of its local action.

## Limits of the comparison

The algorithm uses single-writer shared registers. Its copies can all carry the same sender’s signature. They cannot be counted as separate voters in ConsensusFast, and silence on an asynchronous channel cannot replace a register read.

## Questions using this paper

- [Which packet arrived before the acknowledgment?](../leads/vote-before-receipt.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Order of local events](../concepts/event-order.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
