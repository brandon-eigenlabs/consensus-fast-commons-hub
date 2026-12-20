---
id: "skip-handler"
title: "Can a pledge replace one reply without binding an honest voter twice?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["silence", "common-case", "lamport-bounds", "null-messages"]
submissions: ["505094bd-b3fb-4253-8398-f8b06f015c7c", "b5dd9db7-f8e9-4a04-81da-9422fb9a6997", "3f2d46fd-41f6-42ed-98fc-6ac88bb94727"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: negatives/early-pledge.md }
---

# Can a pledge replace one reply without binding an honest voter twice?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional calculation and a failed unrestricted rule

In a busy queue one fewer reply can save 40,000 ns. A participant that must pledge before observing the opening has limited information. Its later messages can also help another value.

## What to test

Let 2 and 3 pledge at most one value each. Let only 0 use a matching pledge, with an ordinary frozen commitment and every other follower’s endorsement. Try giving a neutral pledger a later opportunity to send a report for another group. Compare the two possible returns at a common observer.

## What the evidence must show

Check the restriction on ordinary unanimous returns. Require that a neutral pledger can recover consistently after a shortcut and eventually leave a failed attempt if the primary or another pledger falls silent.

## When to stop

Stop if two possible leaders can use the same independent transcript to justify distinct returns, or a neutral pledger can block every valid recovery.

## Known limitations

- [Three compatible followers can include a neutral pledger](../negatives/early-pledge.md)

## Related submissions

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [3f2d46fd · Let the last two participants report early](../submissions/3f2d46fd.md) · rejected

## Research to consult

- [Silence](../papers.md#silence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/silence.md) (2020)
- [Byzantine Consensus in the Common Case](../papers.md#common-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-case.md) (2019)
- [Lower Bounds on Consensus](../papers.md#lamport-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/lamport-bounds.md) (2000)
- [Null Messages, Information and Coordination](../papers.md#null-messages) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/null-messages.md) (2023)

## Concepts

[Silence and null messages](../concepts/silence.md) · [Causal paths](../concepts/causal-paths.md) · [Optimistic decisions](../concepts/fast-path.md) · [Neutral reports](../concepts/neutral-report.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Research question register](../data/leads.json)
