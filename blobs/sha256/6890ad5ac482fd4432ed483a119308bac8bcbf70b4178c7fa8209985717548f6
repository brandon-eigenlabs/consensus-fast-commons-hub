---
id: "neutral-versus-absent"
title: "When can silence stand in for a neutral report?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["finwhale", "basic-hotstuff", "asymmetric-bosco"]
submissions: ["505094bd-b3fb-4253-8398-f8b06f015c7c", "5f1975e5-18bc-4c14-9e00-ecdec7da7751", "6e19a967-1e75-42f9-b3dc-4400a8814054"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: negatives/silent-report.md }
---

# When can silence stand in for a neutral report?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Test of a proposed simplification

A receiver that has heard nothing from a follower cannot tell a delay from a frozen unmarked vote. A symbolic voter can need two reports compatible with its old vote before carrying that vote into recovery.

## What to test

Let 0 send x to four honest followers and y to an honest symbolic voter. Let the other faulty participant endorse y. Delay one honest endorsement of x. Fill in the two compatible positions, first requiring actual reports and then treating silence as neutral.

## What the evidence must show

Require compatibility with every possible shortcut for x and eventual progress if the faulty reporters fall silent. A failure of a local implication still needs a reachable execution to establish a protocol flaw.

## When to stop

Stop if the rule lets a single equivocation and one delayed message make y eligible even though a shortcut for x remains possible.

## Known limitations

- [One delayed endorsement can look neutral](../negatives/silent-report.md)

## Related submissions

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected

## Research to consult

- [FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol](../papers.md#finwhale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finwhale.md) (2026)
- [HotStuff: BFT Consensus with Linearity and Responsiveness](../papers.md#basic-hotstuff) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/basic-hotstuff.md) (2019)
- [Introduction to Consensus in Weakly Byzantine Asynchronous Environments](../papers.md#asymmetric-bosco) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asymmetric-bosco.md) (2023)

## Concepts

[Neutral reports](../concepts/neutral-report.md) · [Equivocation](../concepts/equivocation.md) · [Adopting a preference](../concepts/adoption.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Silence and null messages](../concepts/silence.md)

[Research question register](../data/leads.json)
