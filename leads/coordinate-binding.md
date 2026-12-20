---
id: "coordinate-binding"
title: "How many correct coordinates must two receivers share?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["reed-solomon", "cool", "graded-dispersal", "ociorcool", "ocioracool"]
submissions: ["5f1975e5-18bc-4c14-9e00-ecdec7da7751", "8fabf5dd-4969-4fad-8b46-0c06666e72c8", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "fe1de47f-81c0-4129-987f-11e753afae63"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: negatives/fragments.md }
---

# How many correct coordinates must two receivers share?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Counterexample and proof obligation

A pair of five-person groups may share only one honest participant. A single symbol from a code of dimension two can agree with two different values.

## What to test

Start with degree-one polynomials. Check the two candidate groups against every pair of faults. Then replace one coded report by a whole-value commitment. Repeat against a decision followed by delayed recovery, including an omitted coordinator.

## What the evidence must show

Require consistency of the value under every permitted decoding, local validation at return and a way for all honest participants to obtain the needed data.

## When to stop

Stop if two receivers can credit the same honest symbol for incompatible values, or recovering the whole value requires a faulty sender.

## Known limitations

- [One common coordinate cannot bind a line](../negatives/fragments.md)

## Related submissions

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [fe1de47f · Look up a proposal by four bytes and vote for the full value](../submissions/fe1de47f.md) · rejected

## Research to consult

- [Polynomial Codes Over Certain Finite Fields](../papers.md#reed-solomon) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reed-solomon.md) (1960)
- [Optimal Error-Free Multi-Valued Byzantine Agreement](../papers.md#cool) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cool.md) (2021)
- [Simple Is COOL: Graded Dispersal and Its Applications for Byzantine Fault Tolerance](../papers.md#graded-dispersal) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/graded-dispersal.md) (2025)
- [OciorCOOL: Faster Byzantine Agreement and Reliable Broadcast](../papers.md#ociorcool) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/ociorcool.md) (2024)
- [COOL Is Optimal in Error-Free Asynchronous Byzantine Agreement](../papers.md#ocioracool) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/ocioracool.md) (2025)

## Concepts

[Erasure coding](../concepts/erasure-coding.md) · [Information dispersal](../concepts/dispersal.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [External validity](../concepts/external-validity.md)

[Research question register](../data/leads.json)
