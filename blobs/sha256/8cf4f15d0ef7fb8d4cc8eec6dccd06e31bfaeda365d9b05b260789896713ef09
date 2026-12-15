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
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/guard-order.md }
  - { rel: motivates, target: leads/local-signer.md }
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
- [Can the signer’s own vote replace one required remote vote?](../leads/local-signer.md)

## Counterexamples and limits

- [A positive from a different sender can leave the conflict intact](../negatives/another-voter.md)
- [Two reporters must agree on which omission has priority](../negatives/unequal-priority.md)

## Submission studies

- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted

## Papers

- [Read-Write Quorum Systems Made Practical](../papers/quoracle.md) (2021)
- [Small Byzantine Quorum Systems](../papers/small-bqs.md) (2002)
- [Cheap Paxos](../papers/cheap-paxos.md) (2004)

## Nearby concepts

[Neutral reports](../concepts/neutral-report.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Reusing a group report](../concepts/row-reuse.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Priority among omissions](../concepts/priority-order.md)
