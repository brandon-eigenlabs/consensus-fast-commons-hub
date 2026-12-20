---
id: "hint-break-even"
title: "Does a shorter row justify a separate hint?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["cachin-tessaro-avid", "hash-ext"]
submissions: ["5818a4c9-6ea1-445e-855b-14b8cf0d7e68", "53cca95d-b832-4816-9b57-3e5bf3804b00", "a7704e29-d183-46ae-b539-839828315704"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/dispersal.md }
---

# Does a shorter row justify a separate hint?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Testable

The hint can arrive before the row and still delay another message. The fixed cost of handling one message can exceed the transmission cost saved by a short reference.

## What to test

Compare explicit rows, a single candidate batch, and incremental batches. Hold the value ordering constant. Measure the last honest commit in each fault pair, messages handled before it, bytes and stalled references. Include reversed, delayed and missing hint deliveries.

## What the evidence must show

Every decoded reference selects the intended value. A missing reference can be repaired by a full row or the general protocol.

## When to stop

Stop if the change lowers total bytes but increases the weighted maxima, or decoding depends on delivery order that the proof does not require.

## Related submissions

- [5818a4c9 · Mix full candidate lists with short prefixes](../submissions/5818a4c9.md) · accepted
- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted

## Research to consult

- [Asynchronous Verifiable Information Dispersal](../papers.md#cachin-tessaro-avid) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cachin-tessaro-avid.md) (2005)
- [Efficient Signature-Free Validated Agreement](../papers.md#hash-ext) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/hash-ext.md) (2024)

## Concepts

[Hint streams](../concepts/hint-streaming.md) · [Wire encoding](../concepts/wire-encoding.md) · [Information dispersal](../concepts/dispersal.md)

[Research question register](../data/leads.json)
