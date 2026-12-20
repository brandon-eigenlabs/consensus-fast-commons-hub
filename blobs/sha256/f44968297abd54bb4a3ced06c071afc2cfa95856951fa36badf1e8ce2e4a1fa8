---
id: "binding"
title: "One final byte cannot identify every fresh value"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["promise-equality", "covering-bound", "finite-lossless", "enumerative", "zero-error-side"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-binding.json"]
relations:
  - { rel: derives-from, target: binding.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/wire-encoding.md }
---

# One final byte cannot identify every fresh value

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Freeze the earlier hints and all information available to the receiver. Require immediate and exact identification from one sender when any fresh 64-byte value can be chosen later.

## Witness

Excluding 31 prior values leaves more than 2⁵¹¹ possible targets. A fixed-length code needs 512 bits. Even if the receiver observes the length, the number of distinct messages from zero through 63 bytes is still too small. A one-byte index works only with earlier evidence or a restricted choice.

## Scope

This argument excludes a relevant prior oracle result. The finite ideal hash binds assigned inputs and does not promise a new digest after every possible request. A receiver that waits for additional evidence poses a different problem.

## Check the argument

- [How many bits identify the first positive vote?](../binding.md)
- [Supporting data · binding.json](../COMMONS.md#file-binding.json)

## What to try next

[When can one byte bind a vote?](../leads/final-code.md)

## Background

- [Round Elimination in Exact Communication Complexity](../papers.md#promise-equality) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/promise-equality.md) (2015)
- [Asymptotically Optimal Covering Designs](../papers.md#covering-bound) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/covering-bound.md) (1996)
- [Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics](../papers.md#finite-lossless) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-lossless.md) (2014)
- [Enumerative Source Encoding](../papers.md#enumerative) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/enumerative.md) (1973)
- [On Zero-Error Source Coding With Decoder Side Information](../papers.md#zero-error-side) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/zero-error-side.md) (2003)

## Concepts

[Binding a vote](../concepts/binding.md) · [Covering design](../concepts/covering-design.md) · [Confusability](../concepts/confusability.md) · [Side information](../concepts/side-information.md) · [Lower bounds](../concepts/lower-bounds.md) · [Wire encoding](../concepts/wire-encoding.md)
