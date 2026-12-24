---
id: "mysticeti"
title: "Mysticeti: Reaching the Latency Limits with Uncertified DAGs"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: motivates, target: leads/one-anchor.md }
---

# Mysticeti: Reaching the Latency Limits with Uncertified DAGs

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Kushal Babel, Andrey Chursin, George Danezis, Anastasios Kichidis, Lefteris Kokoris-Kogias, Arun Koshy, Alberto Sonnino, Mingwei Tian · 2025 · Network and Distributed System Security Symposium (NDSS) 2025

[Primary source](https://www.ndss-symposium.org/wp-content/uploads/2025-929-paper.pdf#page=7) · [DOI 10.14722/ndss.2025.240929](https://doi.org/10.14722/ndss.2025.240929) · Source checked 2026-12-24

## Result

A later committed block can settle an earlier undecided slot. The indirect rule checks whether a block certifying the earlier proposal lies on a path to the chosen anchor. Quorum support and a rule fixing which proposal a validator supports prevent two different proposals for the same slot from both being certified.

## Where to check

§III-D, Algorithm 1 lines 24–26 and 39–42 and Algorithm 3 lines 21–32 on p. 7. See §V-A, Lemmas 3–5 on p. 11.

## Application to ConsensusFast

For a late commitment, identify the earlier ordinary witness and prove its value. A genuine acknowledgment for 02346 can name a different roster from the one that the receiver freezes. The proof must explain what ties the two values together.

## Limits of the comparison

Mysticeti uses a directed acyclic graph, ordered proposer slots and validated links. ConsensusFast gives a receiver authenticated messages. There is no traversable graph behind a bare acknowledgment, and no rule here for skipping a silent sender.

## Questions using this paper

- [Which acknowledgment needs its exact roster?](../leads/one-anchor.md)

## Concepts

[What an earlier certificate proves](../concepts/indirect-certificate.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Binding a vote](../concepts/binding.md) · [Optimistic decisions](../concepts/fast-path.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
