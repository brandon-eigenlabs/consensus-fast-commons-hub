---
id: "backup-switch"
title: "Switching a backup vote"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["basic-hotstuff"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: switches.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: motivates, target: leads/switch-witness.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: related, target: negatives/witness-count.md }
  - { rel: related, target: negatives/switches.md }
---

# Switching a backup vote

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A signer may acknowledge a value different from its own earlier report when new evidence suffices. Record which old report it could have sent, which conditions justify switching and what a later participant can reconstruct. Counting the same signer twice invalidates an intersection argument.

## Check the assumption

Can two peers keep their backup reports and still acknowledge a different value?

[How many backup voters can change sides?](../switches.md)

## Questions to investigate

- [When can a backup voter acknowledge a different proposal?](../leads/switch-witness.md)
- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)
- [What can a disagreement prove when only two supporters remain?](../leads/one-more-backer.md)

## Counterexamples and limits

- [A vote for the backup cannot supply a third supporter of the primary](../negatives/witness-count.md)
- [Two unrestricted switches admit conflicting supports](../negatives/switches.md)

## Submission studies

- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted

## Papers

- [HotStuff: BFT Consensus with Linearity and Responsiveness](../papers.md#basic-hotstuff) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/basic-hotstuff.md) (2019)

## Nearby concepts

[Decision preconditions](../concepts/decision-conditions.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Neutral reports](../concepts/neutral-report.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)
