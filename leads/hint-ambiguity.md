---
id: "hint-ambiguity"
title: "Can two full votes share a short representation?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["zero-error-side", "index-coding", "coded-index"]
submissions: ["fe1de47f-81c0-4129-987f-11e753afae63", "a7704e29-d183-46ae-b539-839828315704", "1ced3b11-7e43-4eb5-a968-93e9bfc9d9be", "d197dff8-a48d-47c2-94fe-c5e3a65b17c1"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/local-knowledge.md }
---

# Can two full votes share a short representation?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Worked example

A receiver can have a different set or order of validated values. A reference can still be unambiguous if it addresses a stable entry in the sender’s own stream.

## What to test

Choose two 64-byte values with the same leading bytes. Reverse their order at one receiver and deliver a vote before its referenced hint at another. Record which vote is recoverable and when.

## What the evidence must show

Every successful resolution by an honest sender and an honest receiver must preserve the required meaning. Provide a path to progress when an entry never arrives.

## When to stop

Stop if the same authenticated prefix and code can stand for two different votes, or the only progress path requires a faulty sender to reveal a withheld hint.

## Related submissions

- [fe1de47f · Look up a proposal by four bytes and vote for the full value](../submissions/fe1de47f.md) · rejected
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [1ced3b11 · Restore a wider timing estimate and resolve hinted values exactly](../submissions/1ced3b11.md) · rejected
- [d197dff8 · Keep exact hints while staggering the last batch](../submissions/d197dff8.md) · rejected

## Research to consult

- [On Zero-Error Source Coding With Decoder Side Information](../papers.md#zero-error-side) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/zero-error-side.md) (2003)
- [Index Coding With Side Information](../papers.md#index-coding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/index-coding.md) (2011)
- [Index Coding With Coded Side-Information](../papers.md#coded-index) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/coded-index.md) (2015)

## Concepts

[Side information](../concepts/side-information.md) · [Confusability](../concepts/confusability.md) · [External validity](../concepts/external-validity.md) · [Local knowledge](../concepts/local-knowledge.md)

[Research question register](../data/leads.json)
