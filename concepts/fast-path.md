---
id: "fast-path"
title: "Optimistic decisions"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["abraham-ren-xiang", "fast-byzantine-consensus", "opt-rbc", "paired-witness-broadcast", "crusader-rounds", "revisiting-recovery", "thelma", "chitu", "dgv-best-case", "fab-paxos", "bosco", "authenticated-good-case", "hydrangea", "hydrozoan", "fast-flexible", "relaxed-paxos", "zyzzyva", "sbft", "hotstuff-one", "finwhale", "kudzu", "asymmetric-bosco", "refined-quorums", "fast-tendermint", "common-case", "simple-it", "signature-free-simplex", "minimmit", "fast-tendermint-repairs", "elastic-quorums", "fast-paxos", "two-step-bounds", "flutter", "frugal", "banyan", "fast-smr", "orcaella", "mysticeti"]
submissions: []
report-sections: ["related experiments-recovery.md#part-evidence"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/8621379f.md }
  - { rel: related, target: submissions/c1ae53ed.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/fd274d59.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/7f439355.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/20d24458.md }
  - { rel: related, target: submissions/53cca95d.md }
  - { rel: related, target: submissions/19dc647e.md }
  - { rel: related, target: submissions/f65a6a47.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/eebb8312.md }
  - { rel: related, target: submissions/28c427b2.md }
  - { rel: related, target: submissions/c5b58667.md }
  - { rel: related, target: submissions/30ffccc4.md }
  - { rel: related, target: submissions/663430bd.md }
  - { rel: related, target: submissions/36130759.md }
  - { rel: related, target: submissions/3fda565a.md }
  - { rel: related, target: submissions/ee64fa09.md }
  - { rel: related, target: submissions/5be852ee.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/41fd8e9a.md }
  - { rel: related, target: submissions/4c5900eb.md }
  - { rel: related, target: submissions/dd15b619.md }
  - { rel: related, target: submissions/719dabb7.md }
  - { rel: related, target: submissions/769be922.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/split-brain.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/nullification.md }
  - { rel: motivates, target: leads/broadcast-transfer.md }
  - { rel: motivates, target: leads/quiet-check.md }
  - { rel: motivates, target: leads/fast-rbc.md }
  - { rel: motivates, target: leads/trailer-window.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/last-sender.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
  - { rel: related, target: negatives/five-report-split.md }
  - { rel: related, target: negatives/predict-sixth.md }
  - { rel: related, target: negatives/early-pledge.md }
---

# Optimistic decisions

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A short exchange can produce evidence of a decision before the general randomized protocol finishes. If messages arrive too late, the same state must still permit progress. Look separately at unanimous votes, row certificates and the transition to fallback.

## Check the assumption

What must remain visible to a participant who missed the first successful return?

[Where a faster ConsensusFast decision can safely come from](../experiments-recovery.md#part-evidence)

## Questions to investigate

- [When can an optimistic broadcast result help?](../leads/broadcast-transfer.md)
- [Can a local event release an already eligible row?](../leads/quiet-check.md)
- [Does the broadcast optimism budget transfer?](../leads/fast-rbc.md)
- [How much queue variation can a priority vote tolerate?](../leads/trailer-window.md)

[All related entries in the concept index](../concepts.md#fast-path)

## Counterexamples and limits

- [Five reports can hide incompatible decisions from six voters](../negatives/five-report-split.md)
- [One favorable prediction rarely covers all 21 runs](../negatives/predict-sixth.md)
- [Three compatible followers can include a neutral pledger](../negatives/early-pledge.md)

## Submission studies

- [8621379f · Choose a supported value in round zero](../submissions/8621379f.md) · accepted
- [c1ae53ed · Deliver after every participant echoes](../submissions/c1ae53ed.md) · accepted
- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [fd274d59 · Lock a candidate before reliable broadcast](../submissions/fd274d59.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted

[All related entries in the concept index](../concepts.md#fast-path)

## Papers

- [Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization](../papers.md#abraham-ren-xiang) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abraham-ren-xiang.md) (2022)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Optimistic, Signature-Free Reliable Broadcast and Its Applications](../papers.md#opt-rbc) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/opt-rbc.md) (2025)
- [Optimistic Reliable Broadcast in Three Steps](../papers.md#paired-witness-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paired-witness-broadcast.md) (2026)
- [On the Round Complexity of Asynchronous Crusader Agreement](../papers.md#crusader-rounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-rounds.md) (2024)

[All related entries in the concept index](../concepts.md#fast-path)

## Nearby concepts

[Decision evidence](../concepts/quorum-certificates.md) · [Fallback and locks](../concepts/fallback.md) · [Split-brain behavior](../concepts/split-brain.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Message delays](../concepts/communication-depth.md) · [Speculative replies](../concepts/speculative-replies.md) · [Early deciding and early stopping](../concepts/early-stopping.md) · [Adopting a preference](../concepts/adoption.md) · [Nullification](../concepts/nullification.md)
