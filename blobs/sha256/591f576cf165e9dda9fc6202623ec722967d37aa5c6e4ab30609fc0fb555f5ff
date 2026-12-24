---
id: "paired-comparison"
title: "Paired comparison"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["common-random-numbers", "performance-profiles", "delayed-replication", "incast-jitter", "wan-change"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: paired.md }
  - { rel: related, target: submissions/14cb3cd2.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/7922cfab.md }
  - { rel: related, target: submissions/5acab2a0.md }
  - { rel: related, target: submissions/6a1f3ca7.md }
  - { rel: related, target: submissions/b77fe264.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/222424fb.md }
  - { rel: related, target: submissions/531e11b1.md }
  - { rel: related, target: submissions/ac2d77a2.md }
  - { rel: related, target: submissions/0dc2c432.md }
  - { rel: related, target: submissions/6cdb044e.md }
  - { rel: related, target: submissions/3f2d46fd.md }
  - { rel: related, target: submissions/fb797c53.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/e585fa7a.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/418b1908.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/d956fac3.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: submissions/62127452.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: submissions/188b4c04.md }
  - { rel: related, target: submissions/fdc67f8d.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/3f49a92b.md }
  - { rel: related, target: submissions/b94e35c4.md }
  - { rel: related, target: submissions/f131b751.md }
  - { rel: related, target: submissions/05160cc5.md }
  - { rel: related, target: submissions/65002f8b.md }
  - { rel: related, target: submissions/a91bee44.md }
  - { rel: related, target: submissions/08c24da9.md }
  - { rel: related, target: submissions/023bf14f.md }
  - { rel: related, target: submissions/1e8b1e07.md }
  - { rel: related, target: submissions/d1ba083c.md }
  - { rel: related, target: submissions/202ff223.md }
  - { rel: related, target: submissions/506fd9da.md }
  - { rel: related, target: submissions/8fd2a15c.md }
  - { rel: related, target: submissions/b59d0699.md }
  - { rel: related, target: submissions/daaccf94.md }
  - { rel: related, target: submissions/523e8033.md }
  - { rel: related, target: submissions/e4e7985f.md }
  - { rel: related, target: submissions/dced80e6.md }
  - { rel: related, target: submissions/f30463b5.md }
  - { rel: related, target: submissions/c000ed94.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/performance-profile.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: motivates, target: leads/paired-tail.md }
  - { rel: motivates, target: leads/useful-traffic.md }
  - { rel: motivates, target: leads/delivery-gap.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/two-early-rows.md }
  - { rel: motivates, target: leads/launch-margin.md }
  - { rel: motivates, target: leads/restore-price.md }
  - { rel: motivates, target: leads/replacement-families.md }
  - { rel: motivates, target: leads/usable-vote.md }
  - { rel: motivates, target: leads/rare-losses.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: motivates, target: leads/restoration-residual.md }
  - { rel: motivates, target: leads/ninth-position.md }
  - { rel: motivates, target: leads/callback-crossover.md }
  - { rel: motivates, target: leads/last-receiver.md }
  - { rel: related, target: negatives/spacing-cost.md }
  - { rel: related, target: negatives/equal-coverage.md }
  - { rel: related, target: negatives/changed-ack.md }
  - { rel: related, target: negatives/larger-gap.md }
  - { rel: related, target: negatives/joint-effects.md }
  - { rel: related, target: negatives/wins-or-time.md }
  - { rel: related, target: negatives/shared-code.md }
  - { rel: related, target: negatives/empty-vote.md }
  - { rel: related, target: negatives/timing-reversal.md }
  - { rel: related, target: negatives/wire-experiments.md }
---

# Paired comparison

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Run two designs on the same generated inputs and audience choices. First compute each score within each suite, then subtract the control score. A single average can conceal how often a design loses or how large those losses are.

## Check the assumption

On identical workloads, how often does the variant reduce the weighted time and how large are the losses?

[Paired latency estimates for six hint schedules](../paired.md)

## Questions to investigate

- [When does a lower mean hide more slow cases?](../leads/paired-tail.md)
- [Which contested votes are worth delaying?](../leads/useful-traffic.md)
- [Which participant actually sets the time of the last return?](../leads/delivery-gap.md)
- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)

[All related entries in the concept index](../concepts.md#paired-comparison)

## Counterexamples and limits

- [A helpful wait at one receiver hurts another](../negatives/spacing-cost.md)
- [Complete final coverage can miss an earlier request](../negatives/equal-coverage.md)
- [A changed acknowledgment time need not change a completion](../negatives/changed-ack.md)
- [A wider checkpoint margin can still miss the horizon more often](../negatives/larger-gap.md)
- [Discarding a slower change can hide a faster combination](../negatives/joint-effects.md)

[All related entries in the concept index](../concepts.md#paired-comparison)

## Submission studies

- [14cb3cd2 · Let two receivers cover the delay before a local checkpoint](../submissions/14cb3cd2.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [7922cfab · Move the reserve to 4 and let 6 send four hint batches](../submissions/7922cfab.md) · rejected
- [5acab2a0 · Nominate early enough to reuse a short vote](../submissions/5acab2a0.md) · rejected
- [6a1f3ca7 · Shorten the upper end of the wire-padding curve](../submissions/6a1f3ca7.md) · rejected

[All related entries in the concept index](../concepts.md#paired-comparison)

## Papers

- [Some Guidelines and Guarantees for Common Random Numbers](../papers.md#common-random-numbers) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-random-numbers.md) (1992)
- [Benchmarking Optimization Software with Performance Profiles](../papers.md#performance-profiles) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/performance-profiles.md) (2002)
- [Efficient Straggler Replication in Large-Scale Parallel Computing](../papers.md#delayed-replication) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/delayed-replication.md) (2019)
- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)
- [When and How to Change Quorums on Wide Area Networks](../papers/wan-change.md) (2009)

## Nearby concepts

[Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Progress estimation](../concepts/progress-estimation.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Performance profile](../concepts/performance-profile.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md)
