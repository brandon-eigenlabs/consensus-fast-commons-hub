---
id: "retain-first"
title: "What must a switching voter remember about its first vote?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["it-hotstuff", "bolt-dumbo", "fast-tendermint-repairs"]
submissions: ["505094bd-b3fb-4253-8398-f8b06f015c7c", "66b5ac53-2313-4c18-bd79-2cce1374ad2d", "b5dd9db7-f8e9-4a04-81da-9422fb9a6997"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: negatives/erased-support.md }
---

# What must a switching voter remember about its first vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional argument for one fixed value

With three second-stage reports for x, an honest report can force five earlier supporters. Another five-record view may contain only one honest member of those earlier supporters.

## What to test

Give both observers three shared identities, two of whom can equivocate. Switch the third voter to y before it discloses its history. Test whether its new record preserves the single fact needed about x. Repeat with both x and y in the state.

## What the evidence must show

Any negative record sent early must also stop its sender from adding the denied support later. Prove the progress bound separately for each candidate before reasoning about agreement.

## When to stop

Stop if a high view for x coexists with another view from which all honest first-stage support for x has disappeared.

## Known limitations

- [A single erased vote can hide an entire earlier stage](../negatives/erased-support.md)

## Related submissions

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted

## Research to consult

- [Information Theoretic HotStuff](../papers.md#it-hotstuff) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/it-hotstuff.md) (2021)
- [Bolt-Dumbo Transformer: Asynchronous Consensus As Fast As the Pipelined BFT](../papers.md#bolt-dumbo) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bolt-dumbo.md) (2022)
- [Revisiting Fast Tendermint: An Agreement Violation and Two Repairs](../papers.md#fast-tendermint-repairs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint-repairs.md) (2026)

## Concepts

[Retaining evidence across stages](../concepts/retained-evidence.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Binding a vote](../concepts/binding.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Adopting a preference](../concepts/adoption.md)

[Research question register](../data/leads.json)
