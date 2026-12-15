---
id: "basic-hotstuff"
title: "HotStuff: BFT Consensus with Linearity and Responsiveness"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
---

# HotStuff: BFT Consensus with Linearity and Responsiveness

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Maofan Yin, Dahlia Malkhi, Michael K. Reiter, Guy Golan Gueta, Ittai Abraham · 2019 · ACM PODC 2019, pp. 347–356

[Primary source](https://malkhi.com/files/HotStuff-PODC2019.pdf#page=5) · [DOI 10.1145/3293611.3331591](https://doi.org/10.1145/3293611.3331591) · Source checked 2026-12-15

## Result

In Basic HotStuff a proposal can pass the voting check by extending the current lock or presenting a certificate from a higher view than the lock. The safety proof chooses the first later conflicting prepare certificate and finds a correct voter who could not have passed either check.

## Where to check

Basic HotStuff, Algorithm 1, lines 25–27, and Algorithm 2, PDF p. 5. Lemma 1 and Theorem 2, especially the earliest conflicting prepare certificate, PDF pp. 5–6.

## Application to ConsensusFast

For the first acknowledgment that differs from its sender’s old vote, what exact evidence would make that change compatible with every earlier commitment? Separate the unchanged vote from the new statement the recipient is allowed to infer.

## Limits of the comparison

The argument orders signed certificates by view in a partially synchronous replication protocol with n = 3f + 1. An advertisement mark has no such ordering. A single-round switch needs its own overlap proof.

## Questions using this paper

- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)
- [When can silence stand in for a neutral report?](../leads/neutral-versus-absent.md)

## Concepts

[Switching a backup vote](../concepts/backup-switch.md) · [Binding a vote](../concepts/binding.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
