---
id: "sensor-ambiguity"
title: "Distributed Source Coding in the Presence of Byzantine Sensors"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/robust-decoding.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: motivates, target: leads/third-symbol.md }
---

# Distributed Source Coding in the Presence of Byzantine Sensors

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Oliver Kosut, Lang Tong · 2008 · IEEE Transactions on Information Theory 54(6)

[Primary source](https://arxiv.org/pdf/0710.4905#page=7) · [DOI 10.1109/TIT.2008.921867](https://doi.org/10.1109/TIT.2008.921867) · Source checked 2026-12-15

## Result

A malicious sensor can simulate a fabricated source and use the normal encoder. If the resulting distribution fits several possible honest groups, the decoder must recover sources from their union. The converse uses the joint entropy of those sources under the simulated distribution.

## Where to check

Journal, pp. 2550–2565. In the linked manuscript see §III-C, Theorem 1 on PDF p. 6, then the converse in §V-A on p. 7.

## Application to ConsensusFast

When a participant advertises the other candidate, keep the explanation in which that advertiser is faulty. Deleting the rival solely because it appears in the advertisement can leave a unique but misleading result.

## Limits of the comparison

The decoder estimates all honest sources over long blocks with small error. A recovering voter needs a safe choice on every reachable history. Sometimes it can make that choice without learning every vote.

## Questions using this paper

- [Can any two symbolic reports exclude a second answer?](../leads/third-symbol.md)

## Concepts

[Decoding with conflicting senders](../concepts/robust-decoding.md) · [Possible fault sets](../concepts/fault-sets.md) · [Side information](../concepts/side-information.md) · [Confusability](../concepts/confusability.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
