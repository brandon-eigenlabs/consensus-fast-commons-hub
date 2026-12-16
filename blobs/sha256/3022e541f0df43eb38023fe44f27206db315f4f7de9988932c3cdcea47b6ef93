---
id: "sequence"
title: "A Little Knowledge Goes a Long Way: Knowledge-Based Derivations and Correctness Proofs for a Family of Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: motivates, target: leads/identify-relay.md }
  - { rel: motivates, target: leads/packet-order.md }
---

# A Little Knowledge Goes a Long Way: Knowledge-Based Derivations and Correctness Proofs for a Family of Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Joseph Y. Halpern, Lenore D. Zuck · 1992 · Journal of the ACM 39(3)

[Primary source](https://www.cs.cornell.edu/info/people/halpern/papers/little_knowledge.pdf#page=13) · [DOI 10.1145/146637.146638](https://doi.org/10.1145/146637.146638) · Source checked 2026-12-15

## Result

In one protocol the receiver sends the index of the next item it needs. Another version uses parity. The indexed version allows reordering. The proof for the parity version uses preserved message order to match each finite run prefix to the corresponding indexed behavior. Progress requires fairness.

## Where to check

Journal of the ACM 39(3), pp. 449–478. In the author copy see Figures 2 and 3 and Theorems 3.2 and 3.3 on PDF pp. 12–14, then §4.3 and Lemmas 4.7–4.9 on PDF pp. 19–21.

## Application to ConsensusFast

For a compact acknowledgment, list which honest send actions it can represent. Delay the corresponding positive vote, mark or row until after the acknowledgment. Which other facts let the receiver interpret the short payload without relying on arrival order?

## Limits of the comparison

The paper studies a sequence on a channel with loss, duplication and detectable corruption. The protocol endpoints follow their programs. Neither its ordering assumption nor its conclusions about the number of message types for an unbounded stream apply directly to one-shot Byzantine consensus.

## Questions using this paper

- [Must a receiver identify the honest relay?](../leads/identify-relay.md)
- [When can a shorter vote delay agreement?](../leads/packet-order.md)

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Network assumptions](../concepts/network-assumptions.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
