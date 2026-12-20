---
id: "wait-for-validation"
title: "When can a party safely wait for validation of a recovered value?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["ckps", "dumbo-mvba", "vaba"]
submissions: ["8621379f-c4bc-4740-9041-2f25a1527ee2", "28602efb-5cf8-4227-88eb-7e34976bbb76", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: negatives/missing-validation.md }
---

# When can a party safely wait for validation of a recovered value?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

Recovery may identify a unique value before a particular receiver validates it. If only Byzantine participants proposed it and no honest participant validated it, the liveness assumptions do not force that event.

## What to test

Delay the last receiver’s validation while another honest participant returns the value. Then try the same recovery rule with a Byzantine proposal and no honest proposal or validation of that value. Identify the precise evidence that differs before waiting becomes mandatory.

## What the evidence must show

Prove proposal membership and local validation at each return. To justify a blocking wait, derive an honest proposal or validation from the actual messages, or prove another source of progress. When evidence is incomplete, check that any fallback preserves prior honest returns.

## When to stop

Stop if a local timeout is treated as permanent invalidity, a public predicate substitutes for the receiver’s validation, or one unverified relay is taken as evidence that an honest party validated.

## Known limitations

- [A unique possibility need not have an honest validator](../negatives/missing-validation.md)

## Related submissions

- [8621379f · Choose a supported value in round zero](../submissions/8621379f.md) · accepted
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Secure and Efficient Asynchronous Broadcast Protocols](../papers.md#ckps) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/ckps.md) (2001)
- [Dumbo-MVBA: Optimal Multi-Valued Validated Asynchronous Byzantine Agreement, Revisited](../papers.md#dumbo-mvba) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dumbo-mvba.md) (2020)
- [Asymptotically Optimal Validated Asynchronous Byzantine Agreement](../papers.md#vaba) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/vaba.md) (2019)

## Concepts

[Eventual spread of validation](../concepts/validation-spread.md) · [External validity](../concepts/external-validity.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Adopting a preference](../concepts/adoption.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Research question register](../data/leads.json)
