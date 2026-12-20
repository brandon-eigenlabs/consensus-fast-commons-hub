---
id: "send-after-return"
title: "Which disclosures can a slower participant still obtain after a fast return?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["limited-exchange", "knowledge-programs", "bythos", "eventual-knowledge"]
submissions: ["505094bd-b3fb-4253-8398-f8b06f015c7c", "36d15460-c822-41a4-a07a-3b23262b03d1", "3cefc635-3d84-4bc0-a678-08a70e1a6983", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/decision-dependent-communication.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: negatives/uncorrected-switch.md }
---

# Which disclosures can a slower participant still obtain after a fast return?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

A receiver can count an earlier positive after a full disclosure rules out a later switch. If an early return suppresses that disclosure, a slower receiver can lose support even when every message already sent is eventually delivered.

## What to test

Let the two faulty parties stop. Delay one honest participant’s recovery until a peer has returned on a shortcut. Track which transition can still send the peer’s complete state. Now replace that transition by a heartbeat and check the evidence required for an open candidate.

## What the evidence must show

For each honest participant needed in the recovery argument, establish that a committed state or a definitive absence of commitment reaches the slower participant under the actual progress premises. If fewer replies suffice, exhibit an alternative set with the same guarantee.

## When to stop

Stop if the argument uses a message that no honest transition still owes, relies on an omission fault behaving predictably under Byzantine faults, or treats a missing disclosure as evidence of no commitment.

## Known limitations

- [An old vote may outlive a fast return](../negatives/uncorrected-switch.md)

## Related submissions

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted

## Research to consult

- [Optimal simultaneous Byzantine Agreement, common knowledge and limited information exchange](../papers.md#limited-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/limited-exchange.md) (2026)
- [Knowledge-Based Programs](../papers.md#knowledge-programs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/knowledge-programs.md) (1997)
- [Compositional Verification of Composite Byzantine Protocols](../papers.md#bythos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bythos.md) (2024)
- [A Characterization of Eventual Byzantine Agreement](../papers.md#eventual-knowledge) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/eventual-knowledge.md) (2001)

## Concepts

[How a decision changes later messages](../concepts/decision-dependent-communication.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Order of local events](../concepts/event-order.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Research question register](../data/leads.json)
