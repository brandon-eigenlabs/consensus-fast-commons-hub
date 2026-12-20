---
id: "b5dd9db7"
title: "Stagger the sharing and shorten two different reports · b5dd9db7"
role: submission-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: ["0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "28602efb-5cf8-4227-88eb-7e34976bbb76", "30d31164-2636-4644-8a1f-0498e138d754", "3f2d46fd-41f6-42ed-98fc-6ac88bb94727", "45176d76-6210-4e0d-9e8c-242f98474049", "48487466-8549-431c-8c95-8b2c1e4b5304", "53cca95d-b832-4816-9b57-3e5bf3804b00", "5be852ee-99df-4593-803e-662ae791aff5", "63a94a20-68a8-4fac-abdd-84d3865f2bd7", "66b5ac53-2313-4c18-bd79-2cce1374ad2d", "68086856-ebaf-4beb-9b9d-329c88ee8e4e", "69b6e091-9cb9-4c0b-b689-e9c1dc18b8b1", "6cdb044e-09db-4de5-8e22-16aa087311c4", "6dcbb17a-6a17-4aef-a532-6782a6b458e7", "6e19a967-1e75-42f9-b3dc-4400a8814054", "a7704e29-d183-46ae-b539-839828315704", "aa4d049d-38d3-4573-bdc8-dea51f5007ec", "ac2d77a2-0fab-4b84-bb54-f58ea5843c3e", "dd0de7e3-4ac4-4216-86cf-81e3707a0e8e", "eebb8312-3917-4be9-862a-cf7facf13f81"]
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
  - { rel: cites, target: submissions/222424fb.md }
  - { rel: cites, target: submissions/531e11b1.md }
  - { rel: cites, target: submissions/0dc2c432.md }
  - { rel: motivates, target: leads/two-early-rows.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/launch-margin.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: motivates, target: leads/local-commit.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: motivates, target: leads/restored-index.md }
  - { rel: motivates, target: leads/ninth-position.md }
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

The controls change multiple settings. The public score favors extra packing by 64 ns. That design lost more than three times as often on paired synthetic workloads against their common parent.

## Next test

Track which member first acquires enough evidence for each acknowledgment. Separate link savings, cheaper decoding and a changed certificate. Keep rank order and payload lengths paired.

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Paired comparison](../concepts/paired-comparison.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Timing margin](../concepts/timing-margin.md) · [Order of local events](../concepts/event-order.md) · [Input pacing](../concepts/input-pacing.md) · [Hint streams](../concepts/hint-streaming.md) · [Quorum families](../concepts/quorum-families.md) · [Reusing a group report](../concepts/row-reuse.md) · [Causal paths](../concepts/causal-paths.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Instant decoding](../concepts/instant-decoding.md) · [Coverage by a deadline](../concepts/coverage-by-deadline.md)

## Dependencies recorded by Yukon

The lineage dataset distinguishes declared dependencies from applied attribution. A listed dependency alone establishes no award.

- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [30d31164 · Skip a nomination that already has a short reference](../submissions/30d31164.md) · accepted
- [3f2d46fd · Let the last two participants report early](../submissions/3f2d46fd.md) · rejected
- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted
- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [5be852ee · Let the backup advertisement mark the voting window](../submissions/5be852ee.md) · accepted
- [63a94a20 · Leave room for one frame between release times](../submissions/63a94a20.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [68086856 · Widen the timing margin before choosing a backup](../submissions/68086856.md) · accepted
- [69b6e091 · Cover five groups with one common omission](../submissions/69b6e091.md) · rejected
- [6cdb044e · One empty own vote with the rest of the protocol held fixed](../submissions/6cdb044e.md) · rejected
- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [aa4d049d · Rank the whole value and recover its first word](../submissions/aa4d049d.md) · accepted
- [ac2d77a2 · Who should use the empty message?](../submissions/ac2d77a2.md) · rejected
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted
- [eebb8312 · Make room for the remaining votes](../submissions/eebb8312.md) · accepted

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [222424fb · When a pacing search predicts a gain and the service reports a tie](../submissions/222424fb.md) · rejected
- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected
- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected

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
