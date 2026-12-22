---
id: "middle-branch"
title: "Can one recovery return be replayed on both sides?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["probabilistic-views", "adaptive-isolation"]
submissions: ["01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "4629e43b-63c0-4669-bf3b-9926b899825b", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/branch-replay.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/protocol-refinement.md }
---

# Can one recovery return be replayed on both sides?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

Suppose one outside execution can reproduce a middle return of x and the other can reproduce a middle return of y. These separate matches allow agreement on both sides. A contradiction needs the same return in both comparisons.

## What to test

Select one all-proposed point of positive weight in a fair middle trace. Follow one returning descendant back through the actual polls and local choices. Match every dependency of that branch in two outside histories with a fixed faulty pair in each. Repeat for a relay that omits the vote of someone other than its recipient.

## What the evidence must show

Provide a related abstract trace that records the real return events and satisfies validation spread. Check the oracle calls and conflicting sender identities jointly. In each outside execution reach the early observation and the replayed observation on the same path.

## When to stop

Stop if the replays require different random outcomes at the returning node, a sender must become faulty after it speaks, or a required oracle reply cannot occur on that path.

## Related submissions

- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Probabilistic Indistinguishability and the Quality of Validity in Byzantine Agreement](../papers/probabilistic-views.md) (2022)
- [Asynchronous Byzantine Agreement with Subquadratic Communication](../papers/adaptive-isolation.md) (2020)

## Concepts

[Replaying one return](../concepts/branch-replay.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Merging executions](../concepts/execution-merging.md) · [Local knowledge](../concepts/local-knowledge.md) · [Protocol refinement](../concepts/protocol-refinement.md)

[Research question register](../data/leads.json)
