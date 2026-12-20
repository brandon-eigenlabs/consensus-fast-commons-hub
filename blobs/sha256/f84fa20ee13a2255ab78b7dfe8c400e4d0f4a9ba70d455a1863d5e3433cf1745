---
id: "homa"
title: "Homa: A Receiver-Driven Low-Latency Transport Protocol Using Network Priorities"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/preemption-lag.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: motivates, target: leads/callback-crossover.md }
---

# Homa: A Receiver-Driven Low-Latency Transport Protocol Using Network Priorities

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Behnam Montazeri, Yilong Li, Mohammad Alizadeh, John Ousterhout · 2018 · ACM SIGCOMM 2018

[Primary source](https://people.csail.mit.edu/alizadeh/papers/homa-sigcomm18.pdf#page=6) · [DOI 10.1145/3230543.3230564](https://doi.org/10.1145/3230543.3230564) · Source checked 2026-12-15

## Result

After an initial portion, Homa uses receiver grants for more data. An urgent message can get through initially, yet its later packets can wait behind older traffic when both use the same priority. The receiver tries to leave higher scheduled priorities available for a new urgent message.

## Where to check

Proceedings, pp. 221–235. See the sender and receiver rules in §§3.2–3.4 on PDF pp. 5–6. Figure 5 on p. 6 shows the buffered packets that delay preemption.

## Application to ConsensusFast

Track a needed endorsement past its upload. Even after a sender gives it a head start, another packet may already occupy a receiver queue. Identify whether the wait is at the link or in a callback that has started.

## Limits of the comparison

Homa relies on receiver-selected packet priorities and network support. A sender in the challenge can change its own release time. It cannot assign another sender’s priority or interrupt a running handler.

## Questions using this paper

- [How much spacing actually reverses a pair of replies?](../leads/callback-crossover.md)

## Concepts

[Preemption lag](../concepts/preemption-lag.md) · [Incast](../concepts/incast.md) · [Queue headroom](../concepts/queue-headroom.md) · [Order of local events](../concepts/event-order.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
