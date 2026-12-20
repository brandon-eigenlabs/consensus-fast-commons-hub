---
id: "hidden-slot"
title: "Hidden proposal slot"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["easy-proofs", "mergeable-executions", "border", "correlated-selection"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: priority.md }
  - { rel: related, target: submissions/e4fae483.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: submissions/2b99c208.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/selector-bound.md }
  - { rel: motivates, target: leads/diverse-predictions.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: related, target: negatives/overlapping-predictions.md }
  - { rel: related, target: negatives/predict-sixth.md }
---

# Hidden proposal slot

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

After identifying the other proposals in a shuffled list, one slot holds the target and the rest are private alternatives. If changing the target slot leaves a peer’s independent actions fixed, a replay argument can limit how many assignments permit a return without that peer’s response.

## Check the assumption

If the peer sees the same list in two histories, what distinguishes the actual proposal from each of the 25 private values?

[Can a hint replace a reply?](../priority.md)

## Questions to investigate

- [Can different priority orders cover more possible winners?](../leads/diverse-predictions.md)
- [What evidence replaces the sixth peer’s response?](../leads/omitted-peer-evidence.md)

## Counterexamples and limits

- [The number of correct predictions does not determine coverage](../negatives/overlapping-predictions.md)
- [One favorable prediction rarely covers all 21 runs](../negatives/predict-sixth.md)

## Submission studies

- [e4fae483 · Restrict preferred nominations while retaining every voter](../submissions/e4fae483.md) · rejected
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [2b99c208 · Relax the rank limit only in the last hint batch](../submissions/2b99c208.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted

## Papers

- [Easy impossibility proofs for distributed consensus problems](../papers.md#easy-proofs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/easy-proofs.md) (1986)
- [All Byzantine Agreement Problems Are Expensive](../papers.md#mergeable-executions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/mergeable-executions.md) (2024)
- [Implementation of Reduced Form Auctions: A Geometric Approach](../papers.md#border) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/border.md) (1991)
- [Optimality of Correlated Sampling Strategies](../papers.md#correlated-selection) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/correlated-selection.md) (2020)

## Nearby concepts

[Indistinguishable histories](../concepts/indistinguishability.md) · [Side information](../concepts/side-information.md) · [Merging executions](../concepts/execution-merging.md) · [Local knowledge](../concepts/local-knowledge.md) · [Selection probability bound](../concepts/selector-bound.md)
