---
id: "rohc-order"
title: "RObust Header Compression (ROHC): ROHC over Channels That Can Reorder Packets"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: motivates, target: leads/context-order.md }
---

# RObust Header Compression (ROHC): ROHC over Channels That Can Reorder Packets

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

G. Pelletier, L-E. Jonsson, K. Sandlund · 2006 · RFC 4224, Informational

[Primary source](https://www.rfc-editor.org/rfc/rfc4224.html#section-5.1.2) · [DOI 10.17487/RFC4224](https://doi.org/10.17487/RFC4224) · Source checked 2026-12-15

## Result

In reliable mode a late update can move the decompressor back to a reference that the compressor has discarded. An ordinary packet can also arrive after a newer update and be decoded against the wrong reference. Reordering two packets that leave the context unchanged avoids this particular problem.

## Where to check

RFC 4224, §3.1 on p. 5 and §5.1.2 on pp. 9–10, especially the two cases in §5.1.2.2. See also §6.1.2.1 on pp. 16–17.

## Application to ConsensusFast

Record which earlier packet a compact message uses and which packet may change that association. Try reversing two updates and then reversing an update and a reference. An implementation can handle one order correctly and still fail the other.

## Limits of the comparison

This informational analysis concerns specific ROHC profiles and modes. An immutable table indexed by sender and position has different behavior. Nothing in the memo establishes which packet orders are possible in an individual benchmark execution.

## Questions using this paper

- [Can an earlier or later hint change which value a reference means?](../leads/context-order.md)

## Concepts

[Context synchronization](../concepts/context-synchronization.md) · [Order of local events](../concepts/event-order.md) · [Wire encoding](../concepts/wire-encoding.md) · [Network assumptions](../concepts/network-assumptions.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
