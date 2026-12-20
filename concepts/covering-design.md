---
id: "covering-design"
title: "Covering design"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["covering-bound", "enumerative", "budgeted-coverage"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: binding.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: related, target: negatives/binding.md }
---

# Covering design

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A family of blocks with k elements each, chosen from a universe of v elements, covers all sets of size t if every such set lies inside at least one block. One application is to count how many early dictionaries would be needed when each can decode only a limited number of final codes.

## Check the assumption

How many distinct candidate sets can one dictionary serve if the final index has only eight bits?

[How many bits identify the first positive vote?](../binding.md)

## Questions to investigate

- [When can one byte bind a vote?](../leads/final-code.md)

## Counterexamples and limits

- [One final byte cannot identify every fresh value](../negatives/binding.md)

## Papers

- [Asymptotically Optimal Covering Designs](../papers.md#covering-bound) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/covering-bound.md) (1996)
- [Enumerative Source Encoding](../papers.md#enumerative) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/enumerative.md) (1973)
- [The Budgeted Maximum Coverage Problem](../papers/budgeted-coverage.md) (1999)

## Nearby concepts

[Wire encoding](../concepts/wire-encoding.md) · [Lower bounds](../concepts/lower-bounds.md) · [Hint streams](../concepts/hint-streaming.md) · [Side information](../concepts/side-information.md) · [Intersecting families](../concepts/intersecting-families.md) · [Coverage by a deadline](../concepts/coverage-by-deadline.md)
