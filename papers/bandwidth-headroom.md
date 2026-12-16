---
id: "bandwidth-headroom"
title: "Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: motivates, target: leads/restoration-residual.md }
---

# Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Mohammad Alizadeh, Abdul Kabbani, Tom Edsall, Balaji Prabhakar, Amin Vahdat, Masato Yasuda · 2012 · USENIX NSDI 2012

[Primary source](https://www.usenix.org/system/files/conference/nsdi12/nsdi12-final187.pdf#page=7) · Source checked 2026-12-15

## Result

A counter tracks the queue a slower output link would have accumulated. Signaling at that threshold leaves spare physical capacity for short traffic. In the two-flow experiment, stronger pacing lowered switch delay but also made packets wait longer before transmission. The two measurements can recommend different settings.

## Where to check

USENIX NSDI 2012, pp. 253–266. See §2.1 on PDF p. 3 for the virtual drain rate, then §§4.3–4.4, Figures 5 and 6 on PDF p. 7 for the effects on queueing and round-trip time.

## Application to ConsensusFast

Charge for waiting at the sender as well as service at the receiver. When considering a later hint, log the next critical message at both queues and the last required return. Extra space between two arrivals can consume the time available for the sender’s next vote.

## Limits of the comparison

The paper uses congestion feedback, switches and sustained flows. The local replay has finite messages and charged callbacks. A virtual link rate or a percentage of spare bandwidth cannot be read off a checkpoint margin.

## Questions using this paper

- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)
- [When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)
- [Who still benefits when the full vote is sent?](../leads/restoration-residual.md)

## Concepts

[Queue headroom](../concepts/queue-headroom.md) · [Input pacing](../concepts/input-pacing.md) · [Hint streams](../concepts/hint-streaming.md) · [Timing margin](../concepts/timing-margin.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
