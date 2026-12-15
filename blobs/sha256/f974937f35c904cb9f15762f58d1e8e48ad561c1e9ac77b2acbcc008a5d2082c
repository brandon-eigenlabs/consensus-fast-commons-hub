---
id: "balanced-brb"
title: "Balanced Byzantine Reliable Broadcast with Near-Optimal Communication and Improved Computation"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/coded-cost.md }
---

# Balanced Byzantine Reliable Broadcast with Near-Optimal Communication and Improved Computation

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nicolas Alhaddad, Sourav Das, Sisi Duan, Ling Ren, Mayank Varia, Zhuolun Xiang, Haibin Zhang · 2022 · PODC 2022, pages 399–417

[Primary source](https://bchainzhang.github.io/files/podcbrb.pdf) · [DOI 10.1145/3519270.3538475](https://doi.org/10.1145/3519270.3538475) · Source checked 2026-12-15

## Result

The hash-based broadcast reconstructs a checksum over fragment hashes, verifies its digest, filters the received fragments and re-encodes the reconstructed message to check the whole checksum. The proof also establishes that other honest receivers can recover enough valid fragments.

## Where to check

Author PDF, Theorem 3 on page 7. Algorithm 3, lines 13–30, and Lemmas 1–3 on pages 8–9.

## Application to ConsensusFast

For an acknowledgment that refers to a coded value, test two separate obligations. The fragment has to match an agreed commitment, and honest peers need enough matching fragments to reconstruct after the sender goes silent.

## Limits of the comparison

This is a designated-sender broadcast with additional exchanges. It permits a failure output on a failed consistency check. A consensus implementation would need its own recovery path and a proof for the finite ideal hash table.

## Questions using this paper

- [When does a coded broadcast reduce the last receiver’s delay?](../leads/coded-cost.md)

## Concepts

[Information dispersal](../concepts/dispersal.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Wire encoding](../concepts/wire-encoding.md) · [Erasure coding](../concepts/erasure-coding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
