---
id: "retained-evidence"
title: "Retaining evidence across stages"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["it-hotstuff", "fast-tendermint-repairs", "bolt-dumbo", "holistic-verification", "fast-paxos", "abstract-bft", "aspen", "cheap-paxos", "qpack", "shared-cache", "atlas-fast", "adaptive-bqs"]
submissions: []
report-sections: ["related experiments-recovery.md#part-witnesses"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/1e37d9d5.md }
  - { rel: related, target: submissions/40fb452a.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/decision-dependent-communication.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/conditional-denial.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: motivates, target: leads/binding-symbol.md }
  - { rel: motivates, target: leads/local-commit.md }
  - { rel: motivates, target: leads/late-positive.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
  - { rel: motivates, target: leads/send-after-return.md }
  - { rel: motivates, target: leads/one-anchor.md }
  - { rel: related, target: negatives/uncorrected-switch.md }
  - { rel: related, target: negatives/five-report-split.md }
  - { rel: related, target: negatives/omit-voter.md }
  - { rel: related, target: negatives/trust-voter.md }
  - { rel: related, target: negatives/unbound-symbol.md }
  - { rel: related, target: negatives/erased-support.md }
---

# Retaining evidence across stages

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A report of progress at a later stage may imply that some earlier vote exists. For another observer to find that vote, an honest sender must keep the information and reveal it in the relevant reply. Check replies sent both before and after a local switch.

## Check the assumption

After a switch, which honest participant can still tell a second observer about x?

[Can five votes at one receiver be impossible at another?](../experiments-recovery.md#part-witnesses)

## Questions to investigate

- [What must a switching voter remember about its first vote?](../leads/retain-first.md)
- [Can a short vote count without the receiver checking the advertised value?](../leads/binding-symbol.md)
- [What can a local commitment establish when the last five acknowledgments arrive?](../leads/local-commit.md)
- [Can a late vote enable a return after recovery has begun?](../leads/late-positive.md)

[All related entries in the concept index](../concepts.md#retained-evidence)

## Counterexamples and limits

- [An old vote may outlive a fast return](../negatives/uncorrected-switch.md)
- [Five reports can hide incompatible decisions from six voters](../negatives/five-report-split.md)
- [Ordinary use must retain the designated voter](../negatives/omit-voter.md)
- [Another receiver cannot assume the voter is honest](../negatives/trust-voter.md)
- [A symbol without an advertisement check can support the wrong value](../negatives/unbound-symbol.md)

[All related entries in the concept index](../concepts.md#retained-evidence)

## Submission studies

- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [1e37d9d5 · Certify a quorum from retained row senders and voters](../submissions/1e37d9d5.md) · accepted
- [40fb452a · Mixed acknowledgments after repairing the initial invariant](../submissions/40fb452a.md) · rejected

## Papers

- [Information Theoretic HotStuff](../papers.md#it-hotstuff) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/it-hotstuff.md) (2021)
- [Revisiting Fast Tendermint: An Agreement Violation and Two Repairs](../papers.md#fast-tendermint-repairs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint-repairs.md) (2026)
- [Bolt-Dumbo Transformer: Asynchronous Consensus As Fast As the Pipelined BFT](../papers.md#bolt-dumbo) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bolt-dumbo.md) (2022)
- [Holistic Verification of Blockchain Consensus](../papers.md#holistic-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/holistic-verification.md) (2022)
- [Fast Paxos](../papers.md#fast-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-paxos.md) (2006)

[All related entries in the concept index](../concepts.md#retained-evidence)

## Nearby concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Fallback and locks](../concepts/fallback.md) · [Adopting a preference](../concepts/adoption.md) · [Binding a vote](../concepts/binding.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Delayed correction](../concepts/delayed-correction.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [How a decision changes later messages](../concepts/decision-dependent-communication.md) · [Context synchronization](../concepts/context-synchronization.md) · [When a negative reply counts](../concepts/conditional-denial.md)
