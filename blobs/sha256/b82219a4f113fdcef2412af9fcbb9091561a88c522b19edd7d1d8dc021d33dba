---
id: "silent-witness"
title: "Can a single target finish after two exchanges if two other parties withhold?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["fast-smr", "fast-byzantine-consensus", "mergeable-executions", "easy-proofs"]
submissions: ["b94e35c4-e8f5-4d90-a2c5-adb8c146c557", "82c90169-1fc0-46fc-9785-6b2e23631461", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/causal-paths.md }
---

# Can a single target finish after two exchanges if two other parties withhold?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional replay

An observer may receive four replies from peers who all saw seven openings. A silent peer can still be the honest participant whose eventual decision has to survive two other executions.

## What to test

Choose 6 as the target. Hide senders 0 and 1 from it. Change 0’s proposal and let 1 be the eventual witness. In the middle execution 0 and 6 are faulty. Show one pair of responders each opening and see whether 1 can still make progress. Try to replay its finite return with faults at the other pair, then exchange the pairs.

## What the evidence must show

Keep each honest opening compatible across the histories in which it occurs. Separate remote transfer depth from elapsed time and prove the middle execution has a fair extension with compatible validation, oracle results and supported choices.

## When to stop

Stop if the sender whose proposal changes is the only eligible witness, a signature or secret cannot be reproduced, or a reply needs a third remote transfer before the target can return.

## Related submissions

- [b94e35c4 · Use early-vote evidence and avoid a separate wait](../submissions/b94e35c4.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Optimality and Trade-Offs in Fast BFT SMR](../papers.md#fast-smr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-smr.md) (2026)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [All Byzantine Agreement Problems Are Expensive](../papers.md#mergeable-executions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/mergeable-executions.md) (2024)
- [Easy impossibility proofs for distributed consensus problems](../papers.md#easy-proofs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/easy-proofs.md) (1986)

## Concepts

[Merging executions](../concepts/execution-merging.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Message delays](../concepts/communication-depth.md) · [Silence and null messages](../concepts/silence.md) · [Causal paths](../concepts/causal-paths.md)

[Research question register](../data/leads.json)
