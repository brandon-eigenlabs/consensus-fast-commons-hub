---
id: "bythos"
title: "Compositional Verification of Composite Byzantine Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: motivates, target: leads/vote-before-receipt.md }
  - { rel: motivates, target: leads/send-after-return.md }
---

# Compositional Verification of Composite Byzantine Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Qiyuan Zhao, George Pîrlea, Karolina Grzeszkiewicz, Seth Gilbert, Ilya Sergey · 2024 · ACM CCS 2024

[Primary source](https://pirlea.net/papers/bythos-ccs24.pdf#page=5) · [DOI 10.1145/3658644.3690355](https://doi.org/10.1145/3658644.3690355) · Source checked 2026-12-15

## Result

Bythos separates facts about a sent packet from facts requiring its receipt. In its broadcast example, a node can have echoed for a sender and round yet have answered a different proposal if the sender equivocated. In a separate confirmation protocol, a late participant needs to keep early submissions to ensure progress.

## Where to check

§2.2.4, item (4), on PDF p. 5 and §2.3.3 on PDF p. 6. Algorithm 2 and §4.2.1 on PDF p. 11. The proceedings article spans pp. 34–48.

## Application to ConsensusFast

Try two orders at the designated voter. In one, the report arrives before the voter casts its own vote. In the other, the vote comes first. Identify the step that checks both together. At a remote observer, require evidence relating the same sender, report and value before relying on an acknowledgment.

## Limits of the comparison

The proof examples use ideal cryptographic primitives and explicit delivery assumptions. A local fact can remain true after more messages arrive, while the role it played in an earlier acknowledgment still needs to be established. Buffering alone cannot supply that link.

## Questions using this paper

- [Which packet arrived before the acknowledgment?](../leads/vote-before-receipt.md)
- [Which disclosures can a slower participant still obtain after a fast return?](../leads/send-after-return.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Causal paths](../concepts/causal-paths.md) · [Local knowledge](../concepts/local-knowledge.md) · [Order of local events](../concepts/event-order.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
