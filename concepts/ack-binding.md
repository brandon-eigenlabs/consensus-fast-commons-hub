---
id: "ack-binding"
title: "What an acknowledgment confirms"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["basic-hotstuff", "bft-forensics", "scalable-accountability", "aspen", "cheap-paxos", "asphalion", "sequence", "incast-jitter"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: strict.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/e9199953.md }
  - { rel: related, target: submissions/5f1f4099.md }
  - { rel: related, target: submissions/023bf14f.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: related, target: concepts/recipient-upgrade.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: motivates, target: leads/local-commit.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/vote-before-receipt.md }
  - { rel: motivates, target: leads/identify-relay.md }
  - { rel: motivates, target: leads/usable-vote.md }
  - { rel: motivates, target: leads/pooled-receipts.md }
  - { rel: motivates, target: leads/one-anchor.md }
  - { rel: related, target: negatives/shared-code.md }
  - { rel: related, target: negatives/fixed-relay.md }
  - { rel: related, target: negatives/omit-voter.md }
  - { rel: related, target: negatives/trust-voter.md }
  - { rel: related, target: negatives/late-check.md }
  - { rel: related, target: negatives/erased-support.md }
---

# What an acknowledgment confirms

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A short acknowledgment can show that a participant reached a new phase. To infer which value it chose, a receiver needs a rule linking the acknowledgment to an earlier value-bearing message. That inference can fail when an honest sender is allowed to change its preference.

## Check the assumption

What does the old vote tell a receiver about an acknowledgment from a voter who can switch?

[When can two rosters use the same row?](../strict.md)

## Questions to investigate

- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)
- [What must a switching voter remember about its first vote?](../leads/retain-first.md)
- [What can a local commitment establish when the last five acknowledgments arrive?](../leads/local-commit.md)
- [What does requiring the same five senders rule out?](../leads/exact-ack-group.md)

[All related entries in the concept index](../concepts.md#ack-binding)

## Counterexamples and limits

- [The most compact uniform code can cost more time](../negatives/shared-code.md)
- [Three relays need not name a particular honest sender](../negatives/fixed-relay.md)
- [Ordinary use must retain the designated voter](../negatives/omit-voter.md)
- [Another receiver cannot assume the voter is honest](../negatives/trust-voter.md)
- [Checking a deferred voter at the receiver can miss a disagreement at the sender](../negatives/late-check.md)

[All related entries in the concept index](../concepts.md#ack-binding)

## Submission studies

- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted

[All related entries in the concept index](../concepts.md#ack-binding)

## Papers

- [HotStuff: BFT Consensus with Linearity and Responsiveness](../papers.md#basic-hotstuff) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/basic-hotstuff.md) (2019)
- [BFT Protocol Forensics](../papers.md#bft-forensics) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bft-forensics.md) (2021)
- [Scalable Accountable Byzantine Agreement and Beyond](../papers.md#scalable-accountability) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/scalable-accountability.md) (2026)
- [Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks](../papers.md#aspen) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/aspen.md) (2026)
- [Cheap Paxos](../papers.md#cheap-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cheap-paxos.md) (2004)

[All related entries in the concept index](../concepts.md#ack-binding)

## Nearby concepts

[Wire encoding](../concepts/wire-encoding.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Binding a vote](../concepts/binding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Switching a backup vote](../concepts/backup-switch.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Supporting group](../concepts/supporting-group.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md) · [Who can use an upgraded reply](../concepts/recipient-upgrade.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md)
