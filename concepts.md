# Concept guide

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Follow a concept to its papers, case studies and experiments. A shared term connects two records for comparison. Only the explicit earlier-work links in [submission studies](submissions.md) assert influence. [Graph data](semantic-graph.jsonld) includes both kinds of relation.

[Asynchronous secret sharing](#secret-sharing) · [Common randomness](#common-coin) · [Cover gather](#cover-gather) · [Decision evidence](#quorum-certificates) · [External validity](#external-validity) · [Fallback and locks](#fallback) · [Hint streams](#hint-streaming) · [Information dispersal](#dispersal) · [Leader election](#leader-election) · [Lean certificate and replay](#verification) · [Lower bounds](#lower-bounds) · [Optimistic decisions](#fast-path) · [Probabilistic liveness](#probabilistic-liveness) · [Proposal ranking](#rank-ordering) · [Quorum intersection](#quorum-intersection) · [Reliable broadcast](#reliable-broadcast) · [Split-brain behavior](#split-brain) · [Wire encoding](#wire-encoding)

<a name="secret-sharing"></a>
## Asynchronous secret sharing

Dealing and reconstructing are different events. Moving the first earlier can overlap network work. Moving the second earlier can reveal a choice before a common set of candidates is fixed. ConsensusFast models ASKS as an ideal service.

Read · [Das 2024](papers.md#das-setup-free) · [Canetti 1993](papers.md#canetti-rabin)

Inspect · [`b2902204`](submissions.md#s-b2902204)

Test · [What work can precede reconstruction?](leads.md#delay-reveal)

Nearby · [Common randomness](#common-coin) · [Cover gather](#cover-gather)

<a name="common-coin"></a>
## Common randomness

A shared random choice can give participants a chance to converge despite adversarial scheduling. A proof must state who learns which outcome and when. If a random trial fails, safety must still hold. The challenge provides ideal secret sharing and hash interfaces, with no direct common-coin call.

Read · [Canetti 1993](papers.md#canetti-rabin) · [Freitas 2022](papers.md#approximate-coin)

Test · [What work can precede reconstruction?](leads.md#delay-reveal)

Nearby · [Asynchronous secret sharing](#secret-sharing) · [Probabilistic liveness](#probabilistic-liveness) · [Leader election](#leader-election)

<a name="cover-gather"></a>
## Cover gather

Obtaining intersecting information over candidate dealers can make a hidden ranking useful. The key proof question is whether an eligible candidate is guaranteed to be common to enough views before ranks are revealed.

Read · [Das 2024](papers.md#das-setup-free)

Nearby · [Leader election](#leader-election) · [Asynchronous secret sharing](#secret-sharing) · [Quorum intersection](#quorum-intersection)

<a name="quorum-certificates"></a>
## Decision evidence

An authenticated inbox lets a recipient count distinct senders. Protocol-specific constraints tell it what their messages imply. Ordinary authenticated messages do not become transferable signatures. A compressed acknowledgment can depend on earlier local state.

Inspect · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge)

Nearby · [Quorum intersection](#quorum-intersection) · [External validity](#external-validity) · [Optimistic decisions](#fast-path)

<a name="external-validity"></a>
## External validity

Before returning a value, the deciding honest node must have validated it locally. A Byzantine participant may propose an arbitrary value. Seeing a plausible short reference alone cannot meet that local condition. The fallback’s validation propagation assumption belongs to the progress proof.

Read · [Civit 2024](papers.md#hash-ext)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29)

Nearby · [Probabilistic liveness](#probabilistic-liveness) · [Wire encoding](#wire-encoding)

<a name="fallback"></a>
## Fallback and locks

If optimistic voting stalls, participants move into a path with a general termination proof. A decision made by one honest node just before this transition constrains every outcome still possible after the transition. Test the case where only one receiver saw enough votes.

Read · [Das 2024](papers.md#das-setup-free) · [Canetti 1993](papers.md#canetti-rabin) · [Fischer 1985](papers.md#flp)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge)

Nearby · [Optimistic decisions](#fast-path) · [Probabilistic liveness](#probabilistic-liveness) · [Decision evidence](#quorum-certificates)

<a name="hint-streaming"></a>
## Hint streams

A sender transmits likely candidates before its final row is ready. A short index later refers to the receiver’s copy of that stream. Count the cost of the hint, the index and any delay before the reference becomes usable. Provide an explicit rescue path for partial delivery.

Read · [Cachin 2005](papers.md#cachin-tessaro-avid)

Inspect · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even)

Nearby · [Wire encoding](#wire-encoding)

<a name="dispersal"></a>
## Information dispersal

Send pieces first and retrieve a full value only when needed. The cost calculation must include the checks for consistency, retrieval messages and the sender failures the retrieval rule must tolerate. At 64 bytes the framing overhead alone can erase the gain.

Read · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Civit 2024](papers.md#hash-ext)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even)

Nearby · [Reliable broadcast](#reliable-broadcast) · [Wire encoding](#wire-encoding) · [Hint streams](#hint-streaming)

<a name="leader-election"></a>
## Leader election

A protocol can choose a candidate index by a random ranking. Agreement then needs a way to obtain and validate its associated value. A predictable ordering can help a fast path converge while supplying no probability bound against the scheduler.

Read · [Das 2024](papers.md#das-setup-free)

Nearby · [Common randomness](#common-coin) · [Proposal ranking](#rank-ordering) · [Cover gather](#cover-gather)

<a name="verification"></a>
## Lean certificate and replay

The verifier checks the required declarations, replays definitions and proofs, checks the certified protocol’s identity and audits the executable interface. The profile then measures a separate set of executions. Passing the first step alone gives no score.

Inspect · [`20d24458`](submissions.md#s-20d24458)

Nearby · [Probabilistic liveness](#probabilistic-liveness) · [External validity](#external-validity)

<a name="lower-bounds"></a>
## Lower bounds

Before applying a bound, write down the task, synchrony, channel and fault assumptions, the success event and where the clock starts. Good-case broadcast latency, a logical termination horizon and weighted worst simulated commit latency have different quantifiers.

Read · [Fischer 1985](papers.md#flp) · [Abraham 2022](papers.md#abraham-ren-xiang)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer)

Nearby · [Reliable broadcast](#reliable-broadcast) · [Probabilistic liveness](#probabilistic-liveness)

<a name="fast-path"></a>
## Optimistic decisions

A short exchange can produce evidence of a decision before the general randomized protocol finishes. If messages arrive too late, the same state must still permit progress. Look separately at unanimous votes, row certificates and the transition to fallback.

Read · [Abraham 2022](papers.md#abraham-ren-xiang)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer)

Nearby · [Decision evidence](#quorum-certificates) · [Fallback and locks](#fallback) · [Split-brain behavior](#split-brain)

<a name="probabilistic-liveness"></a>
## Probabilistic liveness

For every positive rational error tolerance, the contract provides a finite logical horizon within which return probability reaches one minus that tolerance after honest proposals, under the stated fairness and propagation hypotheses. The horizon may depend on the execution and tolerance. A simulator timeout would answer a different question.

Read · [Fischer 1985](papers.md#flp) · [Freitas 2022](papers.md#approximate-coin)

Inspect · [`b2902204`](submissions.md#s-b2902204) · [`53cca95d`](submissions.md#s-53cca95d)

Test · [What work can precede reconstruction?](leads.md#delay-reveal)

Nearby · [Fallback and locks](#fallback) · [Common randomness](#common-coin) · [Lower bounds](#lower-bounds)

<a name="rank-ordering"></a>
## Proposal ranking

Order validated values under one total order and use full bytes to break short-key ties. A reversible rank may replace part of the wire value when the rest of the value is carried along. This deterministic key has a different job from a secret random rank.

Read · [Das 2024](papers.md#das-setup-free)

Nearby · [Wire encoding](#wire-encoding) · [Leader election](#leader-election)

<a name="quorum-intersection"></a>
## Quorum intersection

Two sets of five members from a seven-member committee share at least three members. At most two can be faulty. To turn that arithmetic into safety, the protocol must also prove which incompatible messages an honest member cannot send.

Read · [Bracha 1987](papers.md#bracha)

Inspect · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge)

Nearby · [Decision evidence](#quorum-certificates) · [Fallback and locks](#fallback)

<a name="reliable-broadcast"></a>
## Reliable broadcast

One designated sender tries to get a consistent payload to every honest participant. Totality links one honest delivery to eventual delivery by others. A broadcast subroutine can establish those facts about a sender while participants still disagree about which sender to select.

Read · [Bracha 1987](papers.md#bracha) · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Abraham 2022](papers.md#abraham-ren-xiang)

Inspect · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer)

Nearby · [Quorum intersection](#quorum-intersection) · [Lower bounds](#lower-bounds) · [Information dispersal](#dispersal)

<a name="split-brain"></a>
## Split-brain behavior

One scored adversary sends different views to different groups. The certificate covers arbitrary permitted Byzantine behavior even when that particular simulation succeeds quickly. An optimization must also respect the general-protocol rule.

Inspect · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29)

Nearby · [External validity](#external-validity) · [Optimistic decisions](#fast-path)

<a name="wire-encoding"></a>
## Wire encoding

A reversible representation can transmit fewer bytes or use shorter message tags. A lossy prefix can filter a candidate list. The two operations carry different evidence. When values collide, the receiver still needs a justified way to recover the intended bytes.

Read · [Civit 2024](papers.md#hash-ext)

Inspect · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even)

Nearby · [Hint streams](#hint-streaming) · [External validity](#external-validity) · [Proposal ranking](#rank-ordering)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
