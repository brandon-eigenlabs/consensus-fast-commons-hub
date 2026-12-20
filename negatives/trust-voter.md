---
id: "trust-voter"
title: "Another receiver cannot assume the voter is honest"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["cheap-paxos", "small-bqs", "velisarios", "fire", "asphalion"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-voters.json"]
relations:
  - { rel: derives-from, target: voter.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/receipt-evidence.md }
---

# Another receiver cannot assume the voter is honest

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Seeing a packet from the designated voter is insufficient to apply a rule proved for an honest local state.

## Witness

Let 0 and 3 be faulty. Reporter 1 names 01234 and receiver 6 sees votes from 0356. Voter 3 could also have supported a different value in 01234. Trusting a remote assertion admits 10,468 pairs in the evidence test.

## Scope

Only voters 3 and 4 are eligible in the test. A different scheme might supply independently verifiable evidence that a remote voter could not support the opposite value.

## Check the argument

- [Whose vote can change the meaning of a report?](../voter.md)
- [Supporting data · voters.json](../COMMONS.md#file-voters.json)

## What to try next

[Which participant can rely on its own vote?](../leads/local-signer.md)

## Background

- [Cheap Paxos](../papers.md#cheap-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cheap-paxos.md) (2004)
- [Small Byzantine Quorum Systems](../papers.md#small-bqs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/small-bqs.md) (2002)
- [Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq](../papers.md#velisarios) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/velisarios.md) (2018)
- [Fire!](../papers.md#fire) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fire.md) (2021)
- [Asphalion: Trustworthy Shielding against Byzantine Faults](../papers.md#asphalion) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asphalion.md) (2019)

## Concepts

[Required explicit vote](../concepts/required-vote.md) · [Local knowledge](../concepts/local-knowledge.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Designated local voter](../concepts/designated-voter.md) · [Evidence of receipt](../concepts/receipt-evidence.md)
