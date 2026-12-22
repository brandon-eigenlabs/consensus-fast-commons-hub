---
id: "external-validity"
title: "External validity"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["hash-ext", "vaba", "fin", "asynchronous-core-set", "validity-of-consensus", "reducer", "connected-consensus", "abel", "ocior", "prioritized", "network-agnostic-validity", "lifeline", "asymmetric-bosco", "fast-tendermint", "common-case", "ckps", "dumbo-mvba", "every-bit", "crusader-extension"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: two-waves.md }
  - { rel: related, target: submissions/8621379f.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/7f439355.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/20d24458.md }
  - { rel: related, target: submissions/19dc647e.md }
  - { rel: related, target: submissions/a7704e29.md }
  - { rel: related, target: submissions/fe1de47f.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/68086856.md }
  - { rel: related, target: submissions/5be852ee.md }
  - { rel: related, target: submissions/b8ab603b.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: motivates, target: leads/collision.md }
  - { rel: motivates, target: leads/priority-coverage.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: motivates, target: leads/hint-ambiguity.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
  - { rel: motivates, target: leads/fragment-origin.md }
  - { rel: related, target: negatives/spliced-source.md }
  - { rel: related, target: negatives/missing-validation.md }
  - { rel: related, target: negatives/fragments.md }
---

# External validity

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Before returning a value, the deciding honest node must have validated it locally. A Byzantine participant may propose an arbitrary value. Seeing a plausible short reference alone cannot meet that local condition. The fallback’s validation propagation assumption belongs to the progress proof.

## Check the assumption

Could a voter name a value it has yet to validate? What permits it to return that value later?

[Can five active participants decide after two message delays?](../two-waves.md)

## Questions to investigate

- [What does a two-byte rank erase?](../leads/collision.md)
- [When does a third sender help?](../leads/priority-coverage.md)
- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)
- [Can two full votes share a short representation?](../leads/hint-ambiguity.md)

[All related entries in the concept index](../concepts.md#external-validity)

## Counterexamples and limits

- [The only matching common vote can have no honest source](../negatives/spliced-source.md)
- [A unique possibility need not have an honest validator](../negatives/missing-validation.md)
- [One common coordinate cannot bind a line](../negatives/fragments.md)

## Submission studies

- [8621379f · Choose a supported value in round zero](../submissions/8621379f.md) · accepted
- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [7f439355 · Combine the first input with its sender’s early vote](../submissions/7f439355.md) · accepted
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted
- [20d24458 · Advertise a validated alternative during startup](../submissions/20d24458.md) · failed

[All related entries in the concept index](../concepts.md#external-validity)

## Papers

- [Efficient Signature-Free Validated Agreement](../papers.md#hash-ext) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/hash-ext.md) (2024)
- [Asymptotically Optimal Validated Asynchronous Byzantine Agreement](../papers.md#vaba) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/vaba.md) (2019)
- [FIN: Practical Signature-Free Asynchronous Common Subset in Constant Time](../papers.md#fin) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fin.md) (2023)
- [Asynchronous Agreement on a Core Set in Constant Expected Time and More Efficient Asynchronous VSS and MPC](../papers.md#asynchronous-core-set) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asynchronous-core-set.md) (2024)
- [On the Validity of Consensus](../papers.md#validity-of-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/validity-of-consensus.md) (2023)

[All related entries in the concept index](../concepts.md#external-validity)

## Nearby concepts

[Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Wire encoding](../concepts/wire-encoding.md) · [Confusability](../concepts/confusability.md) · [Adopting a preference](../concepts/adoption.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Eventual spread of validation](../concepts/validation-spread.md)
