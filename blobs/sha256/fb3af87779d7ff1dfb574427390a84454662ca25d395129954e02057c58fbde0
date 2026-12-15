---
id: "message-adversary"
title: "Near-Optimal Communication Byzantine Reliable Broadcast Under a Message Adversary"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: motivates, target: leads/last-hint.md }
---

# Near-Optimal Communication Byzantine Reliable Broadcast Under a Message Adversary

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Timothé Albouy, Davide Frey, Ran Gelles, Carmit Hazay, Michel Raynal, Elad Michael Schiller, François Taïani, Vassilis Zikas · 2025 · LIPIcs 324, OPODIS 2024, article 14

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2024.14) · [DOI 10.4230/LIPIcs.OPODIS.2024.14](https://doi.org/10.4230/LIPIcs.OPODIS.2024.14) · Source checked 2026-12-15

## Result

The model permits drops of some correct transmissions. For n > 3t + 2d and sufficiently long messages, the proposed scheme approaches delivery to n − t − d correct processes with O(|m| + nκ) bits sent per correct process.

## Where to check

Theorem 1.1 and its discussion on page 14:3. In particular, the delivery expression contains an extra εd loss.

## Application to ConsensusFast

Evaluate the resilience inequality before transplanting the scheme. At n = 7 and t = 2 it allows no positive integer d. Separately count traffic to a participant that will never help the quorum.

## Limits of the comparison

This delivery guarantee differs from consensus termination. The challenge’s selective withholding by a faulty sender does not create a global drop budget over correct senders.

## Questions using this paper

- [Can another batch speed up the last vote?](../leads/last-hint.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Information dispersal](../concepts/dispersal.md) · [Message delays](../concepts/communication-depth.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
