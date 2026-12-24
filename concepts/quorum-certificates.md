---
id: "quorum-certificates"
title: "Decision evidence"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["vaba", "connected-consensus", "supported-broadcast", "thelma", "byzantine-quorums", "modular-brb", "ociorcool", "hydrangea", "flexible-bft", "pbft-recovery", "sbft", "proof-of-execution", "kudzu", "basic-hotstuff", "minimmit", "accountable-monadbft", "velisarios", "banyan", "mysticeti"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: proof-experiments.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/bbb5a798.md }
  - { rel: related, target: submissions/5818a4c9.md }
  - { rel: related, target: submissions/6b369eea.md }
  - { rel: related, target: submissions/bbbde05c.md }
  - { rel: related, target: submissions/48487466.md }
  - { rel: related, target: submissions/113c5b72.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: submissions/a9f60be6.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/eebb8312.md }
  - { rel: related, target: submissions/d22f3555.md }
  - { rel: related, target: submissions/c5b58667.md }
  - { rel: related, target: submissions/1ced3b11.md }
  - { rel: related, target: submissions/3fda565a.md }
  - { rel: related, target: submissions/799d28ca.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/ac2d77a2.md }
  - { rel: related, target: submissions/698c259f.md }
  - { rel: related, target: submissions/90900dcc.md }
  - { rel: related, target: submissions/1e37d9d5.md }
  - { rel: related, target: submissions/40fb452a.md }
  - { rel: related, target: submissions/dced80e6.md }
  - { rel: related, target: submissions/769be922.md }
  - { rel: related, target: submissions/9ea4970a.md }
  - { rel: related, target: submissions/7b296f3c.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: motivates, target: leads/commit-bridge.md }
  - { rel: motivates, target: leads/sender-mask.md }
  - { rel: motivates, target: leads/binding-prefix.md }
  - { rel: motivates, target: leads/roster-release.md }
  - { rel: motivates, target: leads/family-tag.md }
  - { rel: motivates, target: leads/row-combination.md }
  - { rel: related, target: negatives/proof-experiments.md }
---

# Decision evidence

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An authenticated inbox lets a recipient count distinct senders. Protocol-specific constraints tell it what their messages imply. Ordinary authenticated messages do not become transferable signatures. A compressed acknowledgment can depend on earlier local state.

## Check the assumption

Can one faulty identity be counted once as a voter and again as a row sender?

[When can a receiver use a shorter message?](../proof-experiments.md)

## Questions to investigate

- [Can an early decision survive a partial view?](../leads/commit-bridge.md)
- [Can an incremental sender mask preserve every certificate choice?](../leads/sender-mask.md)
- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)
- [When does sending a flexible report early pay for its extra byte?](../leads/roster-release.md)

[All related entries in the concept index](../concepts.md#quorum-certificates)

## Counterexamples and limits

- [Three votes and two rows can count the same sender twice](../negatives/proof-experiments.md)

## Submission studies

- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted
- [bbb5a798 · Keep two honest lists and send shorter rows](../submissions/bbb5a798.md) · accepted
- [5818a4c9 · Mix full candidate lists with short prefixes](../submissions/5818a4c9.md) · accepted
- [6b369eea · Join two coded halves before choosing the value](../submissions/6b369eea.md) · failed

[All related entries in the concept index](../concepts.md#quorum-certificates)

## Papers

- [Asymptotically Optimal Validated Asynchronous Byzantine Agreement](../papers.md#vaba) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/vaba.md) (2019)
- [Multi-Valued Connected Consensus: A New Perspective on Crusader Agreement and Adopt-Commit](../papers.md#connected-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/connected-consensus.md) (2024)
- [Asynchronous Byzantine Lattice Agreement with Logarithmic Response Time and Optimal Resilience](../papers.md#supported-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/supported-broadcast.md) (2026)
- [Revisiting Fast Practical Byzantine Fault Tolerance: Thelma, Velma, and Zelma](../papers.md#thelma) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/thelma.md) (2018)
- [Byzantine Quorum Systems](../papers.md#byzantine-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byzantine-quorums.md) (1998)

[All related entries in the concept index](../concepts.md#quorum-certificates)

## Nearby concepts

[Quorum intersection](../concepts/quorum-intersection.md) · [External validity](../concepts/external-validity.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Intersecting families](../concepts/intersecting-families.md) · [Reusing a group report](../concepts/row-reuse.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md)
