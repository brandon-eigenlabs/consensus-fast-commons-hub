---
id: "supporting-group"
title: "Supporting group"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["fast-paxos", "aspen", "johnson-cliques"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: tentative.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/e9199953.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/johnson-graph.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: motivates, target: leads/three-groups.md }
  - { rel: motivates, target: leads/local-commit.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/guard-order.md }
  - { rel: related, target: negatives/another-voter.md }
  - { rel: related, target: negatives/unequal-priority.md }
  - { rel: related, target: negatives/late-check.md }
  - { rel: related, target: negatives/unbound-origin.md }
---

# Supporting group

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

The participants whose messages justified one action. Two acknowledgments for the same value may have different supporting groups. The receiver may check each group, require equality or rely on a proof that works for every permitted combination.

## Check the assumption

Which five participants supported each of the two acknowledgments?

[Can one early acknowledgment wait for the evidence?](../tentative.md)

## Questions to investigate

- [Can one report help three groups and supply a third origin?](../leads/three-groups.md)
- [What can a local commitment establish when the last five acknowledgments arrive?](../leads/local-commit.md)
- [What does requiring the same five senders rule out?](../leads/exact-ack-group.md)
- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)

[All related entries in the concept index](../concepts.md#supporting-group)

## Counterexamples and limits

- [A positive from a different sender can leave the conflict intact](../negatives/another-voter.md)
- [Two reporters must agree on which omission has priority](../negatives/unequal-priority.md)
- [Checking a deferred voter at the receiver can miss a disagreement at the sender](../negatives/late-check.md)
- [A reusable report alone cannot supply the last genuine origin](../negatives/unbound-origin.md)

## Submission studies

- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected

[All related entries in the concept index](../concepts.md#supporting-group)

## Papers

- [Fast Paxos](../papers.md#fast-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-paxos.md) (2006)
- [Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks](../papers.md#aspen) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/aspen.md) (2026)
- [The Clique Structure of Johnson Graphs](../papers.md#johnson-cliques) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/johnson-cliques.md) (2022)

## Nearby concepts

[What an acknowledgment confirms](../concepts/ack-binding.md) · [Quorum families](../concepts/quorum-families.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Reusing a group report](../concepts/row-reuse.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Johnson graph](../concepts/johnson-graph.md) · [Priority among omissions](../concepts/priority-order.md) · [Designated local voter](../concepts/designated-voter.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md)
