---
id: "nullification"
title: "Nullification"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["minimmit", "accountable-monadbft"]
submissions: []
report-sections: ["related experiments-recovery.md#part-witnesses"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: motivates, target: leads/missing-voter.md }
  - { rel: related, target: negatives/delayed-vote.md }
---

# Nullification

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A protocol can admit evidence that a proposal will no longer gather enough endorsements. Whether contrary votes, explicit refusals or statements about delays suffice depends on the exact threshold, the fault bound and what each honest participant promises to do next.

## Check the assumption

Whose promise would turn a report of delay into a binding objection?

[Can five votes at one receiver be impossible at another?](../experiments-recovery.md#part-witnesses)

## Questions to investigate

- [When can a report of silence help cancel a value?](../leads/missing-voter.md)

## Counterexamples and limits

- [Reports of silence do not make the missing voter an objector](../negatives/delayed-vote.md)

## Papers

- [Minimmit: Fast Finality with Even Faster Blocks](../papers.md#minimmit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/minimmit.md) (2026)
- [Accountable MonadBFT: Fast, Responsive, Fork-Resistant Consensus with Speculation Accountability](../papers.md#accountable-monadbft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/accountable-monadbft.md) (2026)

## Nearby concepts

[Refusals and contrary votes](../concepts/refusals.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Optimistic decisions](../concepts/fast-path.md) · [Silence and null messages](../concepts/silence.md) · [Network assumptions](../concepts/network-assumptions.md) · [Non-equivocation](../concepts/non-equivocation.md)
