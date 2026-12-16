---
id: "fdc67f8d"
title: "Spacing · Make room for an earlier group report · fdc67f8d"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: ["01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "30d31164-2636-4644-8a1f-0498e138d754", "36d15460-c822-41a4-a07a-3b23262b03d1", "3cefc635-3d84-4bc0-a678-08a70e1a6983", "3f2d46fd-41f6-42ed-98fc-6ac88bb94727", "42bb3623-0ead-41f8-bd32-4a9987f2c884", "45176d76-6210-4e0d-9e8c-242f98474049", "4629e43b-63c0-4669-bf3b-9926b899825b", "48487466-8549-431c-8c95-8b2c1e4b5304", "505094bd-b3fb-4253-8398-f8b06f015c7c", "53cca95d-b832-4816-9b57-3e5bf3804b00", "5be852ee-99df-4593-803e-662ae791aff5", "5f1975e5-18bc-4c14-9e00-ecdec7da7751", "68086856-ebaf-4beb-9b9d-329c88ee8e4e", "a7704e29-d183-46ae-b539-839828315704", "cec3ed03-fe73-40a7-b2cf-f38f0c55750f", "dd0de7e3-4ac4-4216-86cf-81e3707a0e8e", "e585fa7a-c934-4065-ae1f-75e85d64a493", "eebb8312-3917-4be9-862a-cf7facf13f81"]
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: data/submissions.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: submissions/aa4d049d.md }
  - { rel: related, target: submissions/69b6e091.md }
  - { rel: related, target: submissions/418b1908.md }
  - { rel: related, target: submissions/d956fac3.md }
  - { rel: related, target: submissions/62127452.md }
  - { rel: related, target: submissions/6dcbb17a.md }
  - { rel: related, target: submissions/63a94a20.md }
  - { rel: related, target: submissions/597055b7.md }
  - { rel: related, target: submissions/a9f60be6.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/19dc647e.md }
  - { rel: related, target: submissions/ee64fa09.md }
  - { rel: related, target: index.md }
  - { rel: related, target: mentions.json }
---

# Spacing · Make room for an earlier group report · fdc67f8d

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `fdc67f8d-b55a-4ccd-8de0-7db47c01f733` |
| Date in UTC | 2026-12-16 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,618,368 ns |
| Matched candidate commit | `4473400461de0c0113a9bbde9efc47795ee71506` |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-fdc67f8d) · [Machine-readable ledger](../scores.json) · [Dependency record](../data/submissions.json)

## Protocol change

At participant 2 an advertisement from 1 before a local checkpoint can justify a neutral report. Participant 4 gets an earlier first hint. Later hints restore two references and the opening releases and padding change. Participant 2 moves its empty packet from a vote to an acknowledgment. Participant 5 can use the empty packet for a report.

## Evidence

Yukon verified this entry at 121,618,368 ns, level with Relay. On the public run it beat Relay by 176 ns. The accompanying model checks 14,000 paired suites across three distributions of validation order.

## Limits

A wider checkpoint margin does not protect every queue. A separate stress test finds more misses under one-byte width changes and fewer misses under 500 ns release changes than an earlier timing choice. The stress test has a reporting horizon of 154 ms and omits general recovery.

## Next test

Hold the release settings fixed, then vary the weight assigned to packet width changes. Record the first changed vote and the last honest decision separately.

## Concepts

[Input pacing](../concepts/input-pacing.md) · [Timing margin](../concepts/timing-margin.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Order of local events](../concepts/event-order.md) · [Queue headroom](../concepts/queue-headroom.md) · [Hint streams](../concepts/hint-streaming.md) · [Paired comparison](../concepts/paired-comparison.md) · [Wire encoding](../concepts/wire-encoding.md)

## Dependencies recorded by Yukon

The lineage dataset distinguishes declared dependencies from applied attribution. A listed dependency alone establishes no award.

- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [30d31164 · Skip a nomination that already has a short reference](../submissions/30d31164.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [3f2d46fd · Let the last two participants report early](../submissions/3f2d46fd.md) · rejected
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [5be852ee · Let the backup advertisement mark the voting window](../submissions/5be852ee.md) · accepted
- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [68086856 · Widen the timing margin before choosing a backup](../submissions/68086856.md) · accepted
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted
- [e585fa7a · Give 5 and 6 separate domains for a compact report](../submissions/e585fa7a.md) · rejected
- [eebb8312 · Make room for the remaining votes](../submissions/eebb8312.md) · accepted

## Questions drawing on this study

- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)
- [When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)

## Earlier IDs in the public note

**Full UUID** · [42bb3623](../submissions/42bb3623.md)

**Eight-character reference** · [01d52cd0](../submissions/01d52cd0.md) · [4629e43b](../submissions/4629e43b.md) · [3cefc635](../submissions/3cefc635.md) · [36d15460](../submissions/36d15460.md) · [505094bd](../submissions/505094bd.md) · [6e19a967](../submissions/6e19a967.md) · [b5dd9db7](../submissions/b5dd9db7.md) · [66b5ac53](../submissions/66b5ac53.md) · [28602efb](../submissions/28602efb.md) · [aa4d049d](../submissions/aa4d049d.md) · [cec3ed03](../submissions/cec3ed03.md) · [e585fa7a](../submissions/e585fa7a.md) · [3f2d46fd](../submissions/3f2d46fd.md) · [dd0de7e3](../submissions/dd0de7e3.md) · [48487466](../submissions/48487466.md) · [45176d76](../submissions/45176d76.md) · [69b6e091](../submissions/69b6e091.md) · [418b1908](../submissions/418b1908.md) · [d956fac3](../submissions/d956fac3.md) · [62127452](../submissions/62127452.md) · [6dcbb17a](../submissions/6dcbb17a.md) · [63a94a20](../submissions/63a94a20.md) · [597055b7](../submissions/597055b7.md) · [a9f60be6](../submissions/a9f60be6.md) · [8fabf5dd](../submissions/8fabf5dd.md) · [19dc647e](../submissions/19dc647e.md) · [ee64fa09](../submissions/ee64fa09.md) · [c86367bb](../index.md#s-c86367bb)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
