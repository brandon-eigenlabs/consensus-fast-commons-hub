---
id: "sbft"
title: "SBFT: A Scalable and Decentralized Trust Infrastructure"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/first-offset.md }
  - { rel: motivates, target: leads/last-hint.md }
---

# SBFT: A Scalable and Decentralized Trust Infrastructure

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Guy Golan Gueta, Ittai Abraham, Shelly Grossman, Dahlia Malkhi, Benny Pinkas, Michael K. Reiter, Dragos-Adrian Seredinschi, Orr Tamir, Alin Tomescu · 2019 · IEEE/IFIP DSN, pages 568–580

[Primary source](https://arxiv.org/abs/1804.01626) · [DOI 10.1109/DSN.2019.00063](https://doi.org/10.1109/DSN.2019.00063) · Source checked 2026-12-15

## Result

On the fast path a collector combines 3f + c + 1 shares for a decision block and sends a compact threshold signature to the replicas. With a constant number of collectors this part uses a linear number of messages.

## Where to check

Preprint page 4, numbered fast-path steps 1–4, Figure 1 and the paragraph on commit and execution collectors.

## Application to ConsensusFast

Count the additional return hop as well as total bytes. A collector that saves bandwidth can make a serialized quorum slower if its confirmation arrives a propagation delay later.

## Limits of the comparison

A threshold key and transferable proof do essential work here. The challenge provides authenticated channels and ideal sharing under its own setup assumptions. A local list of claimed senders supplies no such proof.

## Questions using this paper

- [Can two advertisements stay in the same order under a larger shift?](../leads/first-offset.md)
- [Can another batch speed up the last vote?](../leads/last-hint.md)

## Concepts

[Decision evidence](../concepts/quorum-certificates.md) · [Optimistic decisions](../concepts/fast-path.md) · [Message delays](../concepts/communication-depth.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
