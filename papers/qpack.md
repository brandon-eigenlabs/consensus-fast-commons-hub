---
id: "qpack"
title: "QPACK: Field Compression for HTTP/3"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: motivates, target: leads/usable-vote.md }
  - { rel: motivates, target: leads/packet-order.md }
---

# QPACK: Field Compression for HTTP/3

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

C. Krasic, M. Bishop · 2022 · RFC 9204, Standards Track

[Primary source](https://www.rfc-editor.org/rfc/rfc9204.pdf#page=7) · [DOI 10.17487/RFC9204](https://doi.org/10.17487/RFC9204) · Source checked 2026-12-15

## Result

An encoder tracks the insertions acknowledged by its peer. A field section also specifies how many insertions it needs. A decoder that has processed too few waits. The encoder limits the streams that could block and protects entries still needed by outstanding references.

## Where to check

RFC 9204, edited by A. Frindell. See §2.1.1 on p. 6, §2.1.2 on pp. 7–8, §2.1.4 on p. 8, §2.2.1 on p. 9 and Appendix B.2 on p. 36.

## Application to ConsensusFast

For a short vote, compare the entries needed to interpret it with those installed at each recipient and those the sender knows that recipient has installed. Test the time and traffic costs of using only confirmed entries, allowing a pending vote or sending the value directly.

## Limits of the comparison

QPACK has an ordered stream for table updates and rules for acknowledgments, cancellations and eviction. A count of individually arriving hints may have gaps. Two recipients of a Byzantine sender can also see different contents at the same position.

## Questions using this paper

- [Can an earlier or later hint change which value a reference means?](../leads/context-order.md)
- [Which sender benefits from the shortest representation?](../leads/usable-vote.md)
- [When can a shorter vote delay agreement?](../leads/packet-order.md)

## Concepts

[Context synchronization](../concepts/context-synchronization.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Hint streams](../concepts/hint-streaming.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Retaining evidence across stages](../concepts/retained-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
