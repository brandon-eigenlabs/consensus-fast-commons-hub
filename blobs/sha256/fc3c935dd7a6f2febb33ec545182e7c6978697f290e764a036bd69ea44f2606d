# Experiments worth running

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

These are experiments, with explicit ways to disprove their usefulness. A score from a model, a public run and an official result answer different questions. Every executable change still needs the full certificate, a frozen public evaluation and a review against the [rules](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/RULES.md).

[Can an early decision survive a partial view?](#commit-bridge) · [Does a shorter row justify a separate hint?](#hint-break-even) · [What work can precede reconstruction?](#delay-reveal) · [When can an optimistic broadcast result help?](#broadcast-transfer)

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

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
