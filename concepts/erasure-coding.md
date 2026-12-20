---
id: "erasure-coding"
title: "Erasure coding"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["cachin-tessaro-avid", "graded-dispersal", "abel", "reed-solomon", "cool", "balanced-brb", "ociorcool", "ocioracool", "coded-brb-benchmark", "coded-index", "deterministic-sketch", "elastic-quorums", "matching-set", "code-core", "every-bit", "crusader-extension"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: fragments.md }
  - { rel: related, target: submissions/6b369eea.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/document-exchange.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: motivates, target: leads/coded-cost.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
  - { rel: related, target: negatives/two-unbound-symbols.md }
  - { rel: related, target: negatives/fragments.md }
---

# Erasure coding

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Represent a message by indexed pieces so a sufficient subset of correct pieces recovers the original. Two receivers can each decode successfully and still disagree if they relied on different, inconsistent pieces. Count the correct coordinates the receivers must share.

## Check the assumption

If two reconstructions share one genuine coordinate, can the decoded values still differ?

[What one shared voter can prove about a coded value](../fragments.md)

## Questions to investigate

- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)
- [When does a coded broadcast reduce the last receiver’s delay?](../leads/coded-cost.md)
- [When do two matching fragments rule out a common dissenting vote?](../leads/fragment-agreement.md)

## Counterexamples and limits

- [Two hidden endorsements can fit different decisions](../negatives/two-unbound-symbols.md)
- [One common coordinate cannot bind a line](../negatives/fragments.md)

## Submission studies

- [6b369eea · Join two coded halves before choosing the value](../submissions/6b369eea.md) · failed

## Papers

- [Asynchronous Verifiable Information Dispersal](../papers.md#cachin-tessaro-avid) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cachin-tessaro-avid.md) (2005)
- [Simple Is COOL: Graded Dispersal and Its Applications for Byzantine Fault Tolerance](../papers.md#graded-dispersal) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/graded-dispersal.md) (2025)
- [ABEL: Perfect Asynchronous Byzantine Extension from List-Decoding](../papers.md#abel) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abel.md) (2025)
- [Polynomial Codes Over Certain Finite Fields](../papers.md#reed-solomon) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reed-solomon.md) (1960)
- [Optimal Error-Free Multi-Valued Byzantine Agreement](../papers.md#cool) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cool.md) (2021)

[All related entries in the concept index](../concepts.md#erasure-coding)

## Nearby concepts

[Information dispersal](../concepts/dispersal.md) · [Wire encoding](../concepts/wire-encoding.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Document exchange](../concepts/document-exchange.md) · [Joint binding of vote fragments](../concepts/joint-binding.md)
