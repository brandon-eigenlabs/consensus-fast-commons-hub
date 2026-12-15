---
id: "enumerative"
title: "Enumerative Source Encoding"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: motivates, target: leads/hint-coupling.md }
---

# Enumerative Source Encoding

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Thomas M. Cover · 1973 · IEEE Transactions on Information Theory 19(1), 73–77

[Primary source](https://isl.stanford.edu/~cover/papers/transIT/0073cove.pdf#page=2) · [DOI 10.1109/TIT.1973.1054929](https://doi.org/10.1109/TIT.1973.1054929) · Source checked 2026-12-15

## Result

Allowed words in a finite alphabet can be numbered by counting how many words precede each symbol given the preceding prefix. The same counts let the decoder recover the word from its rank.

## Where to check

Propositions 1–2 and the inverse algorithm, pp. 73–74.

## Application to ConsensusFast

For k sorted 16-bit heads, add the position to each head to get strictly increasing coordinates. Count the resulting subsets before reserving bytes for a rank. Test equal heads with different tails.

## Limits of the comparison

The enumeration assumes a known set of allowed words. A network message also needs a recoverable list length, a stable order for equal heads and a way to distinguish other packet types.

## Questions using this paper

- [When can one byte bind a vote?](../leads/final-code.md)
- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Hint streams](../concepts/hint-streaming.md) · [Covering design](../concepts/covering-design.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
