---
id: "origin-evidence"
title: "Evidence of origin"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["threshold-decomposition", "paxos-epr", "elastic-quorums", "velisarios", "fire", "asphalion", "ckps", "statistical-equality", "code-core", "every-bit"]
submissions: []
report-sections: ["related experiments-recovery.md#part-deferred"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: motivates, target: leads/binding-symbol.md }
  - { rel: motivates, target: leads/three-groups.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
  - { rel: motivates, target: leads/fragment-origin.md }
  - { rel: motivates, target: leads/two-interpretations.md }
  - { rel: related, target: negatives/fixed-map.md }
  - { rel: related, target: negatives/spliced-source.md }
  - { rel: related, target: negatives/missing-validation.md }
  - { rel: related, target: negatives/another-voter.md }
  - { rel: related, target: negatives/unbound-symbol.md }
  - { rel: related, target: negatives/unbound-origin.md }
---

# Evidence of origin

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A vote, an authenticated proposal and a relay of a proposal establish different facts about who supplied a value. Keep track of the exact fact an honest participant must have established, especially when counting the same report toward a group and a minimum number of origins.

## Check the assumption

Which authentic statement fixes the value of the third origin?

[When does a vote with no value count?](../experiments-recovery.md#part-deferred)

## Questions to investigate

- [Can a short vote count without the receiver checking the advertised value?](../leads/binding-symbol.md)
- [Can one report help three groups and supply a third origin?](../leads/three-groups.md)
- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)
- [When can a party safely wait for validation of a recovered value?](../leads/wait-for-validation.md)

[All related entries in the concept index](../concepts.md#origin-evidence)

## Counterexamples and limits

- [Preserving the two rivals at once rules out both useful maps](../negatives/fixed-map.md)
- [The only matching common vote can have no honest source](../negatives/spliced-source.md)
- [A unique possibility need not have an honest validator](../negatives/missing-validation.md)
- [A positive from a different sender can leave the conflict intact](../negatives/another-voter.md)
- [A symbol without an advertisement check can support the wrong value](../negatives/unbound-symbol.md)

[All related entries in the concept index](../concepts.md#origin-evidence)

## Submission studies

- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected

## Papers

- [Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics](../papers.md#threshold-decomposition) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/threshold-decomposition.md) (2019)
- [Paxos Made EPR: Decidable Reasoning about Distributed Protocols](../papers.md#paxos-epr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-epr.md) (2017)
- [Fast Paxos meets Erasure-Codes and Elastic Quorums](../papers.md#elastic-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/elastic-quorums.md) (2026)
- [Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq](../papers.md#velisarios) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/velisarios.md) (2018)
- [Fire!](../papers.md#fire) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fire.md) (2021)

[All related entries in the concept index](../concepts.md#origin-evidence)

## Nearby concepts

[External validity](../concepts/external-validity.md) · [Reusing a group report](../concepts/row-reuse.md) · [Neutral reports](../concepts/neutral-report.md) · [Relay thresholds](../concepts/relay-threshold.md) · [Deferred votes](../concepts/deferred-vote.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Supporting group](../concepts/supporting-group.md) · [Required explicit vote](../concepts/required-vote.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Eventual spread of validation](../concepts/validation-spread.md) · [Joint binding of vote fragments](../concepts/joint-binding.md) · [A label with one possible source value](../concepts/singleton-preimage.md)
