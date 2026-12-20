---
id: "feedback-prefetch"
title: "Feedback Directed Prefetching: Improving the Performance and Bandwidth-Efficiency of Hardware Prefetchers"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: motivates, target: leads/restored-index.md }
  - { rel: motivates, target: leads/ninth-position.md }
---

# Feedback Directed Prefetching: Improving the Performance and Bandwidth-Efficiency of Hardware Prefetchers

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Santhosh Srinath, Onur Mutlu, Hyesoon Kim, Yale N. Patt · 2007 · IEEE HPCA 2007

[Primary source](https://hps.ece.utexas.edu/pub/srinath_hpca07.pdf#page=3) · [DOI 10.1109/HPCA.2007.346185](https://doi.org/10.1109/HPCA.2007.346185) · Source checked 2026-12-15

## Result

A prefetched block can eventually be useful yet arrive after demand. The paper counts useful prefetches among requests sent and late prefetches among useful ones. It also tracks extra demand misses caused by displaced data.

## Where to check

Proceedings, pp. 63–74. In the authors’ copy see §§2.2.1–2.2.3 and 3.1.2 on PDF p. 3, then the feedback choices in §3.3 on pp. 5–6.

## Application to ConsensusFast

For each hint batch, count the entries sent, which ones a later vote actually names, and which named entries were complete at the first attempted use. Keep the cost of delaying unrelated callbacks in a separate counter.

## Limits of the comparison

The original counters concern cache lines and memory requests. A later hint may remain usable indefinitely or be ignored. A queued callback and an evicted cache line impose different costs, and neither count establishes faster agreement.

## Questions using this paper

- [What can a receiver use when a restoration overtakes its hint?](../leads/restored-index.md)
- [When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Concepts

[Prefetch timeliness](../concepts/prefetch-timeliness.md) · [Hint streams](../concepts/hint-streaming.md) · [Queue headroom](../concepts/queue-headroom.md) · [Order of local events](../concepts/event-order.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
