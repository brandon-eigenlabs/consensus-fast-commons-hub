---
id: "symbolic-vote"
title: "What makes an omitted vote recoverable?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["finwhale", "kudzu", "asymmetric-bosco", "fast-tendermint", "refined-quorums"]
submissions: ["6e19a967-1e75-42f9-b3dc-4400a8814054", "66b5ac53-2313-4c18-bd79-2cce1374ad2d", "a7704e29-d183-46ae-b539-839828315704", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/neutral-report.md }
---

# What makes an omitted vote recoverable?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Tested in a verified submission

An honest primary can interpret a symbolic reference to its own advertisement. A follower that received a different value from a faulty primary cannot infer the original bytes from the symbol.

## What to test

Require an explicit positive vote with an advertisement mark from each remaining follower. Let 1 use the symbol. In a run where 1 honestly disagrees with an apparent fast result, count how many honest followers must have marked that result.

## What the evidence must show

Prove compatibility of the fast result with every certificate before recovery. Show that late neutral or positive reports enable an honest voter to form a candidate even without any disclosure by the faulty participants.

## When to stop

Stop if two honest voters can justify incompatible results, or progress needs a missing faulty report.

## Related submissions

- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol](../papers.md#finwhale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finwhale.md) (2026)
- [Kudzu: Fast and Simple High-Throughput BFT](../papers.md#kudzu) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/kudzu.md) (2025)
- [Introduction to Consensus in Weakly Byzantine Asynchronous Environments](../papers.md#asymmetric-bosco) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asymmetric-bosco.md) (2023)
- [Fast Tendermint: Speeding Up a Foundational Consensus Protocol](../papers.md#fast-tendermint) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint.md) (2026)
- [Refined Quorum Systems](../papers.md#refined-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/refined-quorums.md) (2010)

## Concepts

[Adopting a preference](../concepts/adoption.md) · [Binding a vote](../concepts/binding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Equivocation](../concepts/equivocation.md) · [Optimistic decisions](../concepts/fast-path.md) · [External validity](../concepts/external-validity.md) · [Neutral reports](../concepts/neutral-report.md)

[Research question register](../data/leads.json)
