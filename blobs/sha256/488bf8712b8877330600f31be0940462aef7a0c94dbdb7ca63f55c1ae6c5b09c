---
id: "priority-coverage"
title: "When does a third sender help?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["prioritized", "ocior", "das-setup-free"]
submissions: ["ee64fa09-300e-4fbc-ae5b-acf12fe4ac65", "68086856-ebaf-4beb-9b9d-329c88ee8e4e", "5be852ee-99df-4593-803e-662ae791aff5", "dd0de7e3-4ac4-4216-86cf-81e3707a0e8e"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/leader-election.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/fallback.md }
---

# When does a third sender help?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Communication experiment

Three distinct advertisers include an honest one in a seven-member committee with two faults. This observation alone cannot say what two receivers see in common.

## What to test

Compare a fixed third advertiser to a third choice selected by prior evidence. Vary which two senders are silent and vary the order of local validations independently. Measure how often a proposed value reaches enough receivers to shorten the final vote.

## What the evidence must show

Show that an honest observer never adopts an unvalidated value and that recovery works even if the selected advertisements reach disjoint groups first.

## When to stop

Stop if the selection needs a trusted committee signal, or more coverage saves bytes without improving the worst completion.

## Related submissions

- [ee64fa09 · Use a trailing vote or ping to time a preferred advertisement](../submissions/ee64fa09.md) · rejected
- [68086856 · Widen the timing margin before choosing a backup](../submissions/68086856.md) · accepted
- [5be852ee · Let the backup advertisement mark the voting window](../submissions/5be852ee.md) · accepted
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted

## Research to consult

- [Prioritized-MVBA: A New Approach to Design an Optimal Asynchronous Byzantine Agreement Protocol](../papers.md#prioritized) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/prioritized.md) (2024)
- [OciorMVBA: Near-Optimal Error-Free Asynchronous MVBA](../papers.md#ocior) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/ocior.md) (2024)
- [Asynchronous Consensus without Trusted Setup or Public-Key Cryptography](../papers.md#das-setup-free) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/das-setup-free.md) (2024)

## Concepts

[Leader election](../concepts/leader-election.md) · [Input pacing](../concepts/input-pacing.md) · [External validity](../concepts/external-validity.md) · [Fallback and locks](../concepts/fallback.md)

[Research question register](../data/leads.json)
