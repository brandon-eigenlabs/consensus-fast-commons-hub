---
id: "das-setup-free"
title: "Asynchronous Consensus without Trusted Setup or Public-Key Cryptography"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/secret-sharing.md }
  - { rel: related, target: concepts/cover-gather.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/leader-election.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: motivates, target: leads/delay-reveal.md }
  - { rel: motivates, target: leads/priority-coverage.md }
---

# Asynchronous Consensus without Trusted Setup or Public-Key Cryptography

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Sourav Das, Sisi Duan, Shengqi Liu, Atsuki Momose, Ling Ren, Victor Shoup · 2024 · ACM CCS 2024

[Primary source](https://eprint.iacr.org/2024/677) · [DOI 10.1145/3658644.3670327](https://doi.org/10.1145/3658644.3670327) · Source checked 2026-12-15

## Result

An index agreement protocol combines a common core of eligible proposals with ranks that stay unpredictable until the protocol has advanced far enough. The paper constructs asynchronous secret key sharing and cover gather, then builds an asynchronous common subset protocol.

## Where to check

Sections 5.1–5.3, Algorithms 5–6 and Lemmas 5.4 and 5.6. Section 7 discusses implementation overlap.

## Application to ConsensusFast

Trace which proposals must already be eligible when a rank becomes visible. That dependency identifies broadcasts that might run concurrently while preserving the fallback’s chance of selecting a common value.

## Limits of the comparison

ConsensusFast measures one decision. The paper’s common subset output, random-oracle construction and expected-round analysis have different obligations from the Lean certificate over ideal ASKS and CRH.

## Questions using this paper

- [What work can precede reconstruction?](../leads/delay-reveal.md)
- [When does a third sender help?](../leads/priority-coverage.md)

## Concepts

[Asynchronous secret sharing](../concepts/secret-sharing.md) · [Cover gather](../concepts/cover-gather.md) · [Proposal ranking](../concepts/rank-ordering.md) · [Leader election](../concepts/leader-election.md) · [Fallback and locks](../concepts/fallback.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
