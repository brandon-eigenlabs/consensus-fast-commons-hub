---
id: "mergeable-executions"
title: "All Byzantine Agreement Problems Are Expensive"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: motivates, target: leads/observer-replay.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: motivates, target: leads/silent-witness.md }
---

# All Byzantine Agreement Problems Are Expensive

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Pierre Civit, Seth Gilbert, Rachid Guerraoui, Jovan Komatovic, Anton Paramonov, Manuel Vidigueira · 2024 · 43rd ACM Symposium on Principles of Distributed Computing (PODC 2024)

[Primary source](https://arxiv.org/pdf/2311.08060v2#page=7) · [DOI 10.1145/3662158.3662780](https://doi.org/10.1145/3662158.3662780) · Source checked 2026-12-15

## Result

The paper proves a worst-case Ω(t²) message lower bound for deterministic agreement with t possible Byzantine faults when no output is always admissible. The weak-consensus proof combines two carefully related executions. The merge preserves the observations of two designated groups while satisfying the rules for sending and receiving messages.

## Where to check

PODC 2024, pp. 157–169. In the linked extended version, Theorem 1 is on PDF p. 2. See Definition 2 and Lemma 3 on pp. 7–8, §4.2 on p. 10, and Algorithm 5 and Lemma 16 on p. 28.

## Application to ConsensusFast

Write down exactly which observations each group must retain when one execution becomes two. Check that every delivery in the replay has a matching send. List the messages suppressed by faults separately from messages delayed until after 6 returns.

## Limits of the comparison

The merge in the weak-consensus argument uses synchronous rounds and omission faults. Which groups may be isolated, and when, is part of its definition. The message bound gives no nanosecond lower bound for a randomized asynchronous run.

## Questions using this paper

- [Which event could let 6 distinguish the two histories?](../leads/observer-replay.md)
- [What evidence replaces the sixth peer’s response?](../leads/omitted-peer-evidence.md)
- [Can a single target finish after two exchanges if two other parties withhold?](../leads/silent-witness.md)

## Concepts

[Indistinguishable histories](../concepts/indistinguishability.md) · [Lower bounds](../concepts/lower-bounds.md) · [Possible fault sets](../concepts/fault-sets.md) · [Causal paths](../concepts/causal-paths.md) · [Message adversaries](../concepts/message-adversary.md) · [Merging executions](../concepts/execution-merging.md) · [Hidden proposal slot](../concepts/hidden-slot.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
