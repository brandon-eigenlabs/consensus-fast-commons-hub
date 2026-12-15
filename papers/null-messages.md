---
id: "null-messages"
title: "Null Messages, Information and Coordination"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/missing-chain.md }
---

# Null Messages, Information and Coordination

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Raïssa Nataf, Guy Goren, Yoram Moses · 2023 · DISC 2023, LIPIcs 281, article 30

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol281-disc2023/LIPIcs.DISC.2023.30/LIPIcs.DISC.2023.30.pdf#page=10) · [DOI 10.4230/LIPIcs.DISC.2023.30](https://doi.org/10.4230/LIPIcs.DISC.2023.30) · Source checked 2026-12-15

## Result

For a receiver to know a source bit, each set of additional suspects consistent with the crash budget must leave a path that uses no null message sent by those suspects. Different suspect sets may leave different paths. For the designated run the authors also give an existence construction from resilient paths.

## Where to check

Definition 10 and Theorem 11 on pp. 30:10–30:11. Theorem 16 on p. 30:12 gives the converse for a designated failure-free run.

## Application to ConsensusFast

Draw the actual information paths from a proposal to a deciding participant. Label each step with the message or deadline that justifies it. If the justification is silence, ask which senders could suppress the entire set of paths.

## Limits of the comparison

The graph includes synchronous opportunities to send. Authenticated channels in the challenge allow arbitrary finite delays, and Byzantine participants can equivocate.

## Questions using this paper

- [Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)
- [Can the missing reply hide a chain of earlier endorsements?](../leads/missing-chain.md)

## Concepts

[Silence and null messages](../concepts/silence.md) · [Causal paths](../concepts/causal-paths.md) · [Local knowledge](../concepts/local-knowledge.md) · [Possible fault sets](../concepts/fault-sets.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
