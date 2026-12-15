---
id: "chitu"
title: "Chitu: Avoiding Unnecessary Fallback in Byzantine Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: motivates, target: leads/callback-order.md }
---

# Chitu: Avoiding Unnecessary Fallback in Byzantine Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Rongji Huang, Xiangzhe Wang, Xiaofeng Yan, Lei Fan, Guangtao Xue, Shengyun Liu · 2025 · USENIX ATC 2025

[Primary source](https://www.usenix.org/conference/atc25/presentation/huang-rongji) · Source checked 2026-12-15

## Result

A node can briefly wait for more vertices than the minimum needed to advance its DAG. Chitu ties this wait to pre-acceptance and the broadcast protocol’s eventual delivery conditions. Extra edges can make a later leader vertex easier to commit.

## Where to check

Sections 4.3–4.5, especially the pre-acceptance condition and adaptive wait in Section 4.4. Proceedings pages 923–942.

## Application to ConsensusFast

Compare waiting for a locally visible input with waiting for an event whose delivery has a separate proof. Identify when the latter can replace a fixed amount of pacing work without forcing recovery to wait on a silent sender.

## Limits of the comparison

This mechanism relies on its broadcast protocol and equivocation handling. A pending ConsensusFast hint by itself does not guarantee any further message. The experimental metric is for an ongoing system.

## Questions using this paper

- [Which events can a local checkpoint order?](../leads/callback-order.md)

## Concepts

[Progress estimation](../concepts/progress-estimation.md) · [Optimistic decisions](../concepts/fast-path.md) · [Fallback and locks](../concepts/fallback.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Order of local events](../concepts/event-order.md) · [Speculative replies](../concepts/speculative-replies.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
