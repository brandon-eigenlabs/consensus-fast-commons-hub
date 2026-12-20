---
id: "speculative-replies"
title: "Speculative replies"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["revisiting-recovery", "thelma", "chitu", "zyzzyva", "proof-of-execution", "hotstuff-one", "accountable-monadbft", "abstract-bft", "aspen"]
submissions: []
report-sections: ["related experiments-recovery.md#part-absent-primary"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/frozen-cut.md }
  - { rel: motivates, target: leads/backup-missing.md }
  - { rel: motivates, target: leads/four-replies.md }
  - { rel: related, target: negatives/absent-primary.md }
  - { rel: related, target: negatives/four-acks.md }
---

# Speculative replies

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An early reply can describe an action taken before a replica knows the final result. The receiver needs a separate rule for when it can rely on that reply. Ask which later histories would be incompatible with acting on it and which evidence will exclude them.

## Check the assumption

What additional evidence turns a provisional response into a binding acknowledgment?

[Why a backup cannot simply acknowledge four reports](../experiments-recovery.md#part-absent-primary)

## Questions to investigate

- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)
- [What does a reply still permit its sender to do?](../leads/frozen-cut.md)
- [Can a reply exclude a rival without hearing the last voter?](../leads/backup-missing.md)
- [Can one remote observer return with only four confirmations?](../leads/four-replies.md)

## Counterexamples and limits

- [An early backup acknowledgment can conflict with unanimity](../negatives/absent-primary.md)
- [A fixed missing acknowledgment leaves no universally safe roster](../negatives/four-acks.md)

## Submission studies

- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted

## Papers

- [Revisiting Fast Practical Byzantine Fault Tolerance](../papers.md#revisiting-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-recovery.md) (2017)
- [Revisiting Fast Practical Byzantine Fault Tolerance: Thelma, Velma, and Zelma](../papers.md#thelma) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/thelma.md) (2018)
- [Chitu: Avoiding Unnecessary Fallback in Byzantine Consensus](../papers.md#chitu) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/chitu.md) (2025)
- [Zyzzyva: Speculative Byzantine Fault Tolerance](../papers.md#zyzzyva) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/zyzzyva.md) (2009)
- [Proof-of-Execution: Reaching Consensus through Fault-Tolerant Speculation](../papers.md#proof-of-execution) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/proof-of-execution.md) (2021)

[All related entries in the concept index](../concepts.md#speculative-replies)

## Nearby concepts

[Local knowledge](../concepts/local-knowledge.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md)
