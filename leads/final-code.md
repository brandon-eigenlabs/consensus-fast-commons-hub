---
id: "final-code"
title: "When can one byte bind a vote?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["promise-equality", "covering-bound", "finite-lossless", "enumerative", "zero-error-side"]
submissions: ["a7704e29-d183-46ae-b539-839828315704", "fe1de47f-81c0-4129-987f-11e753afae63", "6e19a967-1e75-42f9-b3dc-4400a8814054", "ac2d77a2-0fab-4b84-bb54-f58ea5843c3e", "6cdb044e-09db-4de5-8e22-16aa087311c4"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: negatives/binding.md }
---

# When can one byte bind a vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Counting bound and interactive example

An earlier hint can make a one-byte vote exact. If a value is first learned after the hint, a receiver may see the same short code for two different choices.

## What to test

Fix the evidence known to the receiver. Connect every pair of choices it must still distinguish. Count the colors required, then repeat after adding one full prefix to the dictionary.

## What the evidence must show

Prove that every accepted code from an honest sender determines the intended value in that receiver’s evidence. When evidence is missing, preserve progress on a path that can send the value later.

## When to stop

Stop if two possible honest votes share the same accepted evidence or the necessary dictionary cannot arrive in time.

## Known limitations

- [One final byte cannot identify every fresh value](../negatives/binding.md)

## Related submissions

- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [fe1de47f · Look up a proposal by four bytes and vote for the full value](../submissions/fe1de47f.md) · rejected
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [ac2d77a2 · Who should use the empty message?](../submissions/ac2d77a2.md) · rejected
- [6cdb044e · One empty own vote with the rest of the protocol held fixed](../submissions/6cdb044e.md) · rejected

## Research to consult

- [Round Elimination in Exact Communication Complexity](../papers.md#promise-equality) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/promise-equality.md) (2015)
- [Asymptotically Optimal Covering Designs](../papers.md#covering-bound) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/covering-bound.md) (1996)
- [Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics](../papers.md#finite-lossless) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-lossless.md) (2014)
- [Enumerative Source Encoding](../papers.md#enumerative) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/enumerative.md) (1973)
- [On Zero-Error Source Coding With Decoder Side Information](../papers.md#zero-error-side) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/zero-error-side.md) (2003)

## Concepts

[Binding a vote](../concepts/binding.md) · [Covering design](../concepts/covering-design.md) · [Confusability](../concepts/confusability.md) · [Side information](../concepts/side-information.md) · [Lower bounds](../concepts/lower-bounds.md) · [Wire encoding](../concepts/wire-encoding.md)

[Research question register](../data/leads.json)
