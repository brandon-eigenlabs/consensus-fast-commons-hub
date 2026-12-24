---
id: "designated-voter"
title: "Designated local voter"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["velisarios", "fire", "asphalion"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: voter.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/87d2cbb1.md }
  - { rel: related, target: submissions/4fa05741.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/recipient-upgrade.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: motivates, target: leads/guard-order.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/ordered-local-voters.md }
  - { rel: motivates, target: leads/vote-before-receipt.md }
  - { rel: motivates, target: leads/late-upgrade.md }
  - { rel: motivates, target: leads/one-anchor.md }
  - { rel: related, target: negatives/same-signer.md }
  - { rel: related, target: negatives/restricted-timing.md }
  - { rel: related, target: negatives/omit-voter.md }
  - { rel: related, target: negatives/trust-voter.md }
  - { rel: related, target: negatives/independent-voters.md }
  - { rel: related, target: negatives/unequal-priority.md }
---

# Designated local voter

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An eligible report and its original sender determine one voter before any receiver chooses a group. Only that voter can use the report locally on the strength of its own explicit vote. Every ordinary interpretation must retain the voter in the group. A local interpretation may leave it outside.

## Check the assumption

What changes when receiver 6 sees exactly the votes receiver 3 used to check the same report?

[Whose vote can change the meaning of a report?](../voter.md)

## Questions to investigate

- [Which missing participant gets priority?](../leads/guard-order.md)
- [Which participant can rely on its own vote?](../leads/local-signer.md)
- [Which earlier voters must a second local voter retain?](../leads/ordered-local-voters.md)
- [Which packet arrived before the acknowledgment?](../leads/vote-before-receipt.md)

[All related entries in the concept index](../concepts.md#designated-voter)

## Counterexamples and limits

- [Two packets from 3 fill only one position](../negatives/same-signer.md)
- [A faster answer in one trace can leave its entire class unchanged](../negatives/restricted-timing.md)
- [Ordinary use must retain the designated voter](../negatives/omit-voter.md)
- [Another receiver cannot assume the voter is honest](../negatives/trust-voter.md)
- [Two local voters cannot act independently](../negatives/independent-voters.md)

[All related entries in the concept index](../concepts.md#designated-voter)

## Submission studies

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted
- [87d2cbb1 · A shorter symbolic packet shifts the withholding floor](../submissions/87d2cbb1.md) · rejected

[All related entries in the concept index](../concepts.md#designated-voter)

## Papers

- [Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq](../papers.md#velisarios) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/velisarios.md) (2018)
- [Fire!](../papers.md#fire) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fire.md) (2021)
- [Asphalion: Trustworthy Shielding against Byzantine Faults](../papers.md#asphalion) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asphalion.md) (2019)

## Nearby concepts

[Required explicit vote](../concepts/required-vote.md) · [Reusing a group report](../concepts/row-reuse.md) · [Local knowledge](../concepts/local-knowledge.md) · [Supporting group](../concepts/supporting-group.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Who can use an upgraded reply](../concepts/recipient-upgrade.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md)
