---
id: "side-information"
title: "Side information"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["zero-error-side", "index-coding", "coded-index", "optimal-exchange", "early-exchange", "promise-equality", "finite-lossless", "bottom-k", "border", "rank-majorization", "correlated-selection", "informed-marking", "instantaneous-coding", "instant-decode", "sensor-ambiguity", "byzantine-functions"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: side-information.md }
  - { rel: related, target: submissions/53cca95d.md }
  - { rel: related, target: submissions/a7704e29.md }
  - { rel: related, target: submissions/0c7db132.md }
  - { rel: related, target: submissions/30d31164.md }
  - { rel: related, target: submissions/d197dff8.md }
  - { rel: related, target: submissions/1ced3b11.md }
  - { rel: related, target: submissions/597055b7.md }
  - { rel: related, target: submissions/d63ef864.md }
  - { rel: related, target: submissions/2b99c208.md }
  - { rel: related, target: submissions/b8016cc3.md }
  - { rel: related, target: submissions/5acab2a0.md }
  - { rel: related, target: submissions/b77fe264.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/document-exchange.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: related, target: concepts/rank-conditioning.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/distributed-knowledge.md }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: related, target: concepts/robust-decoding.md }
  - { rel: motivates, target: leads/hint-ambiguity.md }
  - { rel: motivates, target: leads/row-distance.md }
  - { rel: motivates, target: leads/last-hint.md }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: motivates, target: leads/diverse-predictions.md }
  - { rel: motivates, target: leads/fragment-origin.md }
  - { rel: related, target: negatives/spliced-source.md }
  - { rel: related, target: negatives/overlapping-predictions.md }
  - { rel: related, target: negatives/binding.md }
---

# Side information

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Facts a decoder already has when it receives a message. A single byte may identify an entire value if both ends agree on a table. In an asynchronous protocol, identify the sender, the instance and which entries have actually arrived at this receiver.

## Check the assumption

Could the primary resolve a promise that another receiver still cannot interpret?

[When does a short reference identify a vote?](../side-information.md)

## Questions to investigate

- [Can two full votes share a short representation?](../leads/hint-ambiguity.md)
- [Can a small difference between sets still need a large edit sketch?](../leads/row-distance.md)
- [Can another batch speed up the last vote?](../leads/last-hint.md)
- [When can one byte bind a vote?](../leads/final-code.md)

[All related entries in the concept index](../concepts.md#side-information)

## Counterexamples and limits

- [The only matching common vote can have no honest source](../negatives/spliced-source.md)
- [The number of correct predictions does not determine coverage](../negatives/overlapping-predictions.md)
- [One final byte cannot identify every fresh value](../negatives/binding.md)

## Submission studies

- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [0c7db132 · Move a late value into an existing broadcast](../submissions/0c7db132.md) · accepted
- [30d31164 · Skip a nomination that already has a short reference](../submissions/30d31164.md) · accepted
- [d197dff8 · Keep exact hints while staggering the last batch](../submissions/d197dff8.md) · rejected

[All related entries in the concept index](../concepts.md#side-information)

## Papers

- [On Zero-Error Source Coding With Decoder Side Information](../papers.md#zero-error-side) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/zero-error-side.md) (2003)
- [Index Coding With Side Information](../papers.md#index-coding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/index-coding.md) (2011)
- [Index Coding With Coded Side-Information](../papers.md#coded-index) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/coded-index.md) (2015)
- [Optimal Document Exchange and New Codes for Insertions and Deletions](../papers.md#optimal-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/optimal-exchange.md) (2019)
- [Efficient Deterministic Single Round Document Exchange for Edit Distance](../papers.md#early-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/early-exchange.md) (2015)

[All related entries in the concept index](../concepts.md#side-information)

## Nearby concepts

[Confusability](../concepts/confusability.md) · [Document exchange](../concepts/document-exchange.md) · [Hint streams](../concepts/hint-streaming.md) · [Local knowledge](../concepts/local-knowledge.md) · [Wire encoding](../concepts/wire-encoding.md) · [Binding a vote](../concepts/binding.md) · [Covering design](../concepts/covering-design.md) · [Conditioning on the competing rank](../concepts/rank-conditioning.md) · [Hidden proposal slot](../concepts/hidden-slot.md) · [A label with one possible source value](../concepts/singleton-preimage.md) · [Context synchronization](../concepts/context-synchronization.md) · [Distributed knowledge](../concepts/distributed-knowledge.md) · [Instant decoding](../concepts/instant-decoding.md) · [Decoding with conflicting senders](../concepts/robust-decoding.md)
