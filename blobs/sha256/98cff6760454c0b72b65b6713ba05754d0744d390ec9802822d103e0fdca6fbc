---
id: "local-signer"
title: "Which participant can rely on its own vote?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["cheap-paxos", "small-bqs", "velisarios", "fire", "asphalion"]
submissions: ["4629e43b-63c0-4669-bf3b-9926b899825b", "3cefc635-3d84-4bc0-a678-08a70e1a6983", "36d15460-c822-41a4-a07a-3b23262b03d1"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: negatives/omit-voter.md }
  - { rel: related, target: negatives/trust-voter.md }
---

# Which participant can rely on its own vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Tested in a submission

A genuine signer knows its own vote and cannot also send a neutral report. Another observer cannot assume that a signer who forwarded a statement is honest.

## What to test

Compare receivers 3 and 6 using the report by 5 naming 23456. Try group 02456. Give both receivers the votes of 02346. Next remove the vote of 3. Only 3 with its own matching vote can use this report in that group.

## What the evidence must show

Derive the identity and honesty of the local signer from the reachable state. Check both uses of an immutable report. A relayed assertion about another sender’s local state cannot discharge the same obligation.

## When to stop

Stop if an ordinary competing use of the same honest report can omit the designated voter, or the proof silently assumes honesty of a remote sender.

## Known limitations

- [Ordinary use must retain the designated voter](../negatives/omit-voter.md)
- [Another receiver cannot assume the voter is honest](../negatives/trust-voter.md)

## Related submissions

- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected

## Research to consult

- [Cheap Paxos](../papers.md#cheap-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cheap-paxos.md) (2004)
- [Small Byzantine Quorum Systems](../papers.md#small-bqs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/small-bqs.md) (2002)
- [Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq](../papers.md#velisarios) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/velisarios.md) (2018)
- [Fire!](../papers.md#fire) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fire.md) (2021)
- [Asphalion: Trustworthy Shielding against Byzantine Faults](../papers.md#asphalion) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asphalion.md) (2019)

## Concepts

[Required explicit vote](../concepts/required-vote.md) · [Local knowledge](../concepts/local-knowledge.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Designated local voter](../concepts/designated-voter.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Research question register](../data/leads.json)
