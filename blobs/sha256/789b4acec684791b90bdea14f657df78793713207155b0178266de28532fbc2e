# How much can five reports say about six votes?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose a primary could return after receiving five of its six peers’ votes. A recovering party sees a different five reports. Which prior decisions remain possible? A direct advertisement from the primary changes the answer. A response that arrives after another party has already returned may still be essential to recovery.

The [report calculation](counts.md) isolates that question. It shows how to use a disagreement to justify waiting for an extra report, then exhibits a case where waiting can block forever. Four new readings and one earlier result help state the assumptions carefully.

<a name="delays"></a>
## Which two delays?

| Work | Fast execution or evidence | What the result tells us at seven participants |
| --- | --- | --- |
| [Kuznetsov, Tonkikh and Zhang, §4](https://arxiv.org/pdf/2102.12825#page=6) | Each member of a chosen fault set participates in round one and then stops. Every correct participant must decide within two delays in the required favorable executions. | With two possible Byzantine faults their size formula gives seven for one such stop and nine for two. Their construction uses signatures. |
| [Giridharan and colleagues, Definitions 2–4](https://drops.dagstuhl.de/storage/00lipics/lipics-vol397-disc2026/LIPIcs.DISC.2026.6/LIPIcs.DISC.2026.6.pdf#page=4) | After stabilization a correct client’s valid conflict-free command must reach execution at every correct replica in two delays. | Their deterministic replication task requires eleven replicas at two faults. Its proof relies on ordering commands that must both be executed. |
| [Kokoris-Kogias and Sonnino, Theorem 1](https://arxiv.org/pdf/2607.04789v1#page=5) | Matching fast votes and view-change reports use the same quorum size. Recovery must carry forward a digest exactly when its report count reaches a specified threshold. | The bound for this rule distinguishes Byzantine faults from additional crash-only faults. A participant silent in a performance test still belongs to the Byzantine budget for safety. |

The first result already appears in the library. The [definition on p. 6](https://arxiv.org/pdf/2102.12825#page=6) includes weak unanimity validity, immediate local computation and a particular delivery schedule. [Section 4.3](https://arxiv.org/pdf/2102.12825#page=9) explains why the influential-process argument survives restriction to crashes drawn from a fixed suspect pool of size at least 2t + 2. At t = 2 this permits a pool of six among seven. Exempting a single leader leaves the argument intact under those hypotheses. A family chosen separately for each proposed value needs a fresh analysis.

[Theorem 7 of the DISC paper](https://drops.dagstuhl.de/storage/00lipics/lipics-vol397-disc2026/LIPIcs.DISC.2026.6/LIPIcs.DISC.2026.6.pdf#page=12) also lets a faulty group send before it stops. Its central execution contains two competing commands. ConsensusFast chooses one value, and agreement compares honest returns even at different stages of a single execution. There is no requirement to order and eventually execute both commands. For [unanimous direct votes](submissions.md#s-5f1975e5) and [a group deciding during silence](submissions.md#s-82c90169), record who must return early and whether the missing sender already contributed an opening. A timed result about one sender or one input profile does not supply the universal fast executions in either theorem.

Orcaella motivates two distinct questions. How much evidence must survive if a prior decision occurred? How many reports can support a rival at the same time? Its recovery template uses a common threshold for collecting votes and reports. [Our finite exercise](counts.md) instead sets the counts separately and assumes each honest report preserves its earlier vote. The calculation is independent of the paper’s protocol.

<a name="validation"></a>
## Which meaning of validation?

[Cachin, Kursawe, Petzold and Shoup, §4.1](https://www.shoup.net/papers/ckps.pdf#page=27) ask whether a decision and its proof satisfy a common predicate. Their separate integrity clause refers to an execution where everyone follows the protocol. [Dumbo-MVBA, Algorithm 4, lines 5–12](https://opencryptology.org/2020/842/versions/20260428T172000Z.pdf#page=22) makes the distinction operational. The parties select a dispersal instance, agree whether to recover it and reconstruct its value. They still check a common predicate before output. Its [recovery guarantee](https://opencryptology.org/2020/842/versions/20260428T172000Z.pdf#page=14) explains what a lock establishes.

For [a group named before its value](submissions.md#s-28602efb) or [a deferred vote](submissions.md#s-505094bd), ask three separate questions.

1. **Where is the proposal?** [The abstract machine](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Spec/MVA.lean#L59-L77) can record proposals from Byzantine participants. Proving honest ownership would impose an extra condition. A proof still has to identify the actual proposal in the refined history.
2. **Who locally validated?** [Safety](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Requirements/Safety.lean#L8-L23) requires the returning honest party’s own validation by that point. Even a publicly checkable proof or an exact reconstruction may arrive earlier. There is no negligible-error allowance for agreement or validity.
3. **What makes waiting live?** Under [ValidationSpread](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Requirements/Inputs.lean#L8-L20), one honest proposal or validation eventually supplies validation to every honest party. If only Byzantine parties proposed a value and no honest party validated it, waiting solely for validation needs another justification. [Termination](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Requirements/Liveness.lean#L11-L19) asks for a finite horizon at each positive rational error tolerance along the specified fair traces, once all honest proposals have been made. It sets no universal two-delay deadline.

One practical test is to postpone a particular receiver’s validation past a peer’s return. Check whether fallback preserves that return. Then remove every honest source of validation and see whether the same code blocks forever. The [last two examples in the report calculation](counts.md#when-validation-can-be-delayed) show why uniqueness alone cannot discharge both obligations. See also [the two-flight comparison](two-flights.md#example), where the hidden participant is the one trying to return early.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
