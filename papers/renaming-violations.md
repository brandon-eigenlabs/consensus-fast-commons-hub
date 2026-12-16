---
id: "renaming-violations"
title: "On Reducing Linearizability to State Reachability"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/value-renaming.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: motivates, target: leads/two-interpretations.md }
---

# On Reducing Linearizability to State Reachability

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ahmed Bouajjani, Michael Emmi, Constantin Enea, Jad Hamza · 2018 · Information and Computation 261

[Primary source](https://www.lix.polytechnique.fr/~cenea/papers/icalp2015-journal.pdf#page=20) · [DOI 10.1016/j.ic.2018.02.014](https://doi.org/10.1016/j.ic.2018.02.014) · Source checked 2026-12-15

## Result

For the queue rule that matches enqueues to dequeues, the proof distinguishes three ways a small history can fail. A missing enqueue or a repeated dequeue needs one distinguished value. Reversing queue order needs two. Each construction maps the remaining values to a common spare label.

## Where to check

Information and Computation 261, pp. 383–400. In the linked author manuscript see §2, Definition 6 on PDF p. 5, then §6.1, Lemma 12 and Figure 2 on PDF pp. 20–21. The reverse direction on p. 21 chooses the renaming.

## Application to ConsensusFast

Choose the rival value first. If it equals the advertised backup, change only the endorser whose genuine vote is known to differ from that backup. Otherwise the proof can merge backup positives into the target while retaining every rival positive. Check the relevant roster after each change.

## Limits of the comparison

The paper assumes data independence and uses a single function on values throughout an execution. Sender-specific maps on abstract vote facts need their own proofs for marks, row exclusions, origin and rival certificates. They provide no general reduction of the executable protocol to three values.

## Questions using this paper

- [Can two incomplete rosters exclude every rival?](../leads/two-interpretations.md)

## Concepts

[Value renaming](../concepts/value-renaming.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Lean certificate and replay](../concepts/verification.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
