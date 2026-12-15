# Experiments worth running

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

These are experiments, with explicit ways to disprove their usefulness. A score from a model, a public run and an official result answer different questions. Every executable change still needs the full certificate, a frozen public evaluation and a review against the [rules](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/RULES.md).

[Can an early decision survive a partial view?](#commit-bridge) · [Does a shorter row justify a separate hint?](#hint-break-even) · [What work can precede reconstruction?](#delay-reveal) · [When can an optimistic broadcast result help?](#broadcast-transfer) · [How much can a delayed close save?](#one-extra-event) · [Can a local event release an already eligible row?](#quiet-check) · [What does a two-byte rank erase?](#collision) · [Does the broadcast optimism budget transfer?](#fast-rbc)

<a name="commit-bridge"></a>
## Can an early decision survive a partial view?

**Proof obligation** — A single receiver may decide while another receiver sees only fragments. Counting a sender once is necessary, yet the sender may be allowed to support different phases with different meanings.

**Experiment** — Enumerate pairs of size-five sender sets. Put both faulty identities in the intersection, delay one honest message to a second receiver and follow the fallback candidates still allowed. Specify the honest transition that excludes a conflicting value.

**Keep fixed** — Preserve local validation, distinct senders and the invariant linking an early commit to every later fallback choice.

**Stop if** one reachable honest state supports both a decided value and an incompatible fallback candidate.

[Bracha 1987](papers.md#bracha) · [Fischer et al. 1985](papers.md#flp) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169)

[Fallback](concepts.md#fallback) · [Quorum certificates](concepts.md#quorum-certificates) · [Quorum intersection](concepts.md#quorum-intersection)

<a name="hint-break-even"></a>
## Does a shorter row justify a separate hint?

**Testable** — The hint can arrive before the row and still delay another message. The fixed cost of handling one message can exceed the transmission cost saved by a short reference.

**Experiment** — Compare explicit rows, a single candidate batch, and incremental batches. Hold the value ordering constant. Measure the last honest commit in each fault pair, messages handled before it, bytes and stalled references. Include reversed, delayed and missing hint deliveries.

**Keep fixed** — Every decoded reference selects the intended value. A missing reference can be repaired by a full row or the general protocol.

**Stop if** the change lowers total bytes but increases the weighted maxima, or decoding depends on delivery order that the proof does not require.

[Cachin et al. 2005](papers.md#cachin-tessaro-avid) · [Civit et al. 2024](papers.md#hash-ext) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29)

[Dispersal](concepts.md#dispersal) · [Hint streaming](concepts.md#hint-streaming) · [Wire encoding](concepts.md#wire-encoding)

<a name="delay-reveal"></a>
## What work can precede reconstruction?

**Mechanism supported** — Starting a share earlier can overlap independent work. The same reasoning does not automatically apply to learning the random output.

**Experiment** — Draw the dependencies between dealer selection, share delivery, candidate availability and reconstruction. Move one independent action at a time. Compare statistical progress under delayed honest inputs as well as the public profile.

**Keep fixed** — Maintain the common-candidate argument before the adversary can use any revealed rank to change the eligible set.

**Stop if** the success argument depends on the scheduler keeping a revealed rank hidden or following a favorable delivery order.

[Das et al. 2024](papers.md#das-setup-free) · [Canetti et al. 1993](papers.md#canetti-rabin) · [Freitas et al. 2022](papers.md#approximate-coin) · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f)

[Common coin](concepts.md#common-coin) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Secret sharing](concepts.md#secret-sharing)

<a name="broadcast-transfer"></a>
## When can an optimistic broadcast result help?

**Open reduction** — A broadcast latency theorem counts delays to deliver one sender’s value. ConsensusFast has several possible senders and needs a single valid choice.

**Experiment** — For each proposed shortcut, identify the sender, delivery event and optimistic premise. Construct two executions where different senders satisfy that premise at different recipients. Show exactly where the competing choices are reconciled.

**Keep fixed** — A combined protocol must maintain agreement across sender instances and eventual progress through fallback under the frozen contract.

**Stop if** agreement requires a distinguished honest sender or a transferable signature that the contract does not supply.

[Abraham et al. 2022](papers.md#abraham-ren-xiang) · [Bracha 1987](papers.md#bracha) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5)

[Fast path](concepts.md#fast-path) · [Lower bounds](concepts.md#lower-bounds) · [Reliable broadcast](concepts.md#reliable-broadcast)

<a name="one-extra-event"></a>
## How much can a delayed close save?

**Exploratory model** — An empty closing hint still takes a message step. An early sender may be able to fold one additional value into the same batch. In the five-sender test the sign of the effect depends on how many validations remain.

**Experiment** — Compare the original policy to a one-event hold only for earlier three-batch roles that have already sent two batches. Test a stalled validator, long descending ranks, a late packet and competing senders. Separate this change from any new short code.

**Keep fixed** — Keep a decodable row available on demand. Keep the second self-delivery, exact prefix checks and an explicit repair message.

**Stop if** a row must wait for a validation that need never happen, or a saved byte costs a new step at the slowest receiver.

[Locher 2026](papers.md#locher-failure) · [Locher 2025](papers.md#locher-broadcast) · [`799d28ca`](submissions.md#s-799d28ca) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a)

[Hint streaming](concepts.md#hint-streaming) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Wire encoding](concepts.md#wire-encoding)

<a name="quiet-check"></a>
## Can a local event release an already eligible row?

**Candidate design** — A node may have a quorum of five validated inputs before the local hint that would release a row. One scheduled service opportunity could revisit that guard sooner. Additional work may instead compete with a useful input.

**Experiment** — Let the sender arm one callback before its first hint. Record the number of distinct inputs. Only an unchanged five-entry validated set can use the new trigger. Compare which cases actually change their last honest commit. Delay the callback indefinitely in the proof analysis and vary its relative order in the model.

**Keep fixed** — Require the existing readiness predicate. Neither the event nor its contents add a voter, certify a missing peer or prove elapsed network time. The general fallback must remain available.

**Stop if** a repeated packet can advance quorum, or a caller can arm unbounded requests. Reject an improvement to a local queue if the end-to-end score regresses consistently.

[Bertrand et al. 2019](papers.md#round-rigid-verification) · [Cachin et al. 2021](papers.md#revisiting-binary-consensus) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`6dcbb17a`](submissions.md#s-6dcbb17a)

[Fast path](concepts.md#fast-path) · [Input pacing](concepts.md#input-pacing) · [Progress estimation](concepts.md#progress-estimation) · [Verification](concepts.md#verification)

<a name="collision"></a>
## What does a two-byte rank erase?

**Codec test** — A rank derived from one varying word can have perfect separation while two coordinated changes cancel. Compact row filters can introduce distinct collisions of their own.

**Experiment** — Hold the prefix fixed and vary each aligned word, then change two positions together. Round-trip the entire byte string at odd and even lengths and send conflicting prefixes before delivering the full values.

**Keep fixed** — Full-byte equality decides identity. Transmit enough information to invert the first word and preserve an explicit encoding outside the short format.

**Stop if** one decoded vote or list can change its meaning when the matching hint arrives out of order.

[Civit et al. 2024](papers.md#hash-ext) · [Komatovic et al. 2026](papers.md#reducer) · [`63a94a20`](submissions.md#s-63a94a20) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`9dbbeab7`](submissions.md#s-9dbbeab7)

[External validity](concepts.md#external-validity) · [Rank ordering](concepts.md#rank-ordering) · [Wire encoding](concepts.md#wire-encoding)

<a name="fast-rbc"></a>
## Does the broadcast optimism budget transfer?

**Open proof question** — At seven nodes an honest broadcaster plus five behaving peers is stronger than an honest broadcaster with two arbitrary faulty peers. One-step differences in delivery bounds are easy to misattribute.

**Experiment** — Make a table of who is assumed responsive in each fast delivery proof. Replace each delivery event with the exact local state it would yield in multi-valued agreement. Test a delayed second sender and different first-delivery times.

**Keep fixed** — Separate honest-sender completion, delivery spread and agreement latency. Identify the distinct evidence that fixes one value across recipients.

**Stop if** a proof step assumes that every honest party first heard from the same designated sender.

[Shrestha et al. 2025](papers.md#opt-rbc) · [Polyanskii 2026](papers.md#paired-witness-broadcast) · [Kuznetsov et al. 2021](papers.md#fast-byzantine-consensus) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`3fda565a`](submissions.md#s-3fda565a)

[Fast path](concepts.md#fast-path) · [Lower bounds](concepts.md#lower-bounds) · [Quorum intersection](concepts.md#quorum-intersection) · [Reliable broadcast](concepts.md#reliable-broadcast)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
