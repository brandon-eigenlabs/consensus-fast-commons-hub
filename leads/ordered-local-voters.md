---
id: "ordered-local-voters"
title: "Which earlier voters must a second local voter retain?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["velisarios", "asphalion", "johnson-cliques"]
submissions: ["4629e43b-63c0-4669-bf3b-9926b899825b", "3cefc635-3d84-4bc0-a678-08a70e1a6983", "36d15460-c822-41a4-a07a-3b23262b03d1"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: negatives/independent-voters.md }
---

# Which earlier voters must a second local voter retain?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

One designated voter fixes the actor for both local uses of an honest report. A list introduces a new case in which two honest local actors rely on different votes.

## What to test

Assign voters 3 then 4 to an eligible report by 5 naming 23456. Require every ordinary use to retain both. Require a local use by 4 to retain 3. Remove only that last check and search for two conflicting supports, including supports that use different receiving groups.

## What the evidence must show

Fix the ordered list from the original label and reporter alone. Prove that the later local actor’s group conflicts with the earlier actor’s opposite vote. Cover equal actors, ordinary uses on either side, faulty reporters, switches and recovery separately.

## When to stop

Stop if two recipients can derive different orders from the same honest report, or the later voter can omit the earlier honest voter without an independent reason to reject its opposite vote.

## Known limitations

- [Two local voters cannot act independently](../negatives/independent-voters.md)

## Related submissions

- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected

## Research to consult

- [Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq](../papers.md#velisarios) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/velisarios.md) (2018)
- [Asphalion: Trustworthy Shielding against Byzantine Faults](../papers.md#asphalion) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asphalion.md) (2019)
- [The Clique Structure of Johnson Graphs](../papers.md#johnson-cliques) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/johnson-cliques.md) (2022)

## Concepts

[Designated local voter](../concepts/designated-voter.md) · [Required explicit vote](../concepts/required-vote.md) · [Reusing a group report](../concepts/row-reuse.md) · [Priority among omissions](../concepts/priority-order.md) · [Non-equivocation](../concepts/non-equivocation.md)

[Research question register](../data/leads.json)
