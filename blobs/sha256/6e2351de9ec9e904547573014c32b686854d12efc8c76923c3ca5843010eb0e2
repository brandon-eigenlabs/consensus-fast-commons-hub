---
id: "zero-error-side"
title: "On Zero-Error Source Coding With Decoder Side Information"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/hint-ambiguity.md }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: motivates, target: leads/context-order.md }
---

# On Zero-Error Source Coding With Decoder Side Information

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Prashant Koulgi, Ertem Tuncel, Shankar L. Regunathan, Kenneth Rose · 2003 · IEEE Transactions on Information Theory 49(1), pages 99–111

[Primary source](https://scl.ece.ucsb.edu/sites/default/files/publications/d03_3_0.pdf) · [DOI 10.1109/TIT.2002.806154](https://doi.org/10.1109/TIT.2002.806154) · Source checked 2026-12-15

## Result

The minimum asymptotic variable-length rate for zero-error recovery is the complementary graph entropy of the associated confusability graph. Edges capture symbol pairs a decoder may need to distinguish given a shared observation.

## Where to check

Page 99 and Sections II–III on graph construction and asymptotic rate.

## Application to ConsensusFast

For one compressed vote fix the receiver’s authenticated hint stream, then list which full values remain possible. Two such values must be distinguishable if the vote can be used immediately.

## Limits of the comparison

This is a source-coding problem under a specified distribution. A protocol also has missing messages and arbitrary faulty senders. A small expected length cannot establish agreement.

## Questions using this paper

- [Can two full votes share a short representation?](../leads/hint-ambiguity.md)
- [When can one byte bind a vote?](../leads/final-code.md)
- [Can an earlier or later hint change which value a reference means?](../leads/context-order.md)

## Concepts

[Side information](../concepts/side-information.md) · [Confusability](../concepts/confusability.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
