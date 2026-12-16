---
id: "abstract-bft"
title: "The Next 700 BFT Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: motivates, target: leads/late-positive.md }
  - { rel: motivates, target: leads/restore-price.md }
  - { rel: motivates, target: leads/two-interpretations.md }
---

# The Next 700 BFT Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Rachid Guerraoui, Nikola Knežević, Vivien Quéma, Marko Vukolić · 2010 · 5th European Conference on Computer Systems (EuroSys 2010)

[Primary source](https://www.vukolic.com/700-Eurosys.pdf#page=5) · [DOI 10.1145/1755913.1755950](https://doi.org/10.1145/1755913.1755950) · Source checked 2026-12-15

## Result

An abort can hand the next protocol a history that preserves committed requests and can also contain uncommitted requests. When ZLight cannot gather 3f + 1 consistent replies, the client can request signed histories and use 2f + 1 of them to construct the history for Backup.

## Where to check

EuroSys 2010, pp. 363–376. In the linked conference PDF see §2 and Figure 1 on pp. 3–4 and §§3.2–3.3 on p. 5. Footnote 5 on p. 3 identifies material deferred to a technical report.

## Application to ConsensusFast

After an early acknowledgment, specify what recovery must preserve even if the sender subsequently changes its local conclusion. Distinguish a commitment another receiver could have used from an individual vote that has never justified a return.

## Limits of the comparison

The example transfers authenticated histories between replicated services. A short acknowledgment in ConsensusFast cannot supply a transferable signed history. The authors also require a separate argument that the chosen sequence of protocols makes progress.

## Questions using this paper

- [Can a late vote enable a return after recovery has begun?](../leads/late-positive.md)
- [Does saving a byte now make an explicit vote arrive too late?](../leads/restore-price.md)
- [Can two incomplete rosters exclude every rival?](../leads/two-interpretations.md)

## Concepts

[Fallback and locks](../concepts/fallback.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Speculative replies](../concepts/speculative-replies.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Delayed correction](../concepts/delayed-correction.md) · [Tentative acknowledgment](../concepts/tentative-ack.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
