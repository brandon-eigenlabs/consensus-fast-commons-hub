---
id: "missing-voter"
title: "When can a report of silence help cancel a value?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["minimmit", "accountable-monadbft", "silence"]
submissions: ["214b77e5-5b91-417b-92f5-fd83c47381df", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/nullification.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: negatives/delayed-vote.md }
---

# When can a report of silence help cancel a value?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Counterexample to replacing a contrary vote

Five observers can all miss one honest vote. A later delivery can still complete a quorum even if the observers reported the delay truthfully.

## What to test

Start with x supporters 0, 1, 2, 5, 6 and contrary votes 3, 4, 5, 6. Delay every message from 2. Compare a third party’s report about the delay with an irrevocable refusal from 2.

## What the evidence must show

Explain why the protocol can still recover if 2 is faulty and never replies. Check whether the argument imports a delivery deadline absent from the frozen contract.

## When to stop

Stop if a delayed vote reverses the cancellation or waiting for a named participant stops recovery.

## Known limitations

- [Reports of silence do not make the missing voter an objector](../negatives/delayed-vote.md)

## Related submissions

- [214b77e5 · Vote and row thresholds ask different questions](../submissions/214b77e5.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Minimmit: Fast Finality with Even Faster Blocks](../papers.md#minimmit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/minimmit.md) (2026)
- [Accountable MonadBFT: Fast, Responsive, Fork-Resistant Consensus with Speculation Accountability](../papers.md#accountable-monadbft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/accountable-monadbft.md) (2026)
- [Silence](../papers.md#silence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/silence.md) (2020)

## Concepts

[Nullification](../concepts/nullification.md) · [Silence and null messages](../concepts/silence.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Network assumptions](../concepts/network-assumptions.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
