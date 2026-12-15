---
id: "finite-lossless"
title: "Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: motivates, target: leads/hint-coupling.md }
---

# Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ioannis Kontoyiannis, Sergio Verdú · 2014 · IEEE Transactions on Information Theory 60(2), 777–795

[Primary source](https://www.dpmms.cam.ac.uk/~ik355/PAPERS/SVYK-J.pdf#page=2) · [DOI 10.1109/TIT.2013.2291007](https://doi.org/10.1109/TIT.2013.2291007) · Source checked 2026-12-15

## Result

For a finite block with visible codeword boundaries, an optimal injective binary code assigns the shortest available strings to the most likely inputs. These include one empty string and all strings below a given length.

## Where to check

Property 1 and equation (14), p. 778 of the journal version.

## Application to ConsensusFast

Count available byte strings in each decoding context. If every one of 160 slots can pair with every 16-byte suffix, even all lengths from zero through 16 cannot encode the pairs. One more byte suffices in a dedicated format.

## Limits of the comparison

The result concerns source-code length. Sender identity and prior messages can change the decoding context, and a shorter packet need not reduce the latest commit time.

## Questions using this paper

- [When can one byte bind a vote?](../leads/final-code.md)
- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Side information](../concepts/side-information.md) · [Lower bounds](../concepts/lower-bounds.md) · [Binding a vote](../concepts/binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
