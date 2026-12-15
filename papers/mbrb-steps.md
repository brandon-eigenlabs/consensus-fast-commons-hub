---
id: "mbrb-steps"
title: "Asynchronous Byzantine Reliable Broadcast With a Message Adversary"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: motivates, target: leads/useful-traffic.md }
---

# Asynchronous Byzantine Reliable Broadcast With a Message Adversary

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Timothé Albouy, Davide Frey, Michel Raynal, François Taïani · 2022 · arXiv preprint 2205.09992v1

[Primary source](https://arxiv.org/abs/2205.09992) · [DOI 10.48550/arXiv.2205.09992](https://doi.org/10.48550/arXiv.2205.09992) · Source checked 2026-12-15

## Result

Besides t faulty senders the network can omit up to d correct recipients per honest broadcast. The signed protocol requires n > 3t + 2d and delivers a correct sender’s message to at least c − d correct peers when c are correct. Without omissions the bound is two steps.

## Where to check

Abstract and Theorem 1 on page 8, particularly the two cases for the latency bound.

## Application to ConsensusFast

Separate missing messages caused by a faulty sender from loss of a correct sender’s packets. Ask which retransmission proves delivery when one receiver initially lacks a hint.

## Limits of the comparison

For seven members with two faults the strict inequality forces d = 0. The two-step statement concerns a correct broadcaster in an authenticated broadcast task. It does not settle the number of waves needed for agreement.

## Questions using this paper

- [Which contested votes are worth delaying?](../leads/useful-traffic.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Message delays](../concepts/communication-depth.md) · [Lower bounds](../concepts/lower-bounds.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
