---
id: "limited-exchange"
title: "Optimal simultaneous Byzantine Agreement, common knowledge and limited information exchange"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/decision-dependent-communication.md }
  - { rel: motivates, target: leads/send-after-return.md }
---

# Optimal simultaneous Byzantine Agreement, common knowledge and limited information exchange

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ron van der Meyden · 2026 · Distributed Computing 39(3), article 21

[Primary source](https://link.springer.com/content/pdf/10.1007/s00446-026-00514-1.pdf#page=18) · [DOI 10.1007/s00446-026-00514-1](https://doi.org/10.1007/s00446-026-00514-1) · Source checked 2026-12-15

## Result

In a synchronous example with four agents and up to three agents with sending omissions, a deciding agent sends only a heartbeat. When agent 1 instead waits and shares what it knows about faults, the sole nonfaulty agent decides in round 3. With the earlier decision at 1, the nonfaulty agent decides later.

## Where to check

Distributed Computing 39(3), article 21. See Definitions 1 and 2 on p. 14, Theorems 15 and 18 on pp. 15 and 17, the §8 counterexample on pp. 18–21 and the discussion on p. 23.

## Application to ConsensusFast

Delay one receiver until another has returned. Identify the exact transition that still transmits the full state a slower participant needs. When comparing protocols, check how the early return changes what other participants can learn.

## Limits of the comparison

The example bounds faulty agents and restricts them to sending omissions. It concerns simultaneous decisions and assumes predictable actions even by faulty agents. Its ordering of decision times gives no latency theorem for asynchronous Byzantine consensus.

## Questions using this paper

- [Which disclosures can a slower participant still obtain after a fast return?](../leads/send-after-return.md)

## Concepts

[Order of local events](../concepts/event-order.md) · [Local knowledge](../concepts/local-knowledge.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Network assumptions](../concepts/network-assumptions.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [How a decision changes later messages](../concepts/decision-dependent-communication.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
