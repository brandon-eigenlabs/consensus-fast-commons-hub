---
id: "required-vote"
title: "Required explicit vote"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["quoracle", "small-bqs", "cheap-paxos"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: guard.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/1b5fb1be.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/guard-order.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/ordered-local-voters.md }
  - { rel: related, target: negatives/omit-voter.md }
  - { rel: related, target: negatives/trust-voter.md }
  - { rel: related, target: negatives/independent-voters.md }
  - { rel: related, target: negatives/another-voter.md }
  - { rel: related, target: negatives/unequal-priority.md }
---

# Required explicit vote

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A condition that a named sender must supply a vote for the value if another report is being reused. Requiring a report or a matching advertisement from that sender may leave two sets of honest reports compatible with opposite values.

## Check the assumption

Can a vote from 6 prevent both reporters 1 and 4 from supporting the same two groups?

[Which vote prevents two reports from hiding a disagreement?](../guard.md)

## Questions to investigate

- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)
- [Which missing participant gets priority?](../leads/guard-order.md)
- [Which participant can rely on its own vote?](../leads/local-signer.md)
- [Which earlier voters must a second local voter retain?](../leads/ordered-local-voters.md)

## Counterexamples and limits

- [Ordinary use must retain the designated voter](../negatives/omit-voter.md)
- [Another receiver cannot assume the voter is honest](../negatives/trust-voter.md)
- [Two local voters cannot act independently](../negatives/independent-voters.md)
- [A positive from a different sender can leave the conflict intact](../negatives/another-voter.md)
- [Two reporters must agree on which omission has priority](../negatives/unequal-priority.md)

## Submission studies

- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [1b5fb1be · A checkpoint shortcut ties the public score and loses a withholding replay](../submissions/1b5fb1be.md) · rejected

## Papers

- [Read-Write Quorum Systems Made Practical](../papers.md#quoracle) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quoracle.md) (2021)
- [Small Byzantine Quorum Systems](../papers.md#small-bqs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/small-bqs.md) (2002)
- [Cheap Paxos](../papers.md#cheap-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cheap-paxos.md) (2004)

## Nearby concepts

[Neutral reports](../concepts/neutral-report.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Reusing a group report](../concepts/row-reuse.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Priority among omissions](../concepts/priority-order.md) · [Designated local voter](../concepts/designated-voter.md)
