---
id: "one-anchor"
title: "Which acknowledgment needs its exact roster?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["mysticeti", "atlas-fast"]
submissions: ["3cefc635-3d84-4bc0-a678-08a70e1a6983", "4629e43b-63c0-4669-bf3b-9926b899825b", "1f095b44-7c85-4c4a-8c7f-4e849db045ce", "e9199953-cf3f-41f7-ba0e-e76646a77a26"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/recovery-evidence.md }
---

# Which acknowledgment needs its exact roster?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

A receiver with four remote acknowledgments still has to bind a value before freezing its own state. At 3 the label from 4 may be enough. At 4 the label from 6 may be enough. The reason for each fallback is different.

## What to test

At 3 insist on 02356 from 4 and ignore only the label on 5’s reply. If 4 is faulty, try the designated vote of 3. At 4 insist on 02346 from 6 and ignore only the label on 5’s reply. Fault 3 and 6 together and check how 5’s report can still fit 03456. Then try 02356 at both anchors.

## What the evidence must show

Prove the existence of an ordinary witness for x at every genuine late signer, including when the only named sender is faulty. Show that a new certificate family cannot produce the same labels without that witness. Preserve the four distinct remote identities, the genuine local commitment and its later disclosure.

## When to stop

Stop if a genuine signer can name a different value under the same observations, the proof depends on a missing sender, or recovery admits five negatives after a genuine return.

## Related submissions

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted
- [e9199953 · Count Once](../submissions/e9199953.md) · rejected

## Research to consult

- [Mysticeti: Reaching the Latency Limits with Uncertified DAGs](../papers/mysticeti.md) (2025)
- [State-Machine Replication for Planet-Scale Systems](../papers/atlas-fast.md) (2020)

## Concepts

[What an earlier certificate proves](../concepts/indirect-certificate.md) · [Designated local voter](../concepts/designated-voter.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
