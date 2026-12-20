---
id: "erased-support"
title: "A single erased vote can hide an entire earlier stage"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["it-hotstuff", "bolt-dumbo", "fast-tendermint-repairs"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-witnesses", "derives-from COMMONS.md#file-witnesses.json"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/adoption.md }
---

# A single erased vote can hide an entire earlier stage

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Five disclosures need not reveal an earlier five-person set of supporters if an honest participant may erase its record.

## Witness

With 0 and 1 faulty, let 0, 1 and 2 claim second-stage support for x after 0 through 4 supported x. Another receiver sees 0, 1, 4, 5 and 6. Only 4 is forced to report the earlier support truthfully. If 4 drops the record, the second view can have no evidence of x.

## Scope

A terminal record that retains support and prevents a later contradiction eliminates this example for a fixed x. A two-value recovery procedure requires further arguments.

## Check the argument

- [Can five votes at one receiver be impossible at another?](../experiments-recovery.md#part-witnesses)
- [Supporting data · witnesses.json](../COMMONS.md#file-witnesses.json)

## What to try next

[What must a switching voter remember about its first vote?](../leads/retain-first.md)

## Background

- [Information Theoretic HotStuff](../papers.md#it-hotstuff) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/it-hotstuff.md) (2021)
- [Bolt-Dumbo Transformer: Asynchronous Consensus As Fast As the Pipelined BFT](../papers.md#bolt-dumbo) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bolt-dumbo.md) (2022)
- [Revisiting Fast Tendermint: An Agreement Violation and Two Repairs](../papers.md#fast-tendermint-repairs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint-repairs.md) (2026)

## Concepts

[Retaining evidence across stages](../concepts/retained-evidence.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Binding a vote](../concepts/binding.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Adopting a preference](../concepts/adoption.md)
