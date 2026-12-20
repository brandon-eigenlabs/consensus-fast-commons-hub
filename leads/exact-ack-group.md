---
id: "exact-ack-group"
title: "What does requiring the same five senders rule out?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["fast-paxos", "aspen", "two-step-bounds"]
submissions: ["3cefc635-3d84-4bc0-a678-08a70e1a6983", "36d15460-c822-41a4-a07a-3b23262b03d1", "505094bd-b3fb-4253-8398-f8b06f015c7c", "e585fa7a-c934-4065-ae1f-75e85d64a493"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: negatives/late-check.md }
---

# What does requiring the same five senders rule out?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

A receiver can collect acknowledgments for x from participants that each relied on a different group. Checking a deferred voter at the receiver may leave the original disagreement intact.

## What to test

Require every counted acknowledgment to identify the exact group used by the receiver. Recheck the two returns at 0, then vary the five senders, the participant acknowledging early and the observer’s report.

## What the evidence must show

Show that any remaining pair of different returns would require an honest sender to give incompatible evidence. Prove that a missing matching reply cannot prevent recovery.

## When to stop

Stop if a replay with compatible honest histories survives the group check, or progress depends on a faulty participant sending another reply.

## Known limitations

- [Checking a deferred voter at the receiver can miss a disagreement at the sender](../negatives/late-check.md)

## Related submissions

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [e585fa7a · Give 5 and 6 separate domains for a compact report](../submissions/e585fa7a.md) · rejected

## Research to consult

- [Fast Paxos](../papers.md#fast-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-paxos.md) (2006)
- [Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks](../papers.md#aspen) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/aspen.md) (2026)
- [Brief Announcement: Revisiting Lower Bounds for Two-Step Consensus](../papers.md#two-step-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/two-step-bounds.md) (2025)

## Concepts

[Tentative acknowledgment](../concepts/tentative-ack.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Reusing a group report](../concepts/row-reuse.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Supporting group](../concepts/supporting-group.md)

[Research question register](../data/leads.json)
