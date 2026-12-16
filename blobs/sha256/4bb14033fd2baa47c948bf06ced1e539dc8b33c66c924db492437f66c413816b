---
id: "statistical-equality"
title: "Optimally Efficient Multi-Valued Byzantine Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: motivates, target: leads/fragment-origin.md }
---

# Optimally Efficient Multi-Valued Byzantine Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Matthias Fitzi, Martin Hirt · 2006 · PODC 2006

[Primary source](https://crypto.ethz.ch/publications/files/FitHir06.pdf#page=4) · [DOI 10.1145/1146381.1146407](https://doi.org/10.1145/1146381.1146407) · Source checked 2026-12-15

## Result

Each participant broadcasts a random key and the hash of its input under that key. Everyone checks the announced pairs against their own input and broadcasts a vector of answers. The checking stage looks for at least n − t identical vectors. For two different honest inputs, the consistency argument bounds the chance of a hash collision.

## Where to check

PODC 2006, pp. 163–168. In the author copy see §§1.2 and 1.4 on PDF p. 2, Protocol Checking and §§3.1–3.2 on PDF p. 4, then Protocol Claiming on PDF p. 5.

## Application to ConsensusFast

Distinguish using a short header to find a candidate from using it to conclude equality. For a pair of different values that share the header, identify the exact later check or independent evidence that prevents different honest outputs.

## Limits of the comparison

The reduction assumes synchrony and broadcast for short messages. Its statistical comparison allows an error probability. In §1.4 the authors also explain the problem with letting the sender alone choose a universal hash for a proposed broadcast.

## Questions using this paper

- [How many matching labels force an honest sender to have voted for x?](../leads/fragment-origin.md)

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Binding a vote](../concepts/binding.md) · [Sampling risk](../concepts/sampling-risk.md) · [Network assumptions](../concepts/network-assumptions.md) · [Evidence of origin](../concepts/origin-evidence.md) · [A label with one possible source value](../concepts/singleton-preimage.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
