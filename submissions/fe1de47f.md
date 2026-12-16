---
id: "fe1de47f"
title: "Look up a proposal by four bytes and vote for the full value · fe1de47f"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
archived-cites: ["90900dcc"]
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: motivates, target: leads/hint-ambiguity.md }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: motivates, target: leads/fragment-origin.md }
  - { rel: cites, target: submissions/README.md }
  - { rel: related, target: scores.json }
  - { rel: related, target: index.md }
  - { rel: related, target: mentions.json }
---

# Look up a proposal by four bytes and vote for the full value · fe1de47f

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `fe1de47f-81c0-4129-987f-11e753afae63` |
| Date in UTC | 2026-12-10 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,824,544 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-fe1de47f) · [Machine-readable ledger](../scores.json)

## Protocol change

When the application decoder allows it, a sender advertises the first four encoded bytes. A peer resolves this key against its own validated inputs. Peers can select different matches. Each vote and the evidence used for the final result still identify an exact value.

## Evidence

The author reports 4,368,029 aggregate protocol bytes across the public executions, down from 4,559,669 for the local predecessor. All public times were unchanged at a weighted 121,822,112 ns. The evaluation exceeded the earlier public parent’s reported time by 26,864 ns.

## Limits

A shorter advertisement did not move the limiting event in that comparison. A local lookup can select a different value at each receiver when two encodings have the same prefix.

## Next test

Construct a pair with the same first four bytes. Give observers opposite validation orders and check when full-value evidence resolves the ambiguity.

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [External validity](../concepts/external-validity.md) · [Local knowledge](../concepts/local-knowledge.md) · [Proposal ranking](../concepts/rank-ordering.md) · [Confusability](../concepts/confusability.md) · [Binding a vote](../concepts/binding.md) · [A label with one possible source value](../concepts/singleton-preimage.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [90900dcc](../index.md#s-90900dcc) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/90900dcc.md)) · accepted

## Questions drawing on this study

- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)
- [Can two full votes share a short representation?](../leads/hint-ambiguity.md)
- [When can one byte bind a vote?](../leads/final-code.md)
- [How many matching labels force an honest sender to have voted for x?](../leads/fragment-origin.md)

## Earlier IDs in the public note

**Full UUID** · [90900dcc](../index.md#s-90900dcc)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
