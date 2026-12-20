---
id: "adoption"
title: "Adopting a preference"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["kudzu", "asymmetric-bosco", "fast-tendermint", "uniform-adopt-commit", "signature-free-simplex", "bolt-dumbo", "ckps", "dumbo-mvba"]
submissions: []
report-sections: ["related experiments-recovery.md#part-recovery"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
  - { rel: related, target: negatives/missing-validation.md }
  - { rel: related, target: negatives/erased-support.md }
  - { rel: related, target: negatives/silent-report.md }
---

# Adopting a preference

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A participant can carry a value into a later agreement phase even when it lacks evidence to decide immediately. Recovery needs enough evidence to protect every possible earlier decision and enough flexibility to finish when no such decision exists.

## Check the assumption

Which value can a voter safely carry into a public lock before it can decide?

[What recovery must remember](../experiments-recovery.md#part-recovery)

## Questions to investigate

- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)
- [When can silence stand in for a neutral report?](../leads/neutral-versus-absent.md)
- [What must a switching voter remember about its first vote?](../leads/retain-first.md)
- [When can a party safely wait for validation of a recovered value?](../leads/wait-for-validation.md)

## Counterexamples and limits

- [A unique possibility need not have an honest validator](../negatives/missing-validation.md)
- [A single erased vote can hide an entire earlier stage](../negatives/erased-support.md)
- [One delayed endorsement can look neutral](../negatives/silent-report.md)

## Submission studies

- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected

## Papers

- [Kudzu: Fast and Simple High-Throughput BFT](../papers.md#kudzu) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/kudzu.md) (2025)
- [Introduction to Consensus in Weakly Byzantine Asynchronous Environments](../papers.md#asymmetric-bosco) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asymmetric-bosco.md) (2023)
- [Fast Tendermint: Speeding Up a Foundational Consensus Protocol](../papers.md#fast-tendermint) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint.md) (2026)
- [Optimal Signature-Free Consensus Made Simple](../papers.md#uniform-adopt-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/uniform-adopt-commit.md) (2026)
- [Simple and Fast Signature-Free Blockchain Consensus](../papers.md#signature-free-simplex) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/signature-free-simplex.md) (2026)

[All related entries in the concept index](../concepts.md#adoption)

## Nearby concepts

[Fallback and locks](../concepts/fallback.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [External validity](../concepts/external-validity.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Neutral reports](../concepts/neutral-report.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Deferred votes](../concepts/deferred-vote.md)
