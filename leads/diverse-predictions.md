---
id: "diverse-predictions"
title: "Can different priority orders cover more possible winners?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["correlated-selection", "border", "bottom-k", "rank-majorization"]
submissions: ["e4fae483-5649-4028-913b-7bca201eb7c5", "2b99c208-78c8-4e05-9499-573f692ceee0", "621a7454-7876-466d-a251-bad1b9112f95"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/selector-bound.md }
  - { rel: related, target: concepts/rank-conditioning.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: negatives/overlapping-predictions.md }
---

# Can different priority orders cover more possible winners?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

If six peers all favor the lowest visible priority, their successful predictions may concentrate on the same few winning values. A shortcut needs at least one useful peer.

## What to test

After removing the five known remote proposals, keep the planted target and resample each peer’s private values. Compare a shared ordering with one in which half the peers use the reverse order below the same cutoff. Measure the chance of any hit and the number of simultaneous hits for each competing minimum.

## What the evidence must show

Separate an optimistic selector that knows the other proposals from a rule a peer can implement. Exhibit the information available before the first remote opening and show that any actual omitted response is safe under recovery.

## When to stop

Stop if the candidate rule needs the true label of the hidden target or depends on another peer’s private stream before it can choose.

## Known limitations

- [The number of correct predictions does not determine coverage](../negatives/overlapping-predictions.md)

## Related submissions

- [e4fae483 · Restrict preferred nominations while retaining every voter](../submissions/e4fae483.md) · rejected
- [2b99c208 · Relax the rank limit only in the last hint batch](../submissions/2b99c208.md) · rejected
- [621a7454 · Redistribute early hints away from the last vote](../submissions/621a7454.md) · rejected

## Research to consult

- [Optimality of Correlated Sampling Strategies](../papers.md#correlated-selection) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/correlated-selection.md) (2020)
- [Implementation of Reduced Form Auctions: A Geometric Approach](../papers.md#border) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/border.md) (1991)
- [Tighter Estimation using Bottom-k Sketches](../papers.md#bottom-k) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bottom-k.md) (2008)
- [Extreme Points and Majorization: Economic Applications](../papers.md#rank-majorization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/rank-majorization.md) (2021)

## Concepts

[Hidden proposal slot](../concepts/hidden-slot.md) · [Selection probability bound](../concepts/selector-bound.md) · [Conditioning on the competing rank](../concepts/rank-conditioning.md) · [Side information](../concepts/side-information.md)

[Research question register](../data/leads.json)
