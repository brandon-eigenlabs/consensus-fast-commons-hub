---
id: "omitted-peer-evidence"
title: "What evidence replaces the sixth peer’s response?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["banyan", "easy-proofs", "mergeable-executions", "velisarios"]
submissions: ["28602efb-5cf8-4227-88eb-7e34976bbb76", "3cefc635-3d84-4bc0-a678-08a70e1a6983", "5acab2a0-2cad-4bf6-a136-4f20b17ef478"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: negatives/predict-sixth.md }
---

# What evidence replaces the sixth peer’s response?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

A proposer and five peers supply six votes. Some fast paths succeed at that threshold because another observer can later verify a conflicting vote. A neutral report that precedes the proposal may carry less information.

## What to test

Fix the peer to be skipped and one prospective leader. Swap the leader’s proposal with one private validation in the peer’s otherwise unchanged list. Try to replay both own-value returns through one finite return by that peer. Identify the first packet, signature, oracle reply or order dependency that prevents either replay.

## What the evidence must show

If an earlier packet blocks the replay, derive its binding property in the actual model. If the peer’s independent behavior is unchanged, account for every causal path through the other responders and provide a supported continuation for each fault assignment.

## When to stop

Stop if the proposed replacement assumes a publicly verifiable vote that is unavailable to the observer, or a relay through another participant still depends on the skipped peer’s reception of an opening.

## Known limitations

- [One favorable prediction rarely covers all 21 runs](../negatives/predict-sixth.md)

## Related submissions

- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [5acab2a0 · Nominate early enough to reuse a short vote](../submissions/5acab2a0.md) · rejected

## Research to consult

- [Banyan: Fast Rotating Leader BFT](../papers.md#banyan) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/banyan.md) (2024)
- [Easy impossibility proofs for distributed consensus problems](../papers.md#easy-proofs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/easy-proofs.md) (1986)
- [All Byzantine Agreement Problems Are Expensive](../papers.md#mergeable-executions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/mergeable-executions.md) (2024)
- [Velisarios: Byzantine Fault-Tolerant Protocols Powered by Coq](../papers.md#velisarios) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/velisarios.md) (2018)

## Concepts

[Hidden proposal slot](../concepts/hidden-slot.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Merging executions](../concepts/execution-merging.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
