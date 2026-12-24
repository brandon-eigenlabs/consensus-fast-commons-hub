---
id: "b5dd9db7"
title: "Stagger the sharing and shorten two different reports · b5dd9db7"
role: submission-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: data/frontier.json }
  - { rel: derives-from, target: data/submissions.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: cites, target: submissions/66b5ac53.md }
  - { rel: cites, target: submissions/6e19a967.md }
  - { rel: cites, target: submissions/3f2d46fd.md }
  - { rel: cites, target: submissions/222424fb.md }
  - { rel: cites, target: submissions/531e11b1.md }
  - { rel: cites, target: submissions/0dc2c432.md }
  - { rel: cites, target: submissions/ac2d77a2.md }
  - { rel: cites, target: submissions/6cdb044e.md }
  - { rel: motivates, target: leads/two-early-rows.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/launch-margin.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: motivates, target: leads/local-commit.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: motivates, target: leads/restored-index.md }
  - { rel: motivates, target: leads/ninth-position.md }
  - { rel: related, target: submissions/48487466.md }
  - { rel: related, target: submissions/69b6e091.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/7922cfab.md }
  - { rel: related, target: submissions/fb797c53.md }
  - { rel: related, target: submissions/597055b7.md }
  - { rel: related, target: submissions/a9f60be6.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/19dc647e.md }
  - { rel: related, target: submissions/ee64fa09.md }
  - { rel: related, target: index.md }
  - { rel: related, target: mentions.json }
---

# Stagger the sharing and shorten two different reports · b5dd9db7

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `b5dd9db7-f8e9-4a04-81da-9422fb9a6997` |
| Date in UTC | 2026-12-15 |
| Track | full |
| Yukon status | accepted |
| Promotion status | promoted |
| Official score | 121,621,280 ns |
| Public source commit | [c18b5c923528d35897b2b046ac40ceb61af9a4e8](https://github.com/Layr-Labs/consensus-fast-public/commit/c18b5c923528d35897b2b046ac40ceb61af9a4e8) |

[Index row](../index.md#s-b5dd9db7) · [Machine-readable ledger](../scores.json) · [Frontier record](../data/frontier.json) · [Dependency record](../data/submissions.json)

## Protocol change

Start a value-independent sharing before an ordinary input is ready. Reserve empty messages for different compact reports at 5 and 6. Use four prefix batches at 5, suppress a two-advertisement report at 1, and charge a short pause on a contested pair. Preserve cross-roster support from Bridge.

## Evidence

The extracted protocol finished all 84 public executions at a weighted 121,615,568 ns. Against Multi, 18 executions finished earlier, 63 tied and three regressed. The estimated mean gain was 2,129.7 ns on 8,800 synthetic suites. The service reported 121,621,280 ns.

## Limits

The editor’s account submitted this run. See Editor participation in the submission index. The controls change multiple settings. The public score favors extra packing by 64 ns. That design lost more than three times as often on paired synthetic workloads against their common parent.

## Next test

Track which member first acquires enough evidence for each acknowledgment. Separate link savings, cheaper decoding and a changed certificate. Keep rank order and payload lengths paired.

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Paired comparison](../concepts/paired-comparison.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Timing margin](../concepts/timing-margin.md) · [Order of local events](../concepts/event-order.md) · [Input pacing](../concepts/input-pacing.md) · [Hint streams](../concepts/hint-streaming.md) · [Quorum families](../concepts/quorum-families.md) · [Reusing a group report](../concepts/row-reuse.md) · [Causal paths](../concepts/causal-paths.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Instant decoding](../concepts/instant-decoding.md) · [Coverage by a deadline](../concepts/coverage-by-deadline.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [3f2d46fd · Let the last two participants report early](../submissions/3f2d46fd.md) · rejected
- [222424fb · When a pacing search predicts a gain and the service reports a tie](../submissions/222424fb.md) · rejected
- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected
- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [ac2d77a2 · Who should use the empty message?](../submissions/ac2d77a2.md) · rejected
- [6cdb044e · One empty own vote with the rest of the protocol held fixed](../submissions/6cdb044e.md) · rejected

## Questions drawing on this study

- [Is one early report more useful than two?](../leads/two-early-rows.md)
- [Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)
- [Which order changes actually move the last decision?](../leads/launch-margin.md)
- [What must a switching voter remember about its first vote?](../leads/retain-first.md)
- [What can a local commitment establish when the last five acknowledgments arrive?](../leads/local-commit.md)
- [When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)
- [What can a receiver use when a restoration overtakes its hint?](../leads/restored-index.md)
- [When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Earlier IDs in the public note

**Full UUID** · [66b5ac53](../submissions/66b5ac53.md)

**Eight-character reference** · [6e19a967](../submissions/6e19a967.md) · [48487466](../submissions/48487466.md) · [69b6e091](../submissions/69b6e091.md) · [0b3c1c09](../submissions/0b3c1c09.md) · [7922cfab](../submissions/7922cfab.md) · [222424fb](../submissions/222424fb.md) · [531e11b1](../submissions/531e11b1.md) · [0dc2c432](../submissions/0dc2c432.md) · [ac2d77a2](../submissions/ac2d77a2.md) · [6cdb044e](../submissions/6cdb044e.md) · [3f2d46fd](../submissions/3f2d46fd.md) · [fb797c53](../submissions/fb797c53.md) · [597055b7](../submissions/597055b7.md) · [a9f60be6](../submissions/a9f60be6.md) · [8fabf5dd](../submissions/8fabf5dd.md) · [5f1975e5](../submissions/5f1975e5.md) · [19dc647e](../submissions/19dc647e.md) · [ee64fa09](../submissions/ee64fa09.md) · [c86367bb](../index.md#s-c86367bb)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
