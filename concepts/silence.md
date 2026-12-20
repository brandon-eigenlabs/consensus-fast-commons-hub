---
id: "silence"
title: "Silence and null messages"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["silence", "null-messages", "common-case", "accountable-monadbft"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: early.md }
  - { rel: related, target: submissions/214b77e5.md }
  - { rel: related, target: submissions/ac2d77a2.md }
  - { rel: related, target: submissions/6cdb044e.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/nullification.md }
  - { rel: motivates, target: leads/two-waves.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/missing-voter.md }
  - { rel: motivates, target: leads/silent-witness.md }
  - { rel: related, target: negatives/delayed-vote.md }
  - { rel: related, target: negatives/early-pledge.md }
  - { rel: related, target: negatives/silent-report.md }
  - { rel: related, target: negatives/two-waves.md }
---

# Silence and null messages

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A rule can use an omitted message as a signal when the receiver knows that the sender would otherwise have sent it and that it would have arrived. An empty packet still creates a delivery event. In a fair asynchronous execution, a missing packet may arrive after the receiver acts.

## Check the assumption

How can a receiver distinguish an empty message from a reply that has yet to arrive?

[Can an early pledge save a message handler?](../early.md)

## Questions to investigate

- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)
- [When can silence stand in for a neutral report?](../leads/neutral-versus-absent.md)
- [Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)
- [When can a report of silence help cancel a value?](../leads/missing-voter.md)

[All related entries in the concept index](../concepts.md#silence)

## Counterexamples and limits

- [Reports of silence do not make the missing voter an objector](../negatives/delayed-vote.md)
- [Three compatible followers can include a neutral pledger](../negatives/early-pledge.md)
- [One delayed endorsement can look neutral](../negatives/silent-report.md)
- [A fixed active five cannot always finish in two replayable waves](../negatives/two-waves.md)

## Submission studies

- [214b77e5 · Vote and row thresholds ask different questions](../submissions/214b77e5.md) · rejected
- [ac2d77a2 · Who should use the empty message?](../submissions/ac2d77a2.md) · rejected
- [6cdb044e · One empty own vote with the rest of the protocol held fixed](../submissions/6cdb044e.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Papers

- [Silence](../papers.md#silence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/silence.md) (2020)
- [Null Messages, Information and Coordination](../papers.md#null-messages) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/null-messages.md) (2023)
- [Byzantine Consensus in the Common Case](../papers.md#common-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-case.md) (2019)
- [Accountable MonadBFT: Fast, Responsive, Fork-Resistant Consensus with Speculation Accountability](../papers.md#accountable-monadbft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/accountable-monadbft.md) (2026)

## Nearby concepts

[Causal paths](../concepts/causal-paths.md) · [Neutral reports](../concepts/neutral-report.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Network assumptions](../concepts/network-assumptions.md) · [Message adversaries](../concepts/message-adversary.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Nullification](../concepts/nullification.md)
