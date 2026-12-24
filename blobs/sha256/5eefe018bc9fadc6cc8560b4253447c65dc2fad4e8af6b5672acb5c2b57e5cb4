---
id: "deferred-vote"
title: "Deferred votes"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["delayed-replication"]
submissions: []
report-sections: ["related experiments-recovery.md#part-deferred"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/f0068157.md }
  - { rel: related, target: submissions/12d106f3.md }
  - { rel: related, target: submissions/f30463b5.md }
  - { rel: related, target: submissions/c000ed94.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/delayed-replica.md }
  - { rel: related, target: concepts/value-renaming.md }
  - { rel: related, target: concepts/auxiliary-vote.md }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: motivates, target: leads/binding-symbol.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/restore-price.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: motivates, target: leads/restoration-residual.md }
  - { rel: motivates, target: leads/two-interpretations.md }
  - { rel: motivates, target: leads/restored-index.md }
  - { rel: motivates, target: leads/third-symbol.md }
  - { rel: related, target: negatives/fixed-map.md }
  - { rel: related, target: negatives/discarded-reference.md }
  - { rel: related, target: negatives/two-unbound-symbols.md }
  - { rel: related, target: negatives/another-voter.md }
  - { rel: related, target: negatives/empty-vote.md }
  - { rel: related, target: negatives/inside-primary.md }
  - { rel: related, target: negatives/unbound-symbol.md }
---

# Deferred votes

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A sender commits to a value and transmits a short indication first. An observer can count it toward a value only if the protocol limits which value the sender might mean, or if agreement still follows in every case of disagreement.

## Check the assumption

What did the sender vote for if it heard a different advertisement from the primary?

[When does a vote with no value count?](../experiments-recovery.md#part-deferred)

## Questions to investigate

- [What if the deferred voter heard another primary advertisement?](../leads/known-outside.md)
- [Can a short vote count without the receiver checking the advertised value?](../leads/binding-symbol.md)
- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)
- [Does saving a byte now make an explicit vote arrive too late?](../leads/restore-price.md)

[All related entries in the concept index](../concepts.md#deferred-vote)

## Counterexamples and limits

- [Preserving the two rivals at once rules out both useful maps](../negatives/fixed-map.md)
- [Repeating a packet may leave a vote unusable](../negatives/discarded-reference.md)
- [Two hidden endorsements can fit different decisions](../negatives/two-unbound-symbols.md)
- [A positive from a different sender can leave the conflict intact](../negatives/another-voter.md)
- [Saving one byte more often can raise the mean delay](../negatives/empty-vote.md)

[All related entries in the concept index](../concepts.md#deferred-vote)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected

[All related entries in the concept index](../concepts.md#deferred-vote)

## Papers

- [Efficient Straggler Replication in Large-Scale Parallel Computing](../papers.md#delayed-replication) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/delayed-replication.md) (2019)

## Nearby concepts

[Binding a vote](../concepts/binding.md) · [Neutral reports](../concepts/neutral-report.md) · [Wire encoding](../concepts/wire-encoding.md) · [Adopting a preference](../concepts/adoption.md) · [Equivocation](../concepts/equivocation.md) · [Local knowledge](../concepts/local-knowledge.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Joint binding of vote fragments](../concepts/joint-binding.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Delayed replication](../concepts/delayed-replica.md) · [Value renaming](../concepts/value-renaming.md) · [Auxiliary vote](../concepts/auxiliary-vote.md) · [Instant decoding](../concepts/instant-decoding.md)
