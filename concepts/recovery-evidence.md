---
id: "recovery-evidence"
title: "Evidence carried into recovery"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["fast-byzantine-consensus", "binding-crusader", "connected-consensus", "revisiting-recovery", "thelma", "ditto", "byzantine-quorums", "balanced-brb", "modular-brb", "ocioracool", "dgv-best-case", "fab-paxos", "hydrangea", "hydrozoan", "flexible-paxos", "fast-flexible", "relaxed-paxos", "flexible-bft", "pbft-recovery", "zyzzyva", "proof-of-execution", "hotstuff-one", "reliable-cone", "disjoint-belief", "minicast", "pullcast", "finwhale", "kudzu", "basic-hotstuff", "bft-forensics", "scalable-accountability", "silence", "common-case", "it-hotstuff", "minimmit", "fast-tendermint-repairs", "accountable-monadbft", "bolt-dumbo", "paxos-epr", "verified-stellar", "reconfigurable-quorums", "elastic-quorums", "fast-paxos", "two-step-bounds", "abstract-bft", "aspen", "cheap-paxos", "banyan", "orcaella", "crusader-extension", "burst-recovery", "paxos-commit", "vantage", "basil", "atlas-fast"]
submissions: []
report-sections: ["related experiments-recovery.md#part-recovery-sets"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/6b369eea.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: submissions/a9f60be6.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/30d31164.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/e9199953.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/nullification.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/decision-dependent-communication.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/robust-decoding.md }
  - { rel: related, target: concepts/conditional-denial.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/roster-release.md }
  - { rel: motivates, target: leads/two-waves.md }
  - { rel: motivates, target: leads/last-sender.md }
  - { rel: motivates, target: leads/triple-view.md }
  - { rel: motivates, target: leads/frozen-cut.md }
  - { rel: motivates, target: leads/four-replies.md }
  - { rel: motivates, target: leads/relay-target.md }
  - { rel: motivates, target: leads/row-combination.md }
  - { rel: motivates, target: leads/switch-witness.md }
  - { rel: motivates, target: leads/after-output.md }
  - { rel: motivates, target: leads/two-histories.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/cancel-relay.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: motivates, target: leads/missing-voter.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/vote-before-receipt.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: motivates, target: leads/send-after-return.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: motivates, target: leads/third-symbol.md }
  - { rel: motivates, target: leads/two-options.md }
  - { rel: motivates, target: leads/one-anchor.md }
  - { rel: related, target: negatives/one-clearance.md }
  - { rel: related, target: negatives/witness-count.md }
  - { rel: related, target: negatives/two-unbound-symbols.md }
  - { rel: related, target: negatives/uncorrected-switch.md }
  - { rel: related, target: negatives/predict-sixth.md }
  - { rel: related, target: negatives/late-check.md }
  - { rel: related, target: negatives/cancel-overlap.md }
  - { rel: related, target: negatives/erased-support.md }
  - { rel: related, target: negatives/delayed-vote.md }
  - { rel: related, target: negatives/early-pledge.md }
  - { rel: related, target: negatives/silent-report.md }
  - { rel: related, target: negatives/four-acks.md }
  - { rel: related, target: negatives/switches.md }
  - { rel: related, target: negatives/two-waves.md }
  - { rel: related, target: negatives/relay-floor.md }
  - { rel: related, target: negatives/recovery-sets.md }
---

# Evidence carried into recovery

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Information an honest node can still rely on when an optimistic step ends without a local decision. Check who sent each report, whether a receiver can reconstruct its value, and what another node might have decided from messages that are still delayed.

## Check the assumption

Can a delayed observer exclude a hidden earlier return from the reports it actually receives?

[Six explicit endorsements and a seventh sender](../experiments-recovery.md#part-recovery-sets)

## Questions to investigate

- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)
- [When does sending a flexible report early pay for its extra byte?](../leads/roster-release.md)
- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)
- [Can a receiver finish without a third message from one active sender?](../leads/last-sender.md)

[All related entries in the concept index](../concepts.md#recovery-evidence)

## Counterexamples and limits

- [A release for 5 can leave an outstanding reply to 6](../negatives/one-clearance.md)
- [A vote for the backup cannot supply a third supporter of the primary](../negatives/witness-count.md)
- [Two hidden endorsements can fit different decisions](../negatives/two-unbound-symbols.md)
- [An old vote may outlive a fast return](../negatives/uncorrected-switch.md)
- [One favorable prediction rarely covers all 21 runs](../negatives/predict-sixth.md)

[All related entries in the concept index](../concepts.md#recovery-evidence)

## Submission studies

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted
- [6b369eea · Join two coded halves before choosing the value](../submissions/6b369eea.md) · failed
- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted

[All related entries in the concept index](../concepts.md#recovery-evidence)

## Papers

- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Efficient and Adaptively Secure Asynchronous Binary Agreement via Binding Crusader Agreement](../papers.md#binding-crusader) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/binding-crusader.md) (2022)
- [Multi-Valued Connected Consensus: A New Perspective on Crusader Agreement and Adopt-Commit](../papers.md#connected-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/connected-consensus.md) (2024)
- [Revisiting Fast Practical Byzantine Fault Tolerance](../papers.md#revisiting-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-recovery.md) (2017)
- [Revisiting Fast Practical Byzantine Fault Tolerance: Thelma, Velma, and Zelma](../papers.md#thelma) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/thelma.md) (2018)

[All related entries in the concept index](../concepts.md#recovery-evidence)

## Nearby concepts

[Decision evidence](../concepts/quorum-certificates.md) · [Optimistic decisions](../concepts/fast-path.md) · [Fallback and locks](../concepts/fallback.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Quorum families](../concepts/quorum-families.md) · [Local knowledge](../concepts/local-knowledge.md) · [Speculative replies](../concepts/speculative-replies.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Switching a backup vote](../concepts/backup-switch.md) · [Possible fault sets](../concepts/fault-sets.md) · [Equivocation](../concepts/equivocation.md) · [Adopting a preference](../concepts/adoption.md) · [Neutral reports](../concepts/neutral-report.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Silence and null messages](../concepts/silence.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Nullification](../concepts/nullification.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [How a decision changes later messages](../concepts/decision-dependent-communication.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Decoding with conflicting senders](../concepts/robust-decoding.md) · [When a negative reply counts](../concepts/conditional-denial.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md)
