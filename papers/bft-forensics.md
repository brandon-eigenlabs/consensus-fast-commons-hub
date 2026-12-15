---
id: "bft-forensics"
title: "BFT Protocol Forensics"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
---

# BFT Protocol Forensics

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Peiyao Sheng, Gerui Wang, Kartik Nayak, Sreeram Kannan, Pramod Viswanath · 2021 · ACM CCS 2021, pp. 1722–1743

[Primary source](https://arxiv.org/pdf/2010.06785v5#page=9) · [DOI 10.1145/3460120.3484566](https://doi.org/10.1145/3460120.3484566) · Source checked 2026-12-15

## Result

For n = 3t + 1 with more than t and at most 2t faulty replicas, the authors study two conflicting honest outputs. Their HotStuff-view construction can prove culpability of at least t + 1 replicas with one honest transcript. The HotStuff-hash construction gives the same guarantee with t + 1 honest transcripts by matching the hash to a separate message.

## Where to check

Version 5, Definition 3.2 and signature assumptions, PDF p. 4. Section 5, Theorems 5.1–5.2 and the witness construction for HotStuff-hash, PDF pp. 9–10.

## Application to ConsensusFast

If a compact acknowledgment omits its value, who still has both the acknowledgment and the report that explains it? Test whether different recipients can associate the same bytes with different values after a switch.

## Limits of the comparison

The theorems concern transferable evidence after agreement has failed above the assumed fault threshold. They use signed messages and identifiable signers. A normal receiver here has to maintain agreement within the threshold using its own authenticated observations.

## Questions using this paper

- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)

## Concepts

[Equivocation](../concepts/equivocation.md) · [Binding a vote](../concepts/binding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Wire encoding](../concepts/wire-encoding.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
