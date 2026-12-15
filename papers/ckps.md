---
id: "ckps"
title: "Secure and Efficient Asynchronous Broadcast Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
---

# Secure and Efficient Asynchronous Broadcast Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Christian Cachin, Klaus Kursawe, Frank Petzold, Victor Shoup · 2001 · CRYPTO 2001, LNCS 2139

[Primary source](https://www.shoup.net/papers/ckps.pdf#page=27) · [DOI 10.1007/3-540-44647-8_31](https://doi.org/10.1007/3-540-44647-8_31) · Source checked 2026-12-15

## Result

External validity checks a value and proof against a common predicate. Integrity separately requires that a decided pair came from a proposal when everyone followed the protocol. Theorem 8 builds multivalued agreement for n > 3t using biased binary agreement and verifiable consistent broadcast.

## Where to check

CRYPTO 2001, pp. 524–541. In the linked full text see §4.1 on PDF pp. 27–28, Protocol VBA on p. 30 and Theorem 8 on p. 31.

## Application to ConsensusFast

For each candidate return, identify the earlier proposal in the abstract history and the returning party’s own validation. A proof that any receiver can check need not establish either event. Conversely, a proposal in this history can come from a Byzantine participant.

## Limits of the comparison

The paper allows negligible failure probability and its integrity clause assumes all parties follow the protocol. ConsensusFast requires both history facts for every honest return even with Byzantine behavior. Its probability allowance concerns termination.

## Questions using this paper

- [When can a party safely wait for validation of a recovered value?](../leads/wait-for-validation.md)

## Concepts

[External validity](../concepts/external-validity.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Adopting a preference](../concepts/adoption.md) · [Eventual spread of validation](../concepts/validation-spread.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
