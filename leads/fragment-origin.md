---
id: "fragment-origin"
title: "How many matching labels force an honest sender to have voted for x?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["statistical-equality", "every-bit", "crusader-extension", "graded-dispersal"]
submissions: ["5818a4c9-6ea1-445e-855b-14b8cf0d7e68", "fe1de47f-81c0-4129-987f-11e753afae63", "53cca95d-b832-4816-9b57-3e5bf3804b00", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: negatives/spliced-source.md }
---

# How many matching labels force an honest sender to have voted for x?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Counting bound

A candidate can combine a left half from one honest voter and a right half from another. A party waiting for someone to disclose x needs to know what establishes its existence.

## What to test

Give each sender a table from possible votes to labels. For each candidate x, count the senders whose label for x occurs nowhere else in their table. Make as many of these senders faulty as the evidence permits. Try to fill every remaining position from a different vote.

## What the evidence must show

For independent sender values, exhibit more uniquely identifying positions for x than possible faults among those positions. With correlated values, show exactly which joint choices are excluded by the earlier messages. Separately prove proposal membership and the receiver’s own validation.

## When to stop

Stop if the only exact matches can all be faulty, an unverified digest supplies the only link to x, or a receiver must wait for a full value from someone who can remain silent.

## Known limitations

- [The only matching common vote can have no honest source](../negatives/spliced-source.md)

## Related submissions

- [5818a4c9 · Mix full candidate lists with short prefixes](../submissions/5818a4c9.md) · accepted
- [fe1de47f · Look up a proposal by four bytes and vote for the full value](../submissions/fe1de47f.md) · rejected
- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Optimally Efficient Multi-Valued Byzantine Agreement](../papers.md#statistical-equality) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/statistical-equality.md) (2006)
- [Every Bit Counts in Consensus](../papers.md#every-bit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/every-bit.md) (2023)
- [Brief Announcement: Extending Asynchronous Byzantine Agreement with Crusader Agreement](../papers.md#crusader-extension) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-extension.md) (2025)
- [Simple Is COOL: Graded Dispersal and Its Applications for Byzantine Fault Tolerance](../papers.md#graded-dispersal) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/graded-dispersal.md) (2025)

## Concepts

[A label with one possible source value](../concepts/singleton-preimage.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Binding a vote](../concepts/binding.md) · [External validity](../concepts/external-validity.md) · [Side information](../concepts/side-information.md)

[Research question register](../data/leads.json)
