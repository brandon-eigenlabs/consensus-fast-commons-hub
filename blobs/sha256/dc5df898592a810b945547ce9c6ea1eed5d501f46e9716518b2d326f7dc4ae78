---
id: "promise-equality"
title: "Round Elimination in Exact Communication Complexity"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/final-code.md }
---

# Round Elimination in Exact Communication Complexity

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jop Briët, Harry Buhrman, Debbie Leung, Teresa Piovesan, Florian Speelman · 2015 · TQC 2015, LIPIcs 44, 206–225

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.TQC.2015.206) · [DOI 10.4230/LIPIcs.TQC.2015.206](https://doi.org/10.4230/LIPIcs.TQC.2015.206) · Source checked 2026-12-15

## Result

For classical exact equality under a promise, put an edge between distinct inputs that the promise allows a verifier to compare. Distinct colors are necessary on adjacent vertices. Sending a color attains the deterministic cost in one message.

## Where to check

Classical promise equality, Section 2.1 and Lemma 2.1, p. 211.

## Application to ConsensusFast

Make two proposed votes adjacent when the same receiver evidence must distinguish them. A clique gives a lower bound on the number of final messages. Check which earlier hints make some pairs impossible.

## Limits of the comparison

The equality problem assumes a fixed promise. A protocol can change the receiver’s evidence, use an ideal functionality or delay accepting the vote. The paper also treats quantum protocols, which are outside this application.

## Questions using this paper

- [When can one byte bind a vote?](../leads/final-code.md)

## Concepts

[Confusability](../concepts/confusability.md) · [Side information](../concepts/side-information.md) · [Lower bounds](../concepts/lower-bounds.md) · [Binding a vote](../concepts/binding.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
