---
id: "split-brain"
title: "Split-brain behavior"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["crusader-rounds", "weak-strong"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: opening.md }
  - { rel: related, target: submissions/20d24458.md }
  - { rel: related, target: submissions/19dc647e.md }
  - { rel: related, target: submissions/a7704e29.md }
  - { rel: related, target: submissions/f65a6a47.md }
  - { rel: related, target: submissions/6bf452f6.md }
  - { rel: related, target: submissions/597055b7.md }
  - { rel: related, target: submissions/14cb3cd2.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: motivates, target: leads/binding-prefix.md }
---

# Split-brain behavior

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

One scored adversary sends different views to different groups. The certificate covers arbitrary permitted Byzantine behavior even when that particular simulation succeeds quickly. An optimization must also respect the general-protocol rule.

## Check the assumption

What information remains common when a faulty sender presents a different proposal to each group?

[How two nanoseconds can change a vote](../opening.md)

## Questions to investigate

- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)

## Submission studies

- [20d24458 · Advertise a validated alternative during startup](../submissions/20d24458.md) · failed
- [19dc647e · Bring validated advertisements into the scored protocol](../submissions/19dc647e.md) · accepted
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [f65a6a47 · Pace inputs by value to vote one message earlier](../submissions/f65a6a47.md) · accepted
- [6bf452f6 · Limit padding to separate successive transmissions](../submissions/6bf452f6.md) · accepted

[All related entries in the concept index](../concepts.md#split-brain)

## Papers

- [On the Round Complexity of Asynchronous Crusader Agreement](../papers.md#crusader-rounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-rounds.md) (2024)
- [On the Subject of Non-Equivocation: Defining Non-Equivocation in Synchronous Agreement Systems](../papers.md#weak-strong) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/weak-strong.md) (2020)

## Nearby concepts

[External validity](../concepts/external-validity.md) · [Optimistic decisions](../concepts/fast-path.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Equivocation](../concepts/equivocation.md) · [Message adversaries](../concepts/message-adversary.md)
