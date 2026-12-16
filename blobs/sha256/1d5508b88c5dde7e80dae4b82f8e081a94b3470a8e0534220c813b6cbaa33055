---
id: "knowledge-programs"
title: "Knowledge-Based Programs"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: motivates, target: leads/send-after-return.md }
---

# Knowledge-Based Programs

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ronald Fagin, Joseph Y. Halpern, Yoram Moses, Moshe Y. Vardi · 1997 · Distributed Computing 10(4)

[Primary source](https://www.cs.cornell.edu/home/halpern/papers/kbp.pdf#page=14) · [DOI 10.1007/s004460050038](https://doi.org/10.1007/s004460050038) · Source checked 2026-12-15

## Result

An interpreted system represents a knowledge-based program if evaluating its knowledge tests in that system produces a protocol that generates the same system. In Example 4.1 an agent sets a bit if it knows the bit will eventually be set. Both immediate action and perpetual inaction can satisfy that program.

## Where to check

Distributed Computing 10(4), pp. 199–225. See §3 on PDF pp. 13–14 of the author copy and Example 4.1 on PDF pp. 15–16.

## Application to ConsensusFast

Replace “acknowledge when the rest will recover” by an explicit test of received messages. Prove what follows every time the test succeeds. Give recovery a separate progress proof that does not presuppose the acknowledgment being justified.

## Limits of the comparison

The example uses one agent and a future condition. It gives no fault threshold. Proving a local test sufficient for a safe action leaves open whether some other state also permits that action.

## Questions using this paper

- [Which disclosures can a slower participant still obtain after a fast return?](../leads/send-after-return.md)

## Concepts

[Local knowledge](../concepts/local-knowledge.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Lean certificate and replay](../concepts/verification.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
