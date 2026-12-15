---
id: "velisarios"
title: "Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/ordered-local-voters.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
---

# Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Vincent Rahli, Ivana Vukotic, Marcus Völp, Paulo Esteves-Verissimo · 2018 · ESOP 2018, LNCS 10801

[Primary source](https://pure-oai.bham.ac.uk/ws/files/71149303/Pages_from_2018_Book_ProgrammingLanguagesAndSystems_Chapter.pdf#page=21) · [DOI 10.1007/978-3-319-89884-1_22](https://doi.org/10.1007/978-3-319-89884-1_22) · Source checked 2026-12-15

## Result

Velisarios tracks data that a node stores. The propagation lemma assumes a correct history at the owner and traces a stored item back to an event at that owner. The intersection lemma uses two certificates with distinct sources within each and 2k > n + f to find a shared source behind both.

## Where to check

§3.6 on p. 631 (PDF p. 14). §4.3 on pp. 635–639 (PDF pp. 18–22), especially the propagation and intersection lemmas on p. 638.

## Application to ConsensusFast

Trace the vote used at 3 back to 3’s own transition. Trace a report by 5 separately. If an observer receives a larger message containing the report, which component authenticates the vote? A report can have a genuine source while leaving its recipient’s local checks unspecified.

## Limits of the comparison

The certificate argument requires evidence from distinct sources for the certified information. A group of five with two neutral reports gives five positions and possibly only three positive votes. Applying the intersection lemma as if all five endorsed the value would lose this distinction.

## Questions using this paper

- [Which participant can rely on its own vote?](../leads/local-signer.md)
- [Which earlier voters must a second local voter retain?](../leads/ordered-local-voters.md)
- [What evidence replaces the sixth peer’s response?](../leads/omitted-peer-evidence.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Designated local voter](../concepts/designated-voter.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
