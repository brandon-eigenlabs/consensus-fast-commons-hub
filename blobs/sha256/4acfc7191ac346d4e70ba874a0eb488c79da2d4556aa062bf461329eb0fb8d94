---
id: "bracha-dolev"
title: "Practical Byzantine Reliable Broadcast on Partially Connected Networks"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: motivates, target: leads/identify-relay.md }
---

# Practical Byzantine Reliable Broadcast on Partially Connected Networks

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Silvia Bonomi, Jérémie Decouchant, Giovanni Farina, Vincent Rahli, Sébastien Tixeuil · 2021 · IEEE ICDCS 2021

[Primary source](https://arxiv.org/pdf/2104.03673v2#page=7) · [DOI 10.1109/ICDCS51616.2021.00055](https://doi.org/10.1109/ICDCS51616.2021.00055) · Source checked 2026-12-15

## Result

Delivering an ECHO can trigger a participant’s own READY. The sender can combine the forwarded ECHO and its READY in one packet. Algorithm 3 updates the two path records separately and tests delivery separately before acting on either message.

## Where to check

ICDCS 2021, pp. 506–516. In the extended version v2 see §3 on p. 3, MD.2 on p. 4, MBD.3 and MBD.4 on pp. 6–7 and Algorithm 3, lines 1–15, on p. 7.

## Application to ConsensusFast

For one compact reply, distinguish the sender’s own commitment from an assertion about what that sender received. Identify exactly which earlier message, local check and honesty assumption support each inference. The receiver may be able to use one inference before the other.

## Limits of the comparison

The combined packet names both roles and supports routing on a partially connected network. ConsensusFast authenticates the immediate sender. A report about a third party can supply evidence only through the protocol’s own checks and fault assumptions.

## Questions using this paper

- [Must a receiver identify the honest relay?](../leads/identify-relay.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Order of local events](../concepts/event-order.md) · [Wire encoding](../concepts/wire-encoding.md) · [Relay thresholds](../concepts/relay-threshold.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
