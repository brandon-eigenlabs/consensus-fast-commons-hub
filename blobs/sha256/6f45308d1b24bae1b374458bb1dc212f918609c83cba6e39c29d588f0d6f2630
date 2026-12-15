# Concept guide

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Follow a concept to its papers, case studies and experiments. A shared term connects two records for comparison. Only the explicit earlier-work links in [submission studies](submissions.md) assert influence. [Graph data](semantic-graph.jsonld) includes both kinds of relation.

[Asynchronous secret sharing](#secret-sharing) · [Common randomness](#common-coin) · [Cover gather](#cover-gather) · [Decision evidence](#quorum-certificates) · [External validity](#external-validity) · [Fallback and locks](#fallback) · [Hint streams](#hint-streaming) · [Information dispersal](#dispersal) · [Input pacing](#input-pacing) · [Leader election](#leader-election) · [Lean certificate and replay](#verification) · [Lower bounds](#lower-bounds) · [Optimistic decisions](#fast-path) · [Probabilistic liveness](#probabilistic-liveness) · [Progress estimation](#progress-estimation) · [Proposal ranking](#rank-ordering) · [Quorum intersection](#quorum-intersection) · [Reliable broadcast](#reliable-broadcast) · [Split-brain behavior](#split-brain) · [Wire encoding](#wire-encoding)

<a name="secret-sharing"></a>
## Asynchronous secret sharing

Dealing and reconstructing are different events. Moving the first earlier can overlap network work. Moving the second earlier can reveal a choice before a common set of candidates is fixed. ConsensusFast models ASKS as an ideal service.

Read · [Das 2024](papers.md#das-setup-free) · [Canetti 1993](papers.md#canetti-rabin) · [Shoup 2024](papers.md#shoup-smart-avss) · [Abraham 2024](papers.md#asynchronous-core-set) · [Shrestha 2025](papers.md#opt-rbc) · [Mizrahi 2026](papers.md#subcubic-coin)

Inspect · [`b2902204`](submissions.md#s-b2902204)

Test · [What work can precede reconstruction?](leads.md#delay-reveal)

Nearby · [Common randomness](#common-coin) · [Cover gather](#cover-gather)

<a name="common-coin"></a>
## Common randomness

A shared random choice can give participants a chance to converge despite adversarial scheduling. A proof must state who learns which outcome and when. If a random trial fails, safety must still hold. The challenge provides ideal secret sharing and hash interfaces, with no direct common-coin call.

Read · [Canetti 1993](papers.md#canetti-rabin) · [Freitas 2022](papers.md#approximate-coin) · [Cohen 2023](papers.md#oblivious-coin) · [Cachin 2021](papers.md#revisiting-binary-consensus) · [Duan 2023](papers.md#fin) · [Mizrahi 2026](papers.md#subcubic-coin) · [Komatovic 2026](papers.md#reducer)

Test · [What work can precede reconstruction?](leads.md#delay-reveal)

Nearby · [Asynchronous secret sharing](#secret-sharing) · [Probabilistic liveness](#probabilistic-liveness) · [Leader election](#leader-election)

<a name="cover-gather"></a>
## Cover gather

Obtaining intersecting information over candidate dealers can make a hidden ranking useful. The key proof question is whether an eligible candidate is guaranteed to be common to enough views before ranks are revealed.

Read · [Das 2024](papers.md#das-setup-free) · [Abraham 2024](papers.md#asynchronous-core-set)

Nearby · [Leader election](#leader-election) · [Asynchronous secret sharing](#secret-sharing) · [Quorum intersection](#quorum-intersection)

<a name="quorum-certificates"></a>
## Decision evidence

An authenticated inbox lets a recipient count distinct senders. Protocol-specific constraints tell it what their messages imply. Ordinary authenticated messages do not become transferable signatures. A compressed acknowledgment can depend on earlier local state.

Read · [Abraham 2019](papers.md#vaba)

Inspect · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`c5b58667`](submissions.md#s-c5b58667) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`3fda565a`](submissions.md#s-3fda565a) · [`799d28ca`](submissions.md#s-799d28ca)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge)

Nearby · [Quorum intersection](#quorum-intersection) · [External validity](#external-validity) · [Optimistic decisions](#fast-path)

<a name="external-validity"></a>
## External validity

Before returning a value, the deciding honest node must have validated it locally. A Byzantine participant may propose an arbitrary value. Seeing a plausible short reference alone cannot meet that local condition. The fallback’s validation propagation assumption belongs to the progress proof.

Read · [Civit 2024](papers.md#hash-ext) · [Abraham 2019](papers.md#vaba) · [Duan 2023](papers.md#fin) · [Abraham 2024](papers.md#asynchronous-core-set) · [Civit 2023](papers.md#validity-of-consensus) · [Komatovic 2026](papers.md#reducer)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`0b3c1c09`](submissions.md#s-0b3c1c09)

Test · [What does a two-byte rank erase?](leads.md#collision)

Nearby · [Probabilistic liveness](#probabilistic-liveness) · [Wire encoding](#wire-encoding)

<a name="fallback"></a>
## Fallback and locks

If optimistic voting stalls, participants move into a path with a general termination proof. A decision made by one honest node just before this transition constrains every outcome still possible after the transition. Test the case where only one receiver saw enough votes.

Read · [Das 2024](papers.md#das-setup-free) · [Canetti 1993](papers.md#canetti-rabin) · [Fischer 1985](papers.md#flp) · [Duan 2023](papers.md#fin) · [Bertrand 2019](papers.md#round-rigid-verification)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`3fda565a`](submissions.md#s-3fda565a)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge)

Nearby · [Optimistic decisions](#fast-path) · [Probabilistic liveness](#probabilistic-liveness) · [Decision evidence](#quorum-certificates)

<a name="hint-streaming"></a>
## Hint streams

A sender transmits likely candidates before its final row is ready. A short index later refers to the receiver’s copy of that stream. Count the cost of the hint, the index and any delay before the reference becomes usable. Provide an explicit rescue path for partial delivery.

Read · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Locher 2026](papers.md#locher-failure)

Inspect · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`6c890c93`](submissions.md#s-6c890c93) · [`63a94a20`](submissions.md#s-63a94a20) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`799d28ca`](submissions.md#s-799d28ca)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even) · [How much can a delayed close save?](leads.md#one-extra-event)

Nearby · [Wire encoding](#wire-encoding) · [Progress estimation](#progress-estimation)

<a name="dispersal"></a>
## Information dispersal

Send pieces first and retrieve a full value only when needed. The cost calculation must include the checks for consistency, retrieval messages and the sender failures the retrieval rule must tolerate. At 64 bytes the framing overhead alone can erase the gain.

Read · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Civit 2024](papers.md#hash-ext) · [Locher 2025](papers.md#locher-broadcast) · [Shrestha 2025](papers.md#opt-rbc) · [Komatovic 2026](papers.md#reducer)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even)

Nearby · [Reliable broadcast](#reliable-broadcast) · [Wire encoding](#wire-encoding) · [Hint streams](#hint-streaming)

<a name="input-pacing"></a>
## Input pacing

A sender can separate announcements by varying release work and frame length. Release work affects every destination, while a longer message also consumes service at each copy. Count both the delay and extra queue occupancy.

Inspect · [`f65a6a47`](submissions.md#s-f65a6a47) · [`6c890c93`](submissions.md#s-6c890c93) · [`63a94a20`](submissions.md#s-63a94a20) · [`c5b58667`](submissions.md#s-c5b58667) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a)

Test · [Can a local event release an already eligible row?](leads.md#quiet-check)

Nearby · [Progress estimation](#progress-estimation) · [Proposal ranking](#rank-ordering)

<a name="leader-election"></a>
## Leader election

A protocol can choose a candidate index by a random ranking. Agreement then needs a way to obtain and validate its associated value. A predictable ordering can help a fast path converge while supplying no probability bound against the scheduler.

Read · [Das 2024](papers.md#das-setup-free) · [Cohen 2023](papers.md#oblivious-coin) · [Abraham 2019](papers.md#vaba)

Nearby · [Common randomness](#common-coin) · [Proposal ranking](#rank-ordering) · [Cover gather](#cover-gather)

<a name="verification"></a>
## Lean certificate and replay

The verifier checks the required declarations, replays definitions and proofs, checks the certified protocol’s identity and audits the executable interface. The profile then measures a separate set of executions. Passing the first step alone gives no score.

Read · [Cachin 2021](papers.md#revisiting-binary-consensus) · [Bertrand 2019](papers.md#round-rigid-verification)

Inspect · [`20d24458`](submissions.md#s-20d24458) · [`663430bd`](submissions.md#s-663430bd) · [`6dcbb17a`](submissions.md#s-6dcbb17a)

Test · [Can a local event release an already eligible row?](leads.md#quiet-check)

Nearby · [Probabilistic liveness](#probabilistic-liveness) · [External validity](#external-validity)

<a name="lower-bounds"></a>
## Lower bounds

Before applying a bound, write down the task, synchrony, channel and fault assumptions, the success event and where the clock starts. Good-case broadcast latency, a logical termination horizon and weighted worst simulated commit latency have different quantifiers.

Read · [Fischer 1985](papers.md#flp) · [Abraham 2022](papers.md#abraham-ren-xiang) · [Civit 2023](papers.md#validity-of-consensus) · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Shrestha 2025](papers.md#opt-rbc) · [Polyanskii 2026](papers.md#paired-witness-broadcast)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) · [Does the broadcast optimism budget transfer?](leads.md#fast-rbc)

Nearby · [Reliable broadcast](#reliable-broadcast) · [Probabilistic liveness](#probabilistic-liveness)

<a name="fast-path"></a>
## Optimistic decisions

A short exchange can produce evidence of a decision before the general randomized protocol finishes. If messages arrive too late, the same state must still permit progress. Look separately at unanimous votes, row certificates and the transition to fallback.

Read · [Abraham 2022](papers.md#abraham-ren-xiang) · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Shrestha 2025](papers.md#opt-rbc) · [Polyanskii 2026](papers.md#paired-witness-broadcast)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`c5b58667`](submissions.md#s-c5b58667) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`3fda565a`](submissions.md#s-3fda565a)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) · [Can a local event release an already eligible row?](leads.md#quiet-check) · [Does the broadcast optimism budget transfer?](leads.md#fast-rbc)

Nearby · [Decision evidence](#quorum-certificates) · [Fallback and locks](#fallback) · [Split-brain behavior](#split-brain)

<a name="probabilistic-liveness"></a>
## Probabilistic liveness

For every positive rational error tolerance, the contract provides a finite logical horizon within which return probability reaches one minus that tolerance after honest proposals, under the stated fairness and propagation hypotheses. The horizon may depend on the execution and tolerance. A simulator timeout would answer a different question.

Read · [Fischer 1985](papers.md#flp) · [Freitas 2022](papers.md#approximate-coin) · [Shoup 2024](papers.md#shoup-smart-avss) · [Cohen 2023](papers.md#oblivious-coin) · [Cachin 2021](papers.md#revisiting-binary-consensus) · [Mizrahi 2026](papers.md#subcubic-coin) · [Bertrand 2019](papers.md#round-rigid-verification)

Inspect · [`b2902204`](submissions.md#s-b2902204) · [`53cca95d`](submissions.md#s-53cca95d)

Test · [What work can precede reconstruction?](leads.md#delay-reveal) · [How much can a delayed close save?](leads.md#one-extra-event)

Nearby · [Fallback and locks](#fallback) · [Common randomness](#common-coin) · [Lower bounds](#lower-bounds)

<a name="progress-estimation"></a>
## Progress estimation

A receiver can make a scheduling prediction from the messages already received. If a prediction is wrong the choice must still satisfy every local voting condition and leave fallback available. Inferring which benchmark case is running would violate the generality rule.

Read · [Locher 2026](papers.md#locher-failure)

Inspect · [`f65a6a47`](submissions.md#s-f65a6a47) · [`6c890c93`](submissions.md#s-6c890c93) · [`63a94a20`](submissions.md#s-63a94a20) · [`c5b58667`](submissions.md#s-c5b58667) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`3fda565a`](submissions.md#s-3fda565a)

Test · [Can a local event release an already eligible row?](leads.md#quiet-check)

Nearby · [Input pacing](#input-pacing) · [Optimistic decisions](#fast-path)

<a name="rank-ordering"></a>
## Proposal ranking

Order validated values under one total order and use full bytes to break short-key ties. A reversible rank may replace part of the wire value when the rest of the value is carried along. This deterministic key has a different job from a secret random rank.

Read · [Das 2024](papers.md#das-setup-free) · [Komatovic 2026](papers.md#reducer)

Inspect · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`9dbbeab7`](submissions.md#s-9dbbeab7)

Test · [What does a two-byte rank erase?](leads.md#collision)

Nearby · [Wire encoding](#wire-encoding) · [Leader election](#leader-election) · [Input pacing](#input-pacing)

<a name="quorum-intersection"></a>
## Quorum intersection

Two sets of five members from a seven-member committee share at least three members. At most two can be faulty. To turn that arithmetic into safety, the protocol must also prove which incompatible messages an honest member cannot send.

Read · [Bracha 1987](papers.md#bracha) · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Polyanskii 2026](papers.md#paired-witness-broadcast)

Inspect · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`799d28ca`](submissions.md#s-799d28ca)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge) · [Does the broadcast optimism budget transfer?](leads.md#fast-rbc)

Nearby · [Decision evidence](#quorum-certificates) · [Fallback and locks](#fallback)

<a name="reliable-broadcast"></a>
## Reliable broadcast

One designated sender tries to get a consistent payload to every honest participant. Totality links one honest delivery to eventual delivery by others. A broadcast subroutine can establish those facts about a sender while participants still disagree about which sender to select.

Read · [Bracha 1987](papers.md#bracha) · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Abraham 2022](papers.md#abraham-ren-xiang) · [Duan 2023](papers.md#fin) · [Locher 2025](papers.md#locher-broadcast) · [Locher 2026](papers.md#locher-failure) · [Shrestha 2025](papers.md#opt-rbc) · [Polyanskii 2026](papers.md#paired-witness-broadcast)

Inspect · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) · [Does the broadcast optimism budget transfer?](leads.md#fast-rbc)

Nearby · [Quorum intersection](#quorum-intersection) · [Lower bounds](#lower-bounds) · [Information dispersal](#dispersal)

<a name="split-brain"></a>
## Split-brain behavior

One scored adversary sends different views to different groups. The certificate covers arbitrary permitted Byzantine behavior even when that particular simulation succeeds quickly. An optimization must also respect the general-protocol rule.

Inspect · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`f65a6a47`](submissions.md#s-f65a6a47)

Nearby · [External validity](#external-validity) · [Optimistic decisions](#fast-path)

<a name="wire-encoding"></a>
## Wire encoding

A reversible representation can transmit fewer bytes or use shorter message tags. A lossy prefix can filter a candidate list. The two operations carry different evidence. When values collide, the receiver still needs a justified way to recover the intended bytes.

Read · [Civit 2024](papers.md#hash-ext) · [Locher 2025](papers.md#locher-broadcast)

Inspect · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`6c890c93`](submissions.md#s-6c890c93) · [`63a94a20`](submissions.md#s-63a94a20) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`799d28ca`](submissions.md#s-799d28ca)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even) · [How much can a delayed close save?](leads.md#one-extra-event) · [What does a two-byte rank erase?](leads.md#collision)

Nearby · [Hint streams](#hint-streaming) · [External validity](#external-validity) · [Proposal ranking](#rank-ordering)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
