---
id: "context-order"
title: "Can an earlier or later hint change which value a reference means?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["rohc-order", "qpack", "informed-marking", "zero-error-side"]
submissions: ["a7704e29-d183-46ae-b539-839828315704", "53cca95d-b832-4816-9b57-3e5bf3804b00", "505094bd-b3fb-4253-8398-f8b06f015c7c", "cec3ed03-fe73-40a7-b2cf-f38f0c55750f"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: negatives/discarded-reference.md }
---

# Can an earlier or later hint change which value a reference means?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Order test

An index into an ordered stream has a stable meaning once its position is filled. Reusing a slot, counting arrivals across a gap or choosing the latest available hint can make the same reference appear to support different votes.

## What to test

At one receiver reverse two updates, then reverse an update and a reference. Keep the previous instance’s entry present. Deliver an independent restore first, last and without the referenced hint. Resend identical bytes after a failed lookup. Check which earlier delivery already satisfies fairness. Repeat with different gaps at another receiver.

## What the evidence must show

Name the authenticated sender, instance, table and entry that each honest reference denotes. Prove that every successful decoding recovers the fixed vote, that a later update cannot reinterpret counted evidence and that a repeated restore adds no second voter. Explain how the protocol progresses if a faulty sender withholds an entry.

## When to stop

Stop if an old slot can satisfy a new reference, a receipt count can skip an entry, the proof needs a fresh delivery of identical bytes or a faulty sender must complete a table.

## Known limitations

- [Repeating a packet may leave a vote unusable](../negatives/discarded-reference.md)

## Related submissions

- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected

## Research to consult

- [RObust Header Compression (ROHC): ROHC over Channels That Can Reorder Packets](../papers.md#rohc-order) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/rohc-order.md) (2006)
- [QPACK: Field Compression for HTTP/3](../papers.md#qpack) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/qpack.md) (2022)
- [The Effect of Packet Loss on Redundancy Elimination in Cellular Wireless Networks](../papers.md#informed-marking) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/informed-marking.md) (2010)
- [On Zero-Error Source Coding With Decoder Side Information](../papers.md#zero-error-side) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/zero-error-side.md) (2003)

## Concepts

[Context synchronization](../concepts/context-synchronization.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Hint streams](../concepts/hint-streaming.md) · [Deferred votes](../concepts/deferred-vote.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Research question register](../data/leads.json)
