---
id: "reliable-cone"
title: "Causality and Epistemic Reasoning in Byzantine Multi-Agent Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: motivates, target: leads/backup-missing.md }
  - { rel: motivates, target: leads/four-replies.md }
---

# Causality and Epistemic Reasoning in Byzantine Multi-Agent Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Roman Kuznets, Laurent Prosperi, Ulrich Schmid, Krisztina Fruzsa · 2019 · TARK, EPTCS 297, pages 293–312

[Primary source](https://arxiv.org/abs/1907.09112) · [DOI 10.4204/EPTCS.297.19](https://doi.org/10.4204/EPTCS.297.19) · Source checked 2026-12-15

## Result

The reliable causal cone restricts which prior events can inform an agent when faults can corrupt a chain. In the paper’s setting an event in that cone is necessary for a particular conditional form of knowledge called hope. A single run containing such a chain can still be ambiguous.

## Where to check

Section 4 on causal structure and Section 5, Theorem 13 with the example immediately after it.

## Application to ConsensusFast

Try changing the fault assignment while preserving the observer’s messages. A chain of reliable relays in one run may disappear in an alternative history with the same local view.

## Limits of the comparison

Use the reasoning method with care. The paper models a broad class of agent and environment actions. Its epistemic operators and admissibility conditions require a separate correspondence to Lean traces.

## Questions using this paper

- [Can a reply exclude a rival without hearing the last voter?](../leads/backup-missing.md)
- [Can one remote observer return with only four confirmations?](../leads/four-replies.md)

## Concepts

[Local knowledge](../concepts/local-knowledge.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Causal paths](../concepts/causal-paths.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
