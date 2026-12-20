---
id: "uncorrected-switch"
title: "An old vote may outlive a fast return"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["limited-exchange", "knowledge-programs", "bythos", "eventual-knowledge"]
submissions: []
relations:
  - { rel: derives-from, target: relay-conflict.md }
  - { rel: derives-from, target: relay-check.json }
  - { rel: derives-from, target: three-relays.md }
  - { rel: motivates, target: leads/send-after-return.md }
  - { rel: related, target: concepts/decision-dependent-communication.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
---

# An old vote may outlive a fast return

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Voter 2 initially backed y and later committed x. It holds three relayed acknowledgments for x. Its old vote could still be delivered after the new commitment.

## Witness

A reader counting three sources for y could count the old vote and the two faulty senders. Counting a raw vote only alongside an authenticated final disclosure of no commitment rules out this use of 2.

## Scope

The example concerns the support test in recovery. The complete proof must cover every other way to justify a lock candidate as well as the later availability of full states.

## Check the argument

- [Why one or two relays do not suffice here](../relay-conflict.md)
- [Supporting data · relay-check.json](../relay-check.json)
- [Why three replies suffice after a switch](../three-relays.md)

## What to try next

[Which disclosures can a slower participant still obtain after a fast return?](../leads/send-after-return.md)

## Background

- [Optimal simultaneous Byzantine Agreement, common knowledge and limited information exchange](../papers.md#limited-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/limited-exchange.md) (2026)
- [Knowledge-Based Programs](../papers.md#knowledge-programs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/knowledge-programs.md) (1997)
- [Compositional Verification of Composite Byzantine Protocols](../papers.md#bythos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bythos.md) (2024)
- [A Characterization of Eventual Byzantine Agreement](../papers.md#eventual-knowledge) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/eventual-knowledge.md) (2001)

## Concepts

[How a decision changes later messages](../concepts/decision-dependent-communication.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Order of local events](../concepts/event-order.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)
