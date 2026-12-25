# Experiments worth running

**Closed on 25 December 2026 at 01:00 UTC.** Use these results for reproduction and further research. [Check the promoted source and the tied result](frontier-now.md) before choosing a baseline.

[Individual questions](leads/README.md) · [Counterexamples and tests](negatives/README.md)

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

These are experiments, with explicit ways to disprove their usefulness. A score from a model, a public run and an official result answer different questions. Every executable change still needs the full certificate, a frozen public evaluation and a review against the [rules](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/RULES.md).

[Can an early decision survive a partial view?](#commit-bridge) · [Does a shorter row justify a separate hint?](#hint-break-even) · [What work can precede reconstruction?](#delay-reveal) · [When can an optimistic broadcast result help?](#broadcast-transfer) · [How much can a delayed close save?](#one-extra-event) · [Can a local event release an already eligible row?](#quiet-check) · [What does a two-byte rank erase?](#collision) · [Does the broadcast optimism budget transfer?](#fast-rbc) · [Can an incremental sender mask preserve every certificate choice?](#sender-mask) · [Would retaining an unresolved nomination save a full vote?](#pending-nomination) · [At which event does a single recovery value become inevitable?](#binding-prefix) · [Does a pacing rule still recover if useful arrival orders disappear?](#pace-counterfactual) · [How much queue variation can a priority vote tolerate?](#trailer-window) · [Can a revocable preference speed up a binding vote?](#provisional-recovery) · [Which events can a local checkpoint order?](#callback-order) · [When does a third sender help?](#priority-coverage) · [When does sending a flexible report early pay for its extra byte?](#roster-release) · [How many correct coordinates must two receivers share?](#coordinate-binding) · [When does a coded broadcast reduce the last receiver’s delay?](#coded-cost) · [How much of a two-wave decision is fixed by three initial histories?](#two-waves) · [Can a receiver finish without a third message from one active sender?](#last-sender) · [Which earlier receipt changes the slowest receiver?](#queue-depth) · [Can the explicit roster itself select a safe family?](#family-tag) · [Does recovery actually need the same honest witness?](#triple-view) · [When does concentrating the short role help?](#concentration) · [Can two advertisements stay in the same order under a larger shift?](#first-offset) · [What does a reply still permit its sender to do?](#frozen-cut) · [Can a reply exclude a rival without hearing the last voter?](#backup-missing) · [Can two full votes share a short representation?](#hint-ambiguity) · [Can a small difference between sets still need a large edit sketch?](#row-distance) · [Can one remote observer return with only four confirmations?](#four-replies) · [Can another batch speed up the last vote?](#last-hint) · [When does a lower mean hide more slow cases?](#paired-tail) · [Which contested votes are worth delaying?](#useful-traffic) · [Which receiver can use a relay that is one report short?](#relay-target) · [Can one positive voter combine reports from two different groups?](#row-combination) · [When can a backup voter acknowledge a different proposal?](#switch-witness) · [Can a sample guide timing without weakening the agreement test?](#sampling-guard) · [Which participant actually sets the time of the last return?](#delivery-gap) · [When can one byte bind a vote?](#final-code) · [Who supplies the missing bytes after a return?](#after-output) · [Can two faster hint schedules slow each other down?](#hint-coupling) · [Can two possible fault sets cover the common witnesses?](#two-histories) · [What makes an omitted vote recoverable?](#symbolic-vote) · [Is one early report more useful than two?](#two-early-rows) · [Which additional roster can a row safely name?](#shared-row-budget) · [What does a short acknowledgment certify after a switch?](#switch-ack-binding) · [When can silence stand in for a neutral report?](#neutral-versus-absent) · [Can a pledge replace one reply without binding an honest voter twice?](#skip-handler) · [Can the missing reply hide a chain of earlier endorsements?](#missing-chain) · [Which order changes actually move the last decision?](#launch-margin) · [Can a mixed vote set justify a permanent refusal?](#two-receivers) · [Which request must precede the first honest cancellation relay?](#cancel-relay) · [What must a switching voter remember about its first vote?](#retain-first) · [When can a report of silence help cancel a value?](#missing-voter) · [What if the deferred voter heard another primary advertisement?](#known-outside) · [Can a short vote count without the receiver checking the advertised value?](#binding-symbol) · [Can one report help three groups and supply a third origin?](#three-groups) · [What can a local commitment establish when the last five acknowledgments arrive?](#local-commit) · [What does requiring the same five senders rule out?](#exact-ack-group) · [Which event could let 6 distinguish the two histories?](#observer-replay) · [Can a late vote enable a return after recovery has begun?](#late-positive) · [Can a vote rule out a second shared report?](#guarded-reuse) · [Does saving a byte now make an explicit vote arrive too late?](#restore-price) · [When is it worth replacing a triangle with a star?](#replacement-families) · [Which missing participant gets priority?](#guard-order) · [Which participant can rely on its own vote?](#local-signer) · [Which earlier voters must a second local voter retain?](#ordered-local-voters) · [Which packet arrived before the acknowledgment?](#vote-before-receipt) · [Can different priority orders cover more possible winners?](#diverse-predictions) · [What evidence replaces the sixth peer’s response?](#omitted-peer-evidence) · [Can five reports preserve a decision made from six votes?](#recover-six-from-five) · [When can a party safely wait for validation of a recovered value?](#wait-for-validation) · [Can a single target finish after two exchanges if two other parties withhold?](#silent-witness) · [Must a receiver identify the honest relay?](#identify-relay) · [Which disclosures can a slower participant still obtain after a fast return?](#send-after-return) · [When do two matching fragments rule out a common dissenting vote?](#fragment-agreement) · [How many matching labels force an honest sender to have voted for x?](#fragment-origin) · [Can an earlier or later hint change which value a reference means?](#context-order) · [Which sender benefits from the shortest representation?](#usable-vote) · [When can a shorter vote delay agreement?](#packet-order) · [How much can a higher win count hide?](#rare-losses) · [When does a different mix of timing errors reverse the ranking?](#sensitivity-mixture) · [Who still benefits when the full vote is sent?](#restoration-residual) · [Can two incomplete rosters exclude every rival?](#two-interpretations) · [What can a disagreement prove when only two supporters remain?](#one-more-backer) · [Which facts survive when a sender’s private view is hidden?](#pooled-receipts) · [What can a receiver use when a restoration overtakes its hint?](#restored-index) · [When does keeping position 17 early justify deferring position 9?](#ninth-position) · [How much spacing actually reverses a pair of replies?](#callback-crossover) · [Which orders can the membership test safely forget?](#checkpoint-order) · [Can any two symbolic reports exclude a second answer?](#third-symbol) · [Can one recovery return be replayed on both sides?](#middle-branch) · [Can two recipients clear their options separately?](#two-options) · [What survives an acknowledgment delivered out of order?](#late-upgrade) · [Which acknowledgment needs its exact roster?](#one-anchor) · [Can changing one byte help a receiver that lacks a vote?](#last-receiver)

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

<a name="sender-mask"></a>
## Can an incremental sender mask preserve every certificate choice?

**Equivalence test** — A receiver may already have a positive vote when it records a row from the same faulty source. A count of three votes and two rows covers anywhere from three to five senders.

**Experiment** — For a fixed roster of five, pair every three-voter set with every two-row set. Compare a mask of distinct senders with the list implementation after each arrival. Then vary the roster, prefix role, local sender and candidate. Compare the selected ballot as well as the Boolean guard.

**Keep fixed** — Preserve the roster-specific checks, one contribution per sender to coverage, eligible row content and the original order when more than one target qualifies. A mask indexes evidence. The receiver still checks the evidence itself.

**Stop if** two histories that share a cache entry admit different ballots, or maintaining the cache costs more than the saved scans.

[Bertrand et al. 2026](papers.md#finite-counter-verification) · [Abraham et al. 2024](papers.md#crusader-rounds) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`663430bd`](submissions.md#s-663430bd) · [`6dcbb17a`](submissions.md#s-6dcbb17a)

[Quorum certificates](concepts.md#quorum-certificates) · [Quorum intersection](concepts.md#quorum-intersection) · [Verification](concepts.md#verification)

<a name="pending-nomination"></a>
## Would retaining an unresolved nomination save a full vote?

**Receiver experiment** — An indexed nomination needs an earlier hint. A later empty vote needs that nomination. If either dependency arrives late, a receiver can miss a compact vote and wait for the full resend.

**Experiment** — Compare four receiver policies that keep neither, either or both pending references for one eligible sender. Exercise all orders of a hint, an indexed nomination and an empty vote. Add a full resend, a repeated index, conflicting values and an absent hint. Count votes resolved before repair, memory held and the last honest commit.

**Keep fixed** — Anchor each pending reference to the original sender and exact index. Preserve the first recorded vote, keep the full resend available and check that a late resolution preserves the sender’s nomination and vote invariants. Bound pending state even when a sender never completes.

**Stop if** an ambiguous dependency supplies a vote, pending work can block recovery, or no reordered dependency occurs before a measured bottleneck.

[Attiya et al. 2026](papers.md#supported-broadcast) · [Abraham et al. 2025](papers.md#graded-dispersal) · [Abraham et al. 2025](papers.md#abel) · [`53cca95d`](submissions.md#s-53cca95d) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`3fda565a`](submissions.md#s-3fda565a)

[Fallback](concepts.md#fallback) · [Hint streaming](concepts.md#hint-streaming) · [Verification](concepts.md#verification) · [Wire encoding](concepts.md#wire-encoding)

<a name="binding-prefix"></a>
## At which event does a single recovery value become inevitable?

**Proof question** — Two complete histories can each satisfy agreement yet choose different values after exactly the same early events. An optimization that treats that earlier state as binding must rule out the second continuation.

**Experiment** — Save a global execution prefix at the first local ballot, the first group decision and the first validated return. At each cut, keep all hidden sender state fixed. Branch only on legal later deliveries, faulty actions and still-unrevealed choices. Search for two continuations yielding different honest returns.

**Keep fixed** — State precisely which proposed action needs binding. For that action, prove one candidate survives every continuation or retain the slower recovery rule. Prove progress separately under each fair continuation.

**Stop if** two continuations of the same prefix lead to different return values at a point the change treats as binding.

[Abraham et al. 2022](papers.md#binding-crusader) · [Attiya et al. 2024](papers.md#connected-consensus) · [Abraham et al. 2024](papers.md#crusader-rounds) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`0b3c1c09`](submissions.md#s-0b3c1c09)

[Fallback](concepts.md#fallback) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Quorum certificates](concepts.md#quorum-certificates) · [Split brain](concepts.md#split-brain)

<a name="pace-counterfactual"></a>
## Does a pacing rule still recover if useful arrival orders disappear?

**Scheduling test** — A progress estimate can often identify when the minimum has probably arrived. A proof that relies on the next helpful order recurring needs a probability law for delivery.

**Experiment** — Fix proposal bytes and the permitted random choices for paired finite prefixes. Keep the earliest low-ranked advertisement just outside the observer’s decision window in one prefix. Deliver it first in the other. Complete both fairly and compare nominations, local locks, delayed validations and time to recovery. Repeat across receiver positions.

**Keep fixed** — Keep the scheduling estimate out of the evidence for agreement and the probability source for liveness. Derive a fresh progress bound for every allowed schedule if the optimization changes recovery.

**Stop if** the proof assumes that an enabled link will win a delivery lottery, or a permitted arrival order leaves the recovery path permanently disabled.

[Danezis et al. 2025](papers.md#random-asynchrony) · [Bertrand et al. 2019](papers.md#round-rigid-verification) · [Abraham et al. 2022](papers.md#binding-crusader) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`36130759`](submissions.md#s-36130759) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`3fda565a`](submissions.md#s-3fda565a)

[Fallback](concepts.md#fallback) · [Input pacing](concepts.md#input-pacing) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Progress estimation](concepts.md#progress-estimation)

<a name="trailer-window"></a>
## How much queue variation can a priority vote tolerate?

**Timing experiment** — A shorter opening frame can move a trailing vote ahead of a local checkpoint after five copies. Shortening it further can put the vote ahead even after six copies. Either crossover can change which proposal an honest receiver prefers.

**Experiment** — Hold other protocol choices fixed. For each receiver, measure when the validated opening, the trailing message and the local hint are processed. Vary frame length, independent release delays and one competing frame. Record both signed margins, divergent early votes, recovery frequency and the maximum last honest commit by behavior.

**Keep fixed** — Use local events only for scheduling. Prove every selected sender belongs to the locally validated input set. Keep the quorum, lock and recovery arguments valid when the intended event order never occurs.

**Stop if** a faster median hides a slower behavior maximum, or a proposal is treated as widely delivered solely from a local ordering observation.

[Danezis et al. 2025](papers.md#random-asynchrony) · [Attiya et al. 2024](papers.md#connected-consensus) · [`7f439355`](submissions.md#s-7f439355) · [`6bf452f6`](submissions.md#s-6bf452f6) · [`28c427b2`](submissions.md#s-28c427b2) · [`ee64fa09`](submissions.md#s-ee64fa09) · [`68086856`](submissions.md#s-68086856)

[Fallback](concepts.md#fallback) · [Fast path](concepts.md#fast-path) · [Input pacing](concepts.md#input-pacing) · [Progress estimation](concepts.md#progress-estimation) · [Timing margin](concepts.md#timing-margin)

<a name="provisional-recovery"></a>
## Can a revocable preference speed up a binding vote?

**Partial proof for a fixed primary** — A receiver might save one handler by using a provisional endorsement. A change of preference then leaves different evidence at the receiver and at the endorsing participant.

**Experiment** — Replay the example in the recovery study. Keep the endorsement, actual vote, group state and candidate as four separate facts. Vary which participant can decide, which senders a weak quorum can count, and whether the original endorser may stay silent.

**Keep fixed** — Show that every possible early return excludes every different honest candidate. Give a separate termination argument for an honest endorser whose vote never reaches a particular recipient before recovery starts.

**Stop if** a conflicting candidate remains possible, or the change requires a later message from a possibly silent sender.

[Abraham et al. 2017](papers.md#revisiting-recovery) · [Abraham et al. 2018](papers.md#thelma) · [Gelashvili et al. 2022](papers.md#ditto) · [Attiya et al. 2024](papers.md#connected-consensus) · [Kotla et al. 2009](papers.md#zyzzyva) · [Gupta et al. 2021](papers.md#proof-of-execution) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`82c90169`](submissions.md#s-82c90169) · [`dd0de7e3`](submissions.md#s-dd0de7e3)

[Fallback](concepts.md#fallback) · [Fast path](concepts.md#fast-path) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence) · [Speculative replies](concepts.md#speculative-replies)

<a name="callback-order"></a>
## Which events can a local checkpoint order?

**Timing test** — The order in which a node receives two events can differ from the order in which it processes them. The distinction matters if one of them is meant to end a waiting period.

**Experiment** — Start with several pending validations, enqueue one authenticated message and then one local callback. Compare a physical self-message against a callback at the same trigger. Record queue insertions, processing order, the chosen proposal and the time of the last honest decision.

**Keep fixed** — A control event may change when a node looks for evidence. It must not contribute a sender to a quorum. Check that recovery still runs if the checkpoint arrives before every useful packet.

**Stop if** the wait no longer distinguishes which earlier messages have been handled, or requires a primitive to produce output outside its contract.

[Huang et al. 2025](papers.md#chitu) · [Qiu et al. 2026](papers.md#suredistrib) · [Danezis et al. 2025](papers.md#random-asynchrony) · [`28c427b2`](submissions.md#s-28c427b2) · [`68086856`](submissions.md#s-68086856) · [`5be852ee`](submissions.md#s-5be852ee) · [`dd0de7e3`](submissions.md#s-dd0de7e3)

[Event order](concepts.md#event-order) · [Input pacing](concepts.md#input-pacing) · [Progress estimation](concepts.md#progress-estimation) · [Timing margin](concepts.md#timing-margin)

<a name="priority-coverage"></a>
## When does a third sender help?

**Communication experiment** — Three distinct advertisers include an honest one in a seven-member committee with two faults. This observation alone cannot say what two receivers see in common.

**Experiment** — Compare a fixed third advertiser to a third choice selected by prior evidence. Vary which two senders are silent and vary the order of local validations independently. Measure how often a proposed value reaches enough receivers to shorten the final vote.

**Keep fixed** — Show that an honest observer never adopts an unvalidated value and that recovery works even if the selected advertisements reach disjoint groups first.

**Stop if** the selection needs a trusted committee signal, or more coverage saves bytes without improving the worst completion.

[Sony et al. 2024](papers.md#prioritized) · [Chen 2024](papers.md#ocior) · [Das et al. 2024](papers.md#das-setup-free) · [`ee64fa09`](submissions.md#s-ee64fa09) · [`68086856`](submissions.md#s-68086856) · [`5be852ee`](submissions.md#s-5be852ee) · [`dd0de7e3`](submissions.md#s-dd0de7e3)

[External validity](concepts.md#external-validity) · [Fallback](concepts.md#fallback) · [Input pacing](concepts.md#input-pacing) · [Leader election](concepts.md#leader-election)

<a name="roster-release"></a>
## When does sending a flexible report early pay for its extra byte?

**Paired protocol experiment** — An explicit group number costs a byte but may let a sender release its report while waiting for a trailing advertisement. A later receiver might use a different eligible group.

**Experiment** — Test a fixed group and a family with identical packet lengths. Then delay the flexible report until the fixed report could have been sent. Repeat with and without the group number. Check every pair of permitted interpretations and every placement of both faults.

**Keep fixed** — Prove that the reporting identity is counted once, that every competing interpretation shares enough other honest evidence and that the full recovery path needs no cooperation from that reporter.

**Stop if** either interpretation can leave conflicting values open in recovery, or all timing gains disappear with the same message lengths.

[Erdős et al. 1961](papers.md#erdos-ko-rado) · [Malkhi et al. 1998](papers.md#byzantine-quorums) · [Abraham et al. 2017](papers.md#revisiting-recovery) · [`48487466`](submissions.md#s-48487466) · [`113c5b72`](submissions.md#s-113c5b72) · [`45176d76`](submissions.md#s-45176d76) · [`a9f60be6`](submissions.md#s-a9f60be6) · [`69b6e091`](submissions.md#s-69b6e091) · [`d22f3555`](submissions.md#s-d22f3555) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`7a2ce48d`](submissions.md#s-7a2ce48d)

[Intersecting families](concepts.md#intersecting-families) · [Quorum certificates](concepts.md#quorum-certificates) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="coordinate-binding"></a>
## How many correct coordinates must two receivers share?

**Counterexample and proof obligation** — A pair of five-person groups may share only one honest participant. A single symbol from a code of dimension two can agree with two different values.

**Experiment** — Start with degree-one polynomials. Check the two candidate groups against every pair of faults. Then replace one coded report by a whole-value commitment. Repeat against a decision followed by delayed recovery, including an omitted coordinator.

**Keep fixed** — Require consistency of the value under every permitted decoding, local validation at return and a way for all honest participants to obtain the needed data.

**Stop if** two receivers can credit the same honest symbol for incompatible values, or recovering the whole value requires a faulty sender.

[Reed et al. 1960](papers.md#reed-solomon) · [Chen 2021](papers.md#cool) · [Abraham et al. 2025](papers.md#graded-dispersal) · [Chen 2024](papers.md#ociorcool) · [Chen 2025](papers.md#ocioracool) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`fe1de47f`](submissions.md#s-fe1de47f)

[Dispersal](concepts.md#dispersal) · [Erasure coding](concepts.md#erasure-coding) · [External validity](concepts.md#external-validity) · [Quorum intersection](concepts.md#quorum-intersection)

<a name="coded-cost"></a>
## When does a coded broadcast reduce the last receiver’s delay?

**Measurement design** — A shorter fragment can cost more than a full proposal if it requires another packet, a recovery request or extra work at the last receiver.

**Experiment** — Measure full proposals, coded transfers and exact references with equal validation orders. Vary the payload in a separate model and retain the published 64-byte profile for the controlled comparison. Record wire bytes and handler counts through recovery, including failed proposals.

**Keep fixed** — Apply the same validity, fault and delivery requirements to every method. Report full agreement and progress separately from single-source broadcast.

**Stop if** a broadcast result relies on a weaker delivery guarantee or the additional exchanges erase the gain at the last honest receiver.

[Alhaddad et al. 2022](papers.md#balanced-brb) · [Albouy et al. 2023](papers.md#modular-brb) · [Wang et al. 2026](papers.md#coded-brb-benchmark) · [Locher 2026](papers.md#locher-failure) · [`53cca95d`](submissions.md#s-53cca95d) · [`799d28ca`](submissions.md#s-799d28ca) · [`597055b7`](submissions.md#s-597055b7)

[Erasure coding](concepts.md#erasure-coding) · [Reliable broadcast](concepts.md#reliable-broadcast) · [Timing margin](concepts.md#timing-margin) · [Wire encoding](concepts.md#wire-encoding)

<a name="two-waves"></a>
## How much of a two-wave decision is fixed by three initial histories?

**Conditional argument** — The same active five can see two different late validation lists. If three initial behaviors stay fixed, an observer recovering in a third execution may connect both fast decisions.

**Experiment** — List what each participant knew before its first remote delivery. Change an input outside a fixed triple, couple the visible choices and check whether both fast transcripts can still share the returning observer. Repeat for all ten triples.

**Keep fixed** — Construct supported finite traces for both safety comparisons. Supply a fair continuation and a positive-probability return in the middle execution. Account for all callbacks, including ideal primitives.

**Stop if** a non-replayable oracle observation or dependency on an earlier response invalidates the proposed coupling.

[Dutta et al. 2005](papers.md#dgv-best-case) · [Martin et al. 2006](papers.md#fab-paxos) · [Kuznetsov et al. 2021](papers.md#fast-byzantine-consensus) · [Constantinescu et al. 2025](papers.md#network-agnostic-validity) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd)

[Communication depth](concepts.md#communication-depth) · [Indistinguishability](concepts.md#indistinguishability) · [Lower bounds](concepts.md#lower-bounds) · [Message adversary](concepts.md#message-adversary) · [Recovery evidence](concepts.md#recovery-evidence) · [Silence](concepts.md#silence)

<a name="last-sender"></a>
## Can a receiver finish without a third message from one active sender?

**Counterfactual test** — Eliminating one incoming packet can change what a remote participant can ever learn about the decision. A message carrying the missing information under another name still has a causal cost.

**Experiment** — Compare two active groups of five that share a receiver and two other parties. Trace all dependencies of the receiver’s return. Vary the two nonshared inputs and replace the missing sender with one outside the first group.

**Keep fixed** — If the two results may differ, locate the delivery, authentication guarantee or oracle outcome that breaks the replay. Show that every new fast return is respected by later fallback.

**Stop if** identical recovery histories permit different fast values or the alternative group must wait an extra network delay on a required case.

[Abraham et al. 2021](papers.md#authenticated-good-case) · [Shrestha et al. 2026](papers.md#hydrangea) · [Yu et al. 2026](papers.md#hydrozoan) · [Song et al. 2008](papers.md#bosco) · [`82c90169`](submissions.md#s-82c90169) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`dd0de7e3`](submissions.md#s-dd0de7e3)

[Communication depth](concepts.md#communication-depth) · [Fast path](concepts.md#fast-path) · [Indistinguishability](concepts.md#indistinguishability) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="queue-depth"></a>
## Which earlier receipt changes the slowest receiver?

**Measurement design** — Two paths with equal communication depth can have different costs. A short row can occupy the handler that would otherwise process the decisive vote.

**Experiment** — Mark the enqueue and service order at every required receiver. Hold the senders and candidate values fixed, then move one row, one hint and one vote separately. Report how many individual times improve and whether each maximum moves.

**Keep fixed** — Keep the same voting and recovery conditions. Check local and hosted outcomes separately and keep paired comparisons for ties and regressions.

**Stop if** the apparent saving depends on one favorable tie order or changes the underlying completion condition.

[Song et al. 2008](papers.md#bosco) · [Locher 2026](papers.md#locher-failure) · [Wang et al. 2026](papers.md#coded-brb-benchmark) · [`ee5b274f`](submissions.md#s-ee5b274f) · [`bbbde05c`](submissions.md#s-bbbde05c) · [`c5810572`](submissions.md#s-c5810572) · [`597055b7`](submissions.md#s-597055b7)

[Causal paths](concepts.md#causal-paths) · [Communication depth](concepts.md#communication-depth) · [Event order](concepts.md#event-order) · [Hint streaming](concepts.md#hint-streaming) · [Timing margin](concepts.md#timing-margin)

<a name="family-tag"></a>
## Can the explicit roster itself select a safe family?

**Implemented in Multi** — Multi uses the original report to choose a family and verifies every pair. Can a different reporter cover a disjoint collection of rosters?

**Experiment** — Let the original named group select a family. Require both the original and proposed groups to be members. Enumerate every pair of possible targets after deleting the reporter. Track that same original report in the state invariant and test conflicting packets from a faulty reporter.

**Keep fixed** — Each honest contribution has a single origin. The proof must handle the case where different receivers see different faulty reports.

**Stop if** an honest sender can be reinterpreted through two unrelated families, or the family can remove the last honest witness.

[Erdős et al. 1961](papers.md#erdos-ko-rado) · [Alpos et al. 2024](papers.md#asymmetric-trust) · [Malkhi et al. 2019](papers.md#flexible-bft) · [`48487466`](submissions.md#s-48487466) · [`69b6e091`](submissions.md#s-69b6e091) · [`28602efb`](submissions.md#s-28602efb) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Intersecting families](concepts.md#intersecting-families) · [Quorum certificates](concepts.md#quorum-certificates) · [Quorum families](concepts.md#quorum-families) · [Verification](concepts.md#verification)

<a name="triple-view"></a>
## Does recovery actually need the same honest witness?

**Proof obligation** — Three five-member groups can share just one participant. A recovery proof that implicitly assumes this participant is honest leaves a gap.

**Experiment** — For each recovery view, list two rival earlier decisions that fit the authenticated messages. A pair of different honest witnesses may suffice if a proved invariant ties their contributions together. Construct a decision table and prove that one of the rivals is impossible.

**Keep fixed** — Allow a Byzantine sender to equivocate. Exclude a possibility only using evidence that is irrevocable for an honest node.

**Stop if** a single valid view admits two executions that force incompatible returns.

[Howard et al. 2017](papers.md#flexible-paxos) · [Howard et al. 2021](papers.md#fast-flexible) · [Howard et al. 2022](papers.md#relaxed-paxos) · [Abraham et al. 2018](papers.md#thelma) · [`45176d76`](submissions.md#s-45176d76) · [`28602efb`](submissions.md#s-28602efb) · [`5f1975e5`](submissions.md#s-5f1975e5)

[Indistinguishability](concepts.md#indistinguishability) · [Quorum families](concepts.md#quorum-families) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="concentration"></a>
## When does concentrating the short role help?

**Measurement** — The last receiver may spend more time waiting for a long row than sending its own short one. Its frequency of membership alone does not reveal which delay dominates.

**Experiment** — Use the same family sizes and rotate the designated reporter with an agreed public permutation. Measure the largest inclusion probability, per-sender bytes, queue completion and maximum decision time separately. Compare fixed roles and rotated roles on the same synthetic samples.

**Keep fixed** — Use a common permutation known before any messages. Preserve authentication, role agreement, the fallback path and the original failure budget.

**Stop if** the change improves only average load while consistently delaying the last decision.

[Naor et al. 1998](papers.md#quorum-load) · [Malkhi et al. 2000](papers.md#masking-load) · [Malkhi et al. 1998](papers.md#byzantine-quorums) · [`14cb3cd2`](submissions.md#s-14cb3cd2) · [`28602efb`](submissions.md#s-28602efb) · [`48487466`](submissions.md#s-48487466)

[Event order](concepts.md#event-order) · [Quorum families](concepts.md#quorum-families) · [Quorum load](concepts.md#quorum-load) · [Wire encoding](concepts.md#wire-encoding)

<a name="first-offset"></a>
## Can two advertisements stay in the same order under a larger shift?

**Measurement** — A one-microsecond gap can reverse at opposite offsets of 501 ns. A larger separation may delay a vote elsewhere.

**Experiment** — Shift each physical sender, then each link separately. Recheck the order at receivers on both sides of each sender. Compare the worst decision, early vote splits and any change to hint delivery.

**Keep fixed** — Keep every membership and validity check. Use ordinary charged messages and callbacks. Vary visibility without telling the protocol who can see each sender.

**Stop if** the extra spacing consistently lengthens the limiting queue or moves the reversal to a different pair.

[Golan Gueta et al. 2019](papers.md#sbft) · [Dufay et al. 2026](papers.md#adaptive-mvba) · [`7a2ce48d`](submissions.md#s-7a2ce48d) · [`d197dff8`](submissions.md#s-d197dff8) · [`28602efb`](submissions.md#s-28602efb) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Event order](concepts.md#event-order) · [Hint streaming](concepts.md#hint-streaming) · [Input pacing](concepts.md#input-pacing) · [Timing margin](concepts.md#timing-margin)

<a name="frozen-cut"></a>
## What does a reply still permit its sender to do?

**Integration question** — The selector for one early primary assumes each honest disclosure contains everything the sender can use later. Sending a new authorization after closing that record breaks the premise.

**Experiment** — Add a transition that freezes the record before disclosure. Trace a late vote, fallback activation and a missing validation in either order. Prove the record available to recovery covers every way that sender can still help a direct decision.

**Keep fixed** — Authenticate each report, preserve the ordinary fallback predicate, and include all fast return branches in the proof.

**Stop if** a later commitment requires a fact the disclosed record omitted, or every honest cut can remain blocked on a faulty sender.

[Castro et al. 2002](papers.md#pbft-recovery) · [Kang et al. 2025](papers.md#hotstuff-one) · [Gupta et al. 2021](papers.md#proof-of-execution) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Local knowledge](concepts.md#local-knowledge) · [Recovery evidence](concepts.md#recovery-evidence) · [Speculative replies](concepts.md#speculative-replies) · [Verification](concepts.md#verification)

<a name="backup-missing"></a>
## Can a reply exclude a rival without hearing the last voter?

**Conditional counterexample** — A backup may see four early reports and just an advertisement from the fifth participant. The latter could still vote for a delayed primary in another execution.

**Experiment** — Write the set of events each report depends on. Hold the advertising history fixed and change the missing ballot. Replay the disputed histories at an observer who did not receive either fast decision.

**Keep fixed** — Allow two arbitrary Byzantine identities and preserve the separate unanimous rule. Check the same authenticated local histories through the delayed observer’s finite return.

**Stop if** the delayed observer sees the same transcript under both forced results.

[Halpern et al. 2001](papers.md#eventual-knowledge) · [Kuznets et al. 2019](papers.md#reliable-cone) · [Schlögl et al. 2023](papers.md#disjoint-belief) · [Abraham et al. 2017](papers.md#revisiting-recovery) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`7a2ce48d`](submissions.md#s-7a2ce48d) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Causal paths](concepts.md#causal-paths) · [Indistinguishability](concepts.md#indistinguishability) · [Local knowledge](concepts.md#local-knowledge) · [Quorum intersection](concepts.md#quorum-intersection) · [Speculative replies](concepts.md#speculative-replies)

<a name="hint-ambiguity"></a>
## Can two full votes share a short representation?

**Worked example** — A receiver can have a different set or order of validated values. A reference can still be unambiguous if it addresses a stable entry in the sender’s own stream.

**Experiment** — Choose two 64-byte values with the same leading bytes. Reverse their order at one receiver and deliver a vote before its referenced hint at another. Record which vote is recoverable and when.

**Keep fixed** — Every successful resolution by an honest sender and an honest receiver must preserve the required meaning. Provide a path to progress when an entry never arrives.

**Stop if** the same authenticated prefix and code can stand for two different votes, or the only progress path requires a faulty sender to reveal a withheld hint.

[Koulgi et al. 2003](papers.md#zero-error-side) · [Bar-Yossef et al. 2011](papers.md#index-coding) · [Lee et al. 2015](papers.md#coded-index) · [`fe1de47f`](submissions.md#s-fe1de47f) · [`a7704e29`](submissions.md#s-a7704e29) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`d197dff8`](submissions.md#s-d197dff8)

[Confusability](concepts.md#confusability) · [External validity](concepts.md#external-validity) · [Local knowledge](concepts.md#local-knowledge) · [Side information](concepts.md#side-information)

<a name="row-distance"></a>
## Can a small difference between sets still need a large edit sketch?

**Measurement** — Two reporters can know the same entries in opposite orders. A summary for similar strings needs a defined serialization and a usable bound on distance.

**Experiment** — Start with the same five values in reverse arrival order. Compare the edit distances before and after canonical sorting. Add an entry that changes rank and charge for the base identifier, the sketch and any recovery attempt.

**Keep fixed** — Require exact validation for reconstructed full entries and fallback when the decoder lacks the promised base.

**Stop if** the lightest representation that preserves progress is larger or reaches the last voter later than direct transmission.

[Belazzougui 2015](papers.md#early-exchange) · [Cheng et al. 2018](papers.md#deterministic-sketch) · [Haeupler 2019](papers.md#optimal-exchange) · [`d63ef864`](submissions.md#s-d63ef864) · [`b8016cc3`](submissions.md#s-b8016cc3) · [`2b99c208`](submissions.md#s-2b99c208)

[Document exchange](concepts.md#document-exchange) · [Rank ordering](concepts.md#rank-ordering) · [Side information](concepts.md#side-information) · [Wire encoding](concepts.md#wire-encoding)

<a name="four-replies"></a>
## Can one remote observer return with only four confirmations?

**Conditional counterexample** — Dropping one third-wave message can leave two early decisions compatible with the same history at a delayed participant. A single observer needs a recovery argument too.

**Experiment** — Fix a five-member group S and omitted participant d. Enumerate the other groups of size five that exclude d. Vary the inputs outside the common first-wave history and look for incompatible forced decisions.

**Keep fixed** — State the exact dependency of each confirmation and how oracle responses and fair continuations are coupled. Preserve agreement with the unanimous branch.

**Stop if** all six ordinary groups have the stated three-wave guarantee on arbitrary fresh inputs and the omitted sender supplies no equivalent evidence.

[Halpern et al. 2001](papers.md#eventual-knowledge) · [Kuznets et al. 2019](papers.md#reliable-cone) · [Schlögl et al. 2023](papers.md#disjoint-belief) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Indistinguishability](concepts.md#indistinguishability) · [Local knowledge](concepts.md#local-knowledge) · [Recovery evidence](concepts.md#recovery-evidence) · [Speculative replies](concepts.md#speculative-replies)

<a name="last-hint"></a>
## Can another batch speed up the last vote?

**Experiment** — A fourth hint batch can lift coverage while adding an event at every recipient. Which effect changes the fifth acknowledgment depends on the reserve’s position and the order of its uploads.

**Experiment** — Change reserve and batch count independently. Replay a pair that is missing the primary and first backup. Log the last reference resolved and the time of the next receive handler at every honest participant.

**Keep fixed** — Use ordinary local inputs for the choice. Model a remote participant that never sends and one that sends only to some recipients.

**Stop if** additional coverage always arrives too late to help, or the limiting handler moves later even in the successful cases.

[Albouy et al. 2025](papers.md#message-adversary) · [Bar-Yossef et al. 2011](papers.md#index-coding) · [Golan Gueta et al. 2019](papers.md#sbft) · [`7922cfab`](submissions.md#s-7922cfab) · [`14cb3cd2`](submissions.md#s-14cb3cd2) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`621a7454`](submissions.md#s-621a7454)

[Event order](concepts.md#event-order) · [Hint streaming](concepts.md#hint-streaming) · [Input pacing](concepts.md#input-pacing) · [Side information](concepts.md#side-information)

<a name="paired-tail"></a>
## When does a lower mean hide more slow cases?

**Reproducible experiment** — The last execution in a group determines its cost. Moving a hint batch can relieve a long delay in a few suites and delay many other suites slightly.

**Experiment** — Run each pair on shared input streams. Count wins and losses at several thresholds and identify which class sets the change. Repeat on a second sample before deciding.

**Keep fixed** — Compute both aggregate scores before subtraction. Preserve the official weights and separate official scores from model estimates.

**Stop if** the measured benefit disappears across samples, or it depends on an unsupported approximation in the queue model.

[Dolev et al. 2013](papers.md#cost-deciding) · [Elsheimy et al. 2026](papers.md#near-stopping) · [`5acab2a0`](submissions.md#s-5acab2a0) · [`b77fe264`](submissions.md#s-b77fe264) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Early stopping](concepts.md#early-stopping) · [Event order](concepts.md#event-order) · [Paired comparison](concepts.md#paired-comparison) · [Timing margin](concepts.md#timing-margin)

<a name="useful-traffic"></a>
## Which contested votes are worth delaying?

**Reproducible experiment** — A backup sees a competing proposal followed by the primary. If its own vote will be useful, a delay may be costly. If its vote will not match, another receiver could use that time.

**Experiment** — Keep the preference and certificates fixed. Compare the delay separately and jointly with mixed reports. Then change local arrival times enough to reverse the first two usable proposals.

**Keep fixed** — Use only the sender’s own current state. Charge every additional request. The choice and all quorum checks must remain safe without a timing assumption.

**Stop if** the queue before the fifth matching report grows in the upper tail, or the apparent advantage depends on knowing who is faulty.

[Efron et al. 2026](papers.md#lifeline) · [Albouy et al. 2022](papers.md#mbrb-steps) · [`1bc7fde5`](submissions.md#s-1bc7fde5) · [`214b77e5`](submissions.md#s-214b77e5) · [`6a1f3ca7`](submissions.md#s-6a1f3ca7) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Event order](concepts.md#event-order) · [Input pacing](concepts.md#input-pacing) · [Network assumptions](concepts.md#network-assumptions) · [Paired comparison](concepts.md#paired-comparison)

<a name="relay-target"></a>
## Which receiver can use a relay that is one report short?

**Conditional bound** — The sender of the omitted report knows its own contribution. Another receiver can be missing exactly the fact required for recovery.

**Experiment** — For a five-member roster, let each relay omit one recipient’s vote or wait for everyone. Enumerate all 3,125 choices. Mark where an early message forces an upgrade and another handler.

**Keep fixed** — List the compatible opening histories needed for a different two-wave outcome. Account for each necessary send before treating a queue bound as attainable.

**Stop if** a competing value remains possible at a delayed participant, or a different receiver now sets a later completion time.

[Moses 2016](papers.md#action-preconditions) · [Albouy et al. 2023](papers.md#sync-early-rbc) · [Halpern et al. 2001](papers.md#eventual-knowledge) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Decision conditions](concepts.md#decision-conditions) · [Early stopping](concepts.md#early-stopping) · [Local knowledge](concepts.md#local-knowledge) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="row-combination"></a>
## Can one positive voter combine reports from two different groups?

**Agreement argument and test** — A single roster may lack a fifth voice even when five distinct identities have supplied useful evidence. The signer’s own position in both retained orders may distinguish compatible evidence.

**Experiment** — Take three positives and two ordinary reports naming different groups. Compare the signer’s rank prefix on each group. Repeat against standard, five-report and six-report certificates and against another new certificate.

**Keep fixed** — Count each identity once. Preserve at least one honest positive for recovery. Check what happens if one honest report can be reinterpreted as a different roster.

**Stop if** opposing certificates can share only a row with incompatible interpretations or a full set of recovery disclosures loses the decision.

[Howard et al. 2017](papers.md#flexible-paxos) · [Moses 2016](papers.md#action-preconditions) · [Ducros et al. 2026](papers.md#strong-efficiency) · [`45176d76`](submissions.md#s-45176d76) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`28602efb`](submissions.md#s-28602efb) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Decision conditions](concepts.md#decision-conditions) · [Quorum certificates](concepts.md#quorum-certificates) · [Quorum intersection](concepts.md#quorum-intersection) · [Rank ordering](concepts.md#rank-ordering) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="switch-witness"></a>
## When can a backup voter acknowledge a different proposal?

**Conditional counterexample and finite check** — With the primary missing, two five-person rosters can share just two honest participants. Treating both as free to switch can erase the only evidence linking two decisions.

**Experiment** — List fixed and switching reports for both candidate groups. Try binding the two switching roles to exactly one permitted group, then continue each delayed participant from the same visible history.

**Keep fixed** — Check agreement with every older certificate and with recovery. Keep the declaration of eligible groups immutable and readable after the sender stops.

**Stop if** two different results remain consistent with one delayed participant’s history, even when ordinary acknowledgments outnumber tentative ones.

[Polyanskii 2026](papers.md#paired-witness-broadcast) · [Madsen et al. 2020](papers.md#weak-strong) · [Ben-David et al. 2022](papers.md#compile-neq) · [Moses 2016](papers.md#action-preconditions) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`6e19a967`](submissions.md#s-6e19a967) · [`0b3c1c09`](submissions.md#s-0b3c1c09)

[Backup switch](concepts.md#backup-switch) · [Indistinguishability](concepts.md#indistinguishability) · [Non equivocation](concepts.md#non-equivocation) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="sampling-guard"></a>
## Can a sample guide timing without weakening the agreement test?

**Design proposal** — A random ordering can reduce redundant transmissions, while a sampled quorum alone may miss all the honest witnesses of a conflicting decision.

**Experiment** — Use a sample to select which hints go first. Keep the exact certificate check. Enumerate every possible backing set and rerun with the sampled participants silent until recovery.

**Keep fixed** — The scheduler cannot invalidate eventual progress or weaken the local decision guard. Include an execution where every sampled participant is unhelpful.

**Stop if** the protocol needs a sampling success event for safety or there is no bound on progress for a permitted schedule.

[Malkhi et al. 2001](papers.md#probabilistic-quorums) · [Guerraoui et al. 2019](papers.md#scalable-brb) · [Bezerra et al. 2025](papers.md#dynamic-brb) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`222424fb`](submissions.md#s-222424fb)

[Hint streaming](concepts.md#hint-streaming) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Quorum intersection](concepts.md#quorum-intersection) · [Sampling risk](concepts.md#sampling-risk)

<a name="delivery-gap"></a>
## Which participant actually sets the time of the last return?

**Measurement and conditional argument** — The first honest participant can finish while one remote participant is still processing responses. A three-step broadcast theorem also distinguishes the first delivery from the last.

**Experiment** — Keep all five honest return times. Measure their range separately from the maximum, then try to remove one causal response in two otherwise compatible histories with different primary values.

**Keep fixed** — Check the proposed shortcut against asynchronous executions and voters who see different primary messages. Merely finishing the first return earlier cannot justify omitting evidence.

**Stop if** the last return does not improve in a held-out workload or the same recovery state would have to select two distinct values.

[Polyanskii 2026](papers.md#paired-witness-broadcast) · [Shrestha et al. 2025](papers.md#opt-rbc) · [Amores-Sesar et al. 2025](papers.md#black-marlin) · [Dolev et al. 2013](papers.md#cost-deciding) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`6e19a967`](submissions.md#s-6e19a967) · [`222424fb`](submissions.md#s-222424fb)

[Communication depth](concepts.md#communication-depth) · [Early stopping](concepts.md#early-stopping) · [Paired comparison](concepts.md#paired-comparison) · [Totality delay](concepts.md#totality-delay)

<a name="final-code"></a>
## When can one byte bind a vote?

**Counting bound and interactive example** — An earlier hint can make a one-byte vote exact. If a value is first learned after the hint, a receiver may see the same short code for two different choices.

**Experiment** — Fix the evidence known to the receiver. Connect every pair of choices it must still distinguish. Count the colors required, then repeat after adding one full prefix to the dictionary.

**Keep fixed** — Prove that every accepted code from an honest sender determines the intended value in that receiver’s evidence. When evidence is missing, preserve progress on a path that can send the value later.

**Stop if** two possible honest votes share the same accepted evidence or the necessary dictionary cannot arrive in time.

[Briët et al. 2015](papers.md#promise-equality) · [Gordon et al. 1996](papers.md#covering-bound) · [Kontoyiannis et al. 2014](papers.md#finite-lossless) · [Cover 1973](papers.md#enumerative) · [Koulgi et al. 2003](papers.md#zero-error-side) · [`a7704e29`](submissions.md#s-a7704e29) · [`fe1de47f`](submissions.md#s-fe1de47f) · [`6e19a967`](submissions.md#s-6e19a967) · [`ac2d77a2`](submissions.md#s-ac2d77a2) · [`6cdb044e`](submissions.md#s-6cdb044e)

[Binding](concepts.md#binding) · [Confusability](concepts.md#confusability) · [Covering design](concepts.md#covering-design) · [Lower bounds](concepts.md#lower-bounds) · [Side information](concepts.md#side-information) · [Wire encoding](concepts.md#wire-encoding)

<a name="after-output"></a>
## Who supplies the missing bytes after a return?

**Proof obligation** — An early acknowledgment might show that several reporters accepted the same digest. A lagging node still needs the value and a way to recognize it.

**Experiment** — Withhold all data from two parties. For every other party, list exactly which fragments remain retrievable from the moment of the first honest return. Repeat with the earliest participants no longer helping.

**Keep fixed** — Distinguish a theorem requiring every participant to stop from a theorem requiring every honest participant to return. Check both progress and validation when only the smaller set continues to serve data.

**Stop if** a receiver must count an unavailable value or all possible suppliers can stop before it obtains sufficient data.

[Locher et al. 2025](papers.md#minicast) · [Locher et al. 2026](papers.md#minicast-rounds) · [Mizrahi et al. 2026](papers.md#pullcast) · [Polyanskii 2026](papers.md#paired-witness-broadcast) · [`ac2d77a2`](submissions.md#s-ac2d77a2) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`6e19a967`](submissions.md#s-6e19a967)

[Binding](concepts.md#binding) · [Dispersal](concepts.md#dispersal) · [Early stopping](concepts.md#early-stopping) · [Recovery evidence](concepts.md#recovery-evidence) · [Reliable broadcast](concepts.md#reliable-broadcast)

<a name="hint-coupling"></a>
## Can two faster hint schedules slow each other down?

**Measured interaction in a queue model** — Two senders can each improve a paired average in isolation and still compete for enough receiver time to delay the first useful ballot.

**Experiment** — Run all four combinations on the same suites. Subtract the two individual changes from the combined change. Trace the first queue where the joint arrival order differs. In the 8,000 shuffled suites, changing participant 4’s last two hint batches alone cost 18.99 ns on the weighted score relative to 26a. Changing releases and widths alone had the same displayed means as 26a. Together the changes saved 48.41 ns. The estimated interaction is −67.40 ns. Its source is the split maximum, where the interaction is −337.02 ns before dividing by five.

**Keep fixed** — Keep the actual selected vote bound to an exact value on every path. For the performance claim, also check the actual wire sizes, callbacks and the required last return in the frozen simulator.

**Stop if** the joint schedule causes more waiting than it saves or different packet boundaries invalidate the estimate.

[Cover 1973](papers.md#enumerative) · [Kontoyiannis et al. 2014](papers.md#finite-lossless) · [Alizadeh et al. 2012](papers.md#bandwidth-headroom) · [Alizadeh et al. 2010](papers.md#incast-jitter) · [`531e11b1`](submissions.md#s-531e11b1) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`222424fb`](submissions.md#s-222424fb) · [`6e19a967`](submissions.md#s-6e19a967) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`fdc67f8d`](submissions.md#s-fdc67f8d)

[Event order](concepts.md#event-order) · [Hint streaming](concepts.md#hint-streaming) · [Incast](concepts.md#incast) · [Paired comparison](concepts.md#paired-comparison) · [Queue headroom](concepts.md#queue-headroom) · [Sensitivity analysis](concepts.md#sensitivity-analysis) · [Timing margin](concepts.md#timing-margin) · [Wire encoding](concepts.md#wire-encoding)

<a name="two-histories"></a>
## Can two possible fault sets cover the common witnesses?

**Interactive set calculation** — A fast decision and its recovery may use different sets. A witness common to all sets can be faulty in one of two alternative histories. A set-only test is useful even before the content of a vote is known.

**Experiment** — Intersect two fast sets and one recovery set. Count all ordered pairs of possible fault sets that cover this intersection. Edit one fast set, then change the recovery membership.

**Keep fixed** — Explain how the set-based hypotheses of the literature apply to the actual roles. For a claim about an impossibility, construct a pair of admissible histories with identical observations at an honest learner.

**Stop if** the diagnostic relies on a common role, timing assumption or message interpretation that the protocol does not have.

[Guerraoui et al. 2010](papers.md#refined-quorums) · [Cohen et al. 2019](papers.md#randomized-round-bound) · [Howard et al. 2021](papers.md#fast-flexible) · [Howard et al. 2022](papers.md#relaxed-paxos) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`6e19a967`](submissions.md#s-6e19a967)

[Fault sets](concepts.md#fault-sets) · [Hidden paths](concepts.md#hidden-paths) · [Indistinguishability](concepts.md#indistinguishability) · [Quorum families](concepts.md#quorum-families) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="symbolic-vote"></a>
## What makes an omitted vote recoverable?

**Tested in a verified submission** — An honest primary can interpret a symbolic reference to its own advertisement. A follower that received a different value from a faulty primary cannot infer the original bytes from the symbol.

**Experiment** — Require an explicit positive vote with an advertisement mark from each remaining follower. Let 1 use the symbol. In a run where 1 honestly disagrees with an apparent fast result, count how many honest followers must have marked that result.

**Keep fixed** — Prove compatibility of the fast result with every certificate before recovery. Show that late neutral or positive reports enable an honest voter to form a candidate even without any disclosure by the faulty participants.

**Stop if** two honest voters can justify incompatible results, or progress needs a missing faulty report.

[Ladelsky et al. 2026](papers.md#finwhale) · [Shoup et al. 2025](papers.md#kudzu) · [Kampa 2023](papers.md#asymmetric-bosco) · [Vos et al. 2026](papers.md#fast-tendermint) · [Guerraoui et al. 2010](papers.md#refined-quorums) · [`6e19a967`](submissions.md#s-6e19a967) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`a7704e29`](submissions.md#s-a7704e29) · [`505094bd`](submissions.md#s-505094bd)

[Adoption](concepts.md#adoption) · [Binding](concepts.md#binding) · [Equivocation](concepts.md#equivocation) · [External validity](concepts.md#external-validity) · [Fast path](concepts.md#fast-path) · [Neutral report](concepts.md#neutral-report) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="two-early-rows"></a>
## Is one early report more useful than two?

**Paired controls** — A compact report after one advertisement may serve several rosters. A later report after two advertisements may attach to only one. A sender-position cutoff can suppress both.

**Experiment** — Hold the advertisement releases fixed. Disable one of the two report options at a time. Track which replacement vote is received before the last required acknowledgment.

**Keep fixed** — Preserve the ordinary evidence rules and the ability to progress if the preferred replacement vote never becomes available.

**Stop if** a supposed gain assumes that omitted reports can still serve as evidence or depends on predicting a private workload.

[Shoup et al. 2025](papers.md#kudzu) · [Vos et al. 2026](papers.md#fast-tendermint) · [`3f2d46fd`](submissions.md#s-3f2d46fd) · [`fb797c53`](submissions.md#s-fb797c53) · [`531e11b1`](submissions.md#s-531e11b1) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`b5dd9db7`](submissions.md#s-b5dd9db7)

[Event order](concepts.md#event-order) · [Paired comparison](concepts.md#paired-comparison) · [Quorum families](concepts.md#quorum-families) · [Timing margin](concepts.md#timing-margin)

<a name="shared-row-budget"></a>
## Which additional roster can a row safely name?

**Exact condition and finite check** — For two different five-member rosters, allowing one more sender to reuse its row can consume the last honest positive in their intersection. Choices that work separately can conflict together.

**Experiment** — For every pair of rosters count identities that can use one immutable original row in both. Under independent report choices keep this count below the intersection size minus two. Try adding target 01246 to original 01234 at 1 alone, at 4 alone and at both. Recheck every affected pair before comparing delivery times.

**Keep fixed** — Keep at least three positives per regular support, count only positions inside each roster and preserve a unique value for an honest primary. Check the new rule against switches, symbolic returns and recovery separately.

**Stop if** two Byzantine common senders and shared rows can cover the whole intersection, or the predicted gain depends on a row an honest sender could never emit.

[García-Pérez et al. 2019](papers.md#federated-quorums) · [Li et al. 2023](papers.md#quorum-subsumption) · [Malkhi et al. 1998](papers.md#byzantine-quorums) · [Erdős et al. 1961](papers.md#erdos-ko-rado) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`6e19a967`](submissions.md#s-6e19a967) · [`3f2d46fd`](submissions.md#s-3f2d46fd) · [`e585fa7a`](submissions.md#s-e585fa7a)

[Equivocation](concepts.md#equivocation) · [Fault sets](concepts.md#fault-sets) · [Intersecting families](concepts.md#intersecting-families) · [Quorum families](concepts.md#quorum-families) · [Quorum intersection](concepts.md#quorum-intersection) · [Row reuse](concepts.md#row-reuse)

<a name="switch-ack-binding"></a>
## What does a short acknowledgment certify after a switch?

**Proof obligation and paired controls** — An honest sender can retain its unmarked vote for x while committing to y. A recipient that binds every short acknowledgment to the sender’s old vote can then infer a commitment the sender never made.

**Experiment** — Hold the original votes fixed. Compare a roster-only reply, a reply bound to the new value and an explicit commitment. For each choice delay the full state at one honest receiver, let both faulty participants stop and determine which local facts justify the first value-bearing acknowledgment.

**Keep fixed** — Separate evidence that the sender committed to something from evidence for a particular value. Prove that each usable acknowledgment binds the intended value and that every honest recovery can obtain enough witnesses after a return.

**Stop if** the same authenticated history still admits two inferred values, or progress requires another message from a faulty participant.

[Yin et al. 2019](papers.md#basic-hotstuff) · [Sheng et al. 2021](papers.md#bft-forensics) · [Civit et al. 2026](papers.md#scalable-accountability) · [Vos et al. 2026](papers.md#fast-tendermint) · [`fb797c53`](submissions.md#s-fb797c53) · [`a7704e29`](submissions.md#s-a7704e29) · [`6e19a967`](submissions.md#s-6e19a967) · [`505094bd`](submissions.md#s-505094bd)

[Ack binding](concepts.md#ack-binding) · [Backup switch](concepts.md#backup-switch) · [Binding](concepts.md#binding) · [Decision conditions](concepts.md#decision-conditions) · [Neutral report](concepts.md#neutral-report) · [Recovery evidence](concepts.md#recovery-evidence) · [Wire encoding](concepts.md#wire-encoding)

<a name="neutral-versus-absent"></a>
## When can silence stand in for a neutral report?

**Test of a proposed simplification** — A receiver that has heard nothing from a follower cannot tell a delay from a frozen unmarked vote. A symbolic voter can need two reports compatible with its old vote before carrying that vote into recovery.

**Experiment** — Let 0 send x to four honest followers and y to an honest symbolic voter. Let the other faulty participant endorse y. Delay one honest endorsement of x. Fill in the two compatible positions, first requiring actual reports and then treating silence as neutral.

**Keep fixed** — Require compatibility with every possible shortcut for x and eventual progress if the faulty reporters fall silent. A failure of a local implication still needs a reachable execution to establish a protocol flaw.

**Stop if** the rule lets a single equivocation and one delayed message make y eligible even though a shortcut for x remains possible.

[Ladelsky et al. 2026](papers.md#finwhale) · [Yin et al. 2019](papers.md#basic-hotstuff) · [Kampa 2023](papers.md#asymmetric-bosco) · [`505094bd`](submissions.md#s-505094bd) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`6e19a967`](submissions.md#s-6e19a967)

[Adoption](concepts.md#adoption) · [Equivocation](concepts.md#equivocation) · [Indistinguishability](concepts.md#indistinguishability) · [Neutral report](concepts.md#neutral-report) · [Recovery evidence](concepts.md#recovery-evidence) · [Silence](concepts.md#silence)

<a name="skip-handler"></a>
## Can a pledge replace one reply without binding an honest voter twice?

**Conditional calculation and a failed unrestricted rule** — In a busy queue one fewer reply can save 40,000 ns. A participant that must pledge before observing the opening has limited information. Its later messages can also help another value.

**Experiment** — Let 2 and 3 pledge at most one value each. Let only 0 use a matching pledge, with an ordinary frozen commitment and every other follower’s endorsement. Try giving a neutral pledger a later opportunity to send a report for another group. Compare the two possible returns at a common observer.

**Keep fixed** — Check the restriction on ordinary unanimous returns. Require that a neutral pledger can recover consistently after a shortcut and eventually leave a failed attempt if the primary or another pledger falls silent.

**Stop if** two possible leaders can use the same independent transcript to justify distinct returns, or a neutral pledger can block every valid recovery.

[Goren et al. 2020](papers.md#silence) · [Goren et al. 2019](papers.md#common-case) · [Lamport 2000](papers.md#lamport-bounds) · [Nataf et al. 2023](papers.md#null-messages) · [`505094bd`](submissions.md#s-505094bd) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`3f2d46fd`](submissions.md#s-3f2d46fd)

[Causal paths](concepts.md#causal-paths) · [Fast path](concepts.md#fast-path) · [Neutral report](concepts.md#neutral-report) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence) · [Silence](concepts.md#silence)

<a name="missing-chain"></a>
## Can the missing reply hide a chain of earlier endorsements?

**Open transfer question** — A receiver with five replies can still be missing information about earlier endorsements. One fault may tell two different stories. Delaying an honest message can leave a similar gap.

**Experiment** — Start with the five delivered replies. Build two causal histories for the omitted sender, one with a prior commitment and one without. Track each participant’s earlier observations and use the same static fault set within each whole history.

**Keep fixed** — Match the observations of the receiver and all genuine intermediaries through the proposed decision. Include their validation order. State which results would change if the model instead allowed a new delivery graph each round.

**Stop if** the proposed common history requires a genuine sender to contradict one of its earlier records or violates a bound on distinct faulty identities.

[Castañeda et al. 2022](papers.md#unbeatable) · [Winkler et al. 2023](papers.md#oblivious-adversaries) · [Nataf et al. 2023](papers.md#null-messages) · [`505094bd`](submissions.md#s-505094bd) · [`6e19a967`](submissions.md#s-6e19a967)

[Fault sets](concepts.md#fault-sets) · [Hidden paths](concepts.md#hidden-paths) · [Indistinguishability](concepts.md#indistinguishability) · [Local knowledge](concepts.md#local-knowledge) · [Message adversary](concepts.md#message-adversary)

<a name="launch-margin"></a>
## Which order changes actually move the last decision?

**Tested in a local model** — Two schedules can differ on thousands of arrivals and tie on every maximum in a behavior. A local ordering rule can help even when the larger message is on the winning path.

**Experiment** — Keep validation orders paired. First move the initial sharing launches. Then change the two ordinary advertisement widths. Count which queues cross a checkpoint and which executions set a new maximum. Sweep the interior of the timing intervals as well as the corners.

**Keep fixed** — All choices must be local. Agreement and eventual progress must hold if every preferred order is reversed. Include the extra cost of any charged operation and count the effect on both send and receive queues.

**Stop if** the gain requires identifying an evaluation case or a timing observation is doing the work of a missing certificate.

[Lamport 2000](papers.md#lamport-bounds) · [Goren et al. 2019](papers.md#common-case) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`531e11b1`](submissions.md#s-531e11b1)

[Causal paths](concepts.md#causal-paths) · [Event order](concepts.md#event-order) · [Input pacing](concepts.md#input-pacing) · [Paired comparison](concepts.md#paired-comparison) · [Sampling risk](concepts.md#sampling-risk) · [Timing margin](concepts.md#timing-margin)

<a name="two-receivers"></a>
## Can a mixed vote set justify a permanent refusal?

**Counterexample to a global inference** — An observer with votes split 2, 2 and 1 cannot collect five identical votes locally. Two Byzantine voters could tell another observer a different story.

**Experiment** — Fix who sent each vote and let the two objections to x from participants 2 and 3 change into support for x at a second receiver. Now replace one objection with a row and check every roster that the row might support.

**Keep fixed** — Specify what the first honest observer must refuse after sending the mixed report. Check its later acknowledgments and its possible contribution to a recovery certificate.

**Stop if** one honest sender can report a refusal and later provide the exact support that the refusal promised to withhold.

[Fernández-Pinto et al. 2026](papers.md#uniform-adopt-commit) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [`45176d76`](submissions.md#s-45176d76) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Decision conditions](concepts.md#decision-conditions) · [Equivocation](concepts.md#equivocation) · [Local knowledge](concepts.md#local-knowledge) · [Neutral report](concepts.md#neutral-report) · [Refusals](concepts.md#refusals) · [Row reuse](concepts.md#row-reuse)

<a name="cancel-relay"></a>
## Which request must precede the first honest cancellation relay?

**Open proof obligation** — An honest sender can sometimes relay a conclusion without having made an original request. Five endorsements and four original cancellation requests can coexist among seven identities if two senders are faulty.

**Experiment** — Give participants 0, 1, 2, 5 and 6 endorsements. Give participants 3 through 6 cancellation requests. Try a rule requiring four requests or three relays. Trace the earliest genuine relay and every later recipient.

**Keep fixed** — State separate predicates for making and repeating a request. For every recovery path identify exactly what follows from seeing three relays and what additional evidence forces a compatible value.

**Stop if** a cancellation step can discard the only compatible candidate while a five-person commitment is still possible.

[Yu et al. 2026](papers.md#simple-it) · [Losa et al. 2026](papers.md#signature-free-simplex) · [`505094bd`](submissions.md#s-505094bd) · [`3f2d46fd`](submissions.md#s-3f2d46fd)

[Binding](concepts.md#binding) · [Causal paths](concepts.md#causal-paths) · [Neutral report](concepts.md#neutral-report) · [Recovery evidence](concepts.md#recovery-evidence) · [Relay threshold](concepts.md#relay-threshold) · [Reliable broadcast](concepts.md#reliable-broadcast)

<a name="retain-first"></a>
## What must a switching voter remember about its first vote?

**Conditional argument for one fixed value** — With three second-stage reports for x, an honest report can force five earlier supporters. Another five-record view may contain only one honest member of those earlier supporters.

**Experiment** — Give both observers three shared identities, two of whom can equivocate. Switch the third voter to y before it discloses its history. Test whether its new record preserves the single fact needed about x. Repeat with both x and y in the state.

**Keep fixed** — Any negative record sent early must also stop its sender from adding the denied support later. Prove the progress bound separately for each candidate before reasoning about agreement.

**Stop if** a high view for x coexists with another view from which all honest first-stage support for x has disappeared.

[Abraham et al. 2021](papers.md#it-hotstuff) · [Lu et al. 2022](papers.md#bolt-dumbo) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [`505094bd`](submissions.md#s-505094bd) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`b5dd9db7`](submissions.md#s-b5dd9db7)

[Ack binding](concepts.md#ack-binding) · [Adoption](concepts.md#adoption) · [Binding](concepts.md#binding) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence) · [Retained evidence](concepts.md#retained-evidence)

<a name="missing-voter"></a>
## When can a report of silence help cancel a value?

**Counterexample to replacing a contrary vote** — Five observers can all miss one honest vote. A later delivery can still complete a quorum even if the observers reported the delay truthfully.

**Experiment** — Start with x supporters 0, 1, 2, 5, 6 and contrary votes 3, 4, 5, 6. Delay every message from 2. Compare a third party’s report about the delay with an irrevocable refusal from 2.

**Keep fixed** — Explain why the protocol can still recover if 2 is faulty and never replies. Check whether the argument imports a delivery deadline absent from the frozen contract.

**Stop if** a delayed vote reverses the cancellation or waiting for a named participant stops recovery.

[Chou et al. 2026](papers.md#minimmit) · [Jalalzai et al. 2026](papers.md#accountable-monadbft) · [Goren et al. 2020](papers.md#silence) · [`214b77e5`](submissions.md#s-214b77e5) · [`505094bd`](submissions.md#s-505094bd)

[Network assumptions](concepts.md#network-assumptions) · [Nullification](concepts.md#nullification) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Recovery evidence](concepts.md#recovery-evidence) · [Refusals](concepts.md#refusals) · [Silence](concepts.md#silence)

<a name="known-outside"></a>
## What if the deferred voter heard another primary advertisement?

**Two-case proof for one position** — When an honest 1 heard a different advertisement, 0 was faulty. Keeping 0 outside the five then reduces the fault budget among the two explicit positives.

**Experiment** — Let 0 and 2 be faulty. Compare groups 01234 and 01256 and count the same message from 1 as support for two different values. Next require the group using the deferred message to omit 0 and enumerate the common honest positions again.

**Keep fixed** — Prove equality for every pair of ordinary and switching commitments. Make the argument using 0 conditional so that a receiver never needs to distinguish a faulty primary from a slow one.

**Stop if** an interpretation uses 0 inside the group while the proof charges 0 to a fault outside that group.

[Berkovits et al. 2019](papers.md#threshold-decomposition) · [Sheff et al. 2020](papers.md#heterogeneous-paxos) · [`36d15460`](submissions.md#s-36d15460) · [`505094bd`](submissions.md#s-505094bd)

[Deferred vote](concepts.md#deferred-vote) · [Excluded fault](concepts.md#excluded-fault) · [Fault sets](concepts.md#fault-sets) · [Local knowledge](concepts.md#local-knowledge) · [Quorum intersection](concepts.md#quorum-intersection)

<a name="binding-symbol"></a>
## Can a short vote count without the receiver checking the advertised value?

**Counterexample to an omitted guard** — Even when 0 is honest, an observer can misinterpret an honest symbol if it counts the symbol toward an arbitrary candidate.

**Experiment** — Keep 0 and 1 honest and let 2 and 3 equivocate. Group 01234 sees five votes for x. Give 12356 the symbol, four votes for y and the original advertisement of x. Compare the two guards.

**Keep fixed** — Relate an honest symbol to the immutable original vote. Also prove which value the receiver checks, and show how a sender’s later disclosure preserves this evidence.

**Stop if** the same honest symbol can satisfy two incompatible positive tests while the primary is honest.

[Padon et al. 2017](papers.md#paxos-epr) · [Losa et al. 2020](papers.md#verified-stellar) · [`36d15460`](submissions.md#s-36d15460) · [`505094bd`](submissions.md#s-505094bd)

[Binding](concepts.md#binding) · [Deferred vote](concepts.md#deferred-vote) · [Origin evidence](concepts.md#origin-evidence) · [Protocol refinement](concepts.md#protocol-refinement) · [Retained evidence](concepts.md#retained-evidence)

<a name="three-groups"></a>
## Can one report help three groups and supply a third origin?

**Implemented in Triangle** — A report from 1 naming 12346 can serve 12345 and 01234 under additional restrictions. An observer may also have 1’s separate proposal for the value.

**Experiment** — Compare pairs among these three groups. Check which other reporter could have a label in common. Then give 4 and 5 both explicit votes in 12345 and drop the input test at 1.

**Keep fixed** — Separate membership in the group, existence of an origin, and whether the receiver can reconstruct the value. Carry all three through any change of group and through recovery.

**Stop if** a single immutable report can supply the only honest origin for both values.

[Kerur et al. 2026](papers.md#elastic-quorums) · [Li et al. 2023](papers.md#reconfigurable-quorums) · [Sheff et al. 2020](papers.md#heterogeneous-paxos) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460) · [`e585fa7a`](submissions.md#s-e585fa7a) · [`66b5ac53`](submissions.md#s-66b5ac53)

[Johnson graph](concepts.md#johnson-graph) · [Origin evidence](concepts.md#origin-evidence) · [Quorum families](concepts.md#quorum-families) · [Quorum intersection](concepts.md#quorum-intersection) · [Row reuse](concepts.md#row-reuse) · [Supporting group](concepts.md#supporting-group) · [Wire encoding](concepts.md#wire-encoding)

<a name="local-commit"></a>
## What can a local commitment establish when the last five acknowledgments arrive?

**Implemented in Triangle** — Five senders can acknowledge activity while fewer than three explicitly confirm one value. A participant might itself have an irreversible commitment before the fifth acknowledgment arrives.

**Experiment** — Compare two histories with the same five senders. In one the receiver has a frozen commitment for x. In the other it has a vote and four reports. Map each irreversible action to its abstract event.

**Keep fixed** — Prove that all genuine commitments agree, that the local commitment survives every later step, and that the remaining agreements and recovery obligations still hold after a return.

**Stop if** the receiver can return using a vote that can still be superseded, or the proof requires a later message from a faulty node.

[Cirisci et al. 2023](papers.md#quorum-trees) · [Bertrand et al. 2022](papers.md#holistic-verification) · [Padon et al. 2017](papers.md#paxos-epr) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460) · [`505094bd`](submissions.md#s-505094bd) · [`b5dd9db7`](submissions.md#s-b5dd9db7)

[Ack binding](concepts.md#ack-binding) · [Decision conditions](concepts.md#decision-conditions) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Protocol refinement](concepts.md#protocol-refinement) · [Retained evidence](concepts.md#retained-evidence) · [Supporting group](concepts.md#supporting-group)

<a name="exact-ack-group"></a>
## What does requiring the same five senders rule out?

**Proof obligation** — A receiver can collect acknowledgments for x from participants that each relied on a different group. Checking a deferred voter at the receiver may leave the original disagreement intact.

**Experiment** — Require every counted acknowledgment to identify the exact group used by the receiver. Recheck the two returns at 0, then vary the five senders, the participant acknowledging early and the observer’s report.

**Keep fixed** — Show that any remaining pair of different returns would require an honest sender to give incompatible evidence. Prove that a missing matching reply cannot prevent recovery.

**Stop if** a replay with compatible honest histories survives the group check, or progress depends on a faulty participant sending another reply.

[Lamport 2006](papers.md#fast-paxos) · [Qian et al. 2026](papers.md#aspen) · [Ryabinin et al. 2025](papers.md#two-step-bounds) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460) · [`505094bd`](submissions.md#s-505094bd) · [`e585fa7a`](submissions.md#s-e585fa7a)

[Ack binding](concepts.md#ack-binding) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence) · [Row reuse](concepts.md#row-reuse) · [Supporting group](concepts.md#supporting-group) · [Tentative ack](concepts.md#tentative-ack)

<a name="observer-replay"></a>
## Which event could let 6 distinguish the two histories?

**Proof obligation** — A list of compatible votes only describes a prefix. Recovery may introduce a new dependency before the observer returns.

**Experiment** — Take a finite middle execution through the return at 6. Trace each incoming event to its origin. Preserve the histories of 2, 3 and 6 in X and of 1, 5 and 6 in Y, including validation, ideal service replies and supported random choices.

**Keep fixed** — Construct both legal replays with the required returns at 0 and compatible continuations. If one fails, identify the earliest event that must change in the preserved histories.

**Stop if** the replay requires an impossible delivery, an unsupported local outcome or two conflicting actions from one honest participant.

[Lamport et al. 1982](papers.md#byz-generals) · [Fischer et al. 1986](papers.md#easy-proofs) · [Civit et al. 2024](papers.md#mergeable-executions) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460) · [`505094bd`](submissions.md#s-505094bd)

[Causal paths](concepts.md#causal-paths) · [Execution merging](concepts.md#execution-merging) · [Fault sets](concepts.md#fault-sets) · [Indistinguishability](concepts.md#indistinguishability) · [Probabilistic liveness](concepts.md#probabilistic-liveness)

<a name="late-positive"></a>
## Can a late vote enable a return after recovery has begun?

**Proof obligation** — A participant may have sent a recovery input by the time the deferred vote arrives. A later return must still agree with every outcome that earlier input permits.

**Experiment** — Move the explicit vote from 1 across the first recovery message. For each delivery order, enumerate which fallback values are still possible when the fast condition first holds.

**Keep fixed** — Show that a fast return forces every still-possible recovery decision to its value, including at a participant that receives no later correction.

**Stop if** one admissible earlier recovery input can enable a conflicting decision, or the fast return requires withdrawing a message another participant may already have used.

[Monti et al. 2026](papers.md#flutter) · [Guerraoui et al. 2010](papers.md#abstract-bft) · [Qian et al. 2026](papers.md#aspen) · [`3cefc635`](submissions.md#s-3cefc635) · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460)

[Decision conditions](concepts.md#decision-conditions) · [Delayed correction](concepts.md#delayed-correction) · [Event order](concepts.md#event-order) · [Fallback](concepts.md#fallback) · [Retained evidence](concepts.md#retained-evidence) · [Tentative ack](concepts.md#tentative-ack)

<a name="guarded-reuse"></a>
## Can a vote rule out a second shared report?

**Finite evidence checked** — Two groups of five with the same omitted sender share at least four positions. With two possible faults, an argument relying on at most one genuine shared report must exclude a second.

**Experiment** — Keep 2 outside both groups. Try reusing reports from 1 and 6. In a group containing 0 and 1, require an explicit positive for the chosen value from 1 whenever 6 reuses its label. Now exchange 1 and 2. Also check exact labels and every allowed alternative.

**Keep fixed** — Show that when both reporters are honest a required explicit positive rules out a report from that voter. If one is faulty, charge it to the fault budget. Check the cases where a symbol can replace the vote for a different purpose.

**Stop if** two honest senders can still cover the same intersection for opposite values, or the implementation accepts an unresolved symbol where the proof needs a positive.

[Lamport 2006](papers.md#fast-paxos) · [Berkovits et al. 2019](papers.md#threshold-decomposition) · [Qian et al. 2026](papers.md#aspen) · [Shuldiner et al. 2022](papers.md#johnson-cliques) · [Martin et al. 2002](papers.md#small-bqs) · [`4629e43b`](submissions.md#s-4629e43b) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460) · [`0b3c1c09`](submissions.md#s-0b3c1c09)

[Deferred vote](concepts.md#deferred-vote) · [Origin evidence](concepts.md#origin-evidence) · [Priority order](concepts.md#priority-order) · [Quorum intersection](concepts.md#quorum-intersection) · [Required vote](concepts.md#required-vote) · [Row reuse](concepts.md#row-reuse) · [Supporting group](concepts.md#supporting-group)

<a name="restore-price"></a>
## Does saving a byte now make an explicit vote arrive too late?

**Measured tradeoff** — A shorter first packet can speed up the usual case. A receiver that needs an explicit vote may have to wait through several intervening transmissions.

**Experiment** — Keep the early decision rule fixed. Compare shortening a packet only when the reply is long with shortening every eligible reply. Count how often each helps and the size of the largest delays in each class.

**Keep fixed** — Ensure each short form still has an unambiguous sender, value and purpose. A receiver must know exactly when it needs the missing vote, and progress must survive its nonarrival.

**Stop if** the weighted increase in the worst withholding case exceeds the saving in the other classes, or a restored value can be interpreted as a different sender action.

[Monti et al. 2026](papers.md#flutter) · [Guerraoui et al. 2010](papers.md#abstract-bft) · [Ryabinin et al. 2025](papers.md#two-step-bounds) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460) · [`505094bd`](submissions.md#s-505094bd)

[Deferred vote](concepts.md#deferred-vote) · [Delayed correction](concepts.md#delayed-correction) · [Event order](concepts.md#event-order) · [Paired comparison](concepts.md#paired-comparison) · [Wire encoding](concepts.md#wire-encoding)

<a name="replacement-families"></a>
## When is it worth replacing a triangle with a star?

**Design comparison** — The three groups missing 05, 06 and 56 are already maximal under pairwise overlap of four. A five-group family with a common omission gains choices but must lose at least one old choice.

**Experiment** — Fix sender 1. Compare all six stars with the triangle under the same ordered messages. For each receiver, record the first group available, the vote that was last to arrive and the interpretation lost by replacing the triangle.

**Keep fixed** — Every shared label must retain a common omission across its competing uses. The rule must also exclude a second honest shared reporter or prove that the pair already determines one value.

**Stop if** a larger family slows the last required acknowledgment or allows two honest common participants to serve as neutral positions for conflicting values.

[Shuldiner et al. 2022](papers.md#johnson-cliques) · [Whittaker et al. 2021](papers.md#quoracle) · [`3cefc635`](submissions.md#s-3cefc635) · [`48487466`](submissions.md#s-48487466) · [`e585fa7a`](submissions.md#s-e585fa7a)

[Intersecting families](concepts.md#intersecting-families) · [Johnson graph](concepts.md#johnson-graph) · [Paired comparison](concepts.md#paired-comparison) · [Quorum families](concepts.md#quorum-families) · [Row reuse](concepts.md#row-reuse)

<a name="guard-order"></a>
## Which missing participant gets priority?

**Finite evidence checked** — Reporter 1 can choose a group by the first omitted member of the list 3, 2, 4. A second reporter needs an explicit vote from 1 just when the two labels could occupy both positions.

**Experiment** — Try each permutation of 2, 3 and 4. First compare the pairs of evidence words, then compare the time at which an honest signer has the required votes under each message order.

**Keep fixed** — The same priority order must govern the conditions at both reporters. Prove that each honest shared label forces a common omission and identifies the sole possible shared reporter.

**Stop if** a conflicting pair survives the evidence check, or the extra coverage never compensates for waiting for the designated vote.

[Shuldiner et al. 2022](papers.md#johnson-cliques) · [Martin et al. 2002](papers.md#small-bqs) · [Whittaker et al. 2021](papers.md#quoracle) · [`4629e43b`](submissions.md#s-4629e43b) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460) · [`e585fa7a`](submissions.md#s-e585fa7a)

[Designated voter](concepts.md#designated-voter) · [Neutral report](concepts.md#neutral-report) · [Priority order](concepts.md#priority-order) · [Required vote](concepts.md#required-vote) · [Supporting group](concepts.md#supporting-group)

<a name="local-signer"></a>
## Which participant can rely on its own vote?

**Tested in a submission** — A genuine signer knows its own vote and cannot also send a neutral report. Another observer cannot assume that a signer who forwarded a statement is honest.

**Experiment** — Compare receivers 3 and 6 using the report by 5 naming 23456. Try group 02456. Give both receivers the votes of 02346. Next remove the vote of 3. Only 3 with its own matching vote can use this report in that group.

**Keep fixed** — Derive the identity and honesty of the local signer from the reachable state. Check both uses of an immutable report. A relayed assertion about another sender’s local state cannot discharge the same obligation.

**Stop if** an ordinary competing use of the same honest report can omit the designated voter, or the proof silently assumes honesty of a remote sender.

[Lamport et al. 2004](papers.md#cheap-paxos) · [Martin et al. 2002](papers.md#small-bqs) · [Rahli et al. 2018](papers.md#velisarios) · [Fruzsa et al. 2021](papers.md#fire) · [Vukotic et al. 2019](papers.md#asphalion) · [`4629e43b`](submissions.md#s-4629e43b) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460)

[Ack binding](concepts.md#ack-binding) · [Designated voter](concepts.md#designated-voter) · [Local knowledge](concepts.md#local-knowledge) · [Receipt evidence](concepts.md#receipt-evidence) · [Required vote](concepts.md#required-vote) · [Retained evidence](concepts.md#retained-evidence)

<a name="ordered-local-voters"></a>
## Which earlier voters must a second local voter retain?

**Proof obligation** — One designated voter fixes the actor for both local uses of an honest report. A list introduces a new case in which two honest local actors rely on different votes.

**Experiment** — Assign voters 3 then 4 to an eligible report by 5 naming 23456. Require every ordinary use to retain both. Require a local use by 4 to retain 3. Remove only that last check and search for two conflicting supports, including supports that use different receiving groups.

**Keep fixed** — Fix the ordered list from the original label and reporter alone. Prove that the later local actor’s group conflicts with the earlier actor’s opposite vote. Cover equal actors, ordinary uses on either side, faulty reporters, switches and recovery separately.

**Stop if** two recipients can derive different orders from the same honest report, or the later voter can omit the earlier honest voter without an independent reason to reject its opposite vote.

[Rahli et al. 2018](papers.md#velisarios) · [Vukotic et al. 2019](papers.md#asphalion) · [Shuldiner et al. 2022](papers.md#johnson-cliques) · [`4629e43b`](submissions.md#s-4629e43b) · [`3cefc635`](submissions.md#s-3cefc635) · [`36d15460`](submissions.md#s-36d15460)

[Designated voter](concepts.md#designated-voter) · [Non equivocation](concepts.md#non-equivocation) · [Priority order](concepts.md#priority-order) · [Required vote](concepts.md#required-vote) · [Row reuse](concepts.md#row-reuse)

<a name="vote-before-receipt"></a>
## Which packet arrived before the acknowledgment?

**Proof obligation** — An acknowledgment may concern a group whose first report came from a sender that later equivocates. A receiver collecting the acknowledgment and a matching vote can see both facts after the acknowledgment was produced.

**Experiment** — Hold the final messages visible to 6 fixed. At 3 vary the order of the report from 5, the explicit vote by 3 and the acknowledgment. When 5 is faulty, let it name different groups to the two recipients. Record what 3 had actually checked when it acknowledged.

**Keep fixed** — For each branch in which 6 relies on that earlier check, derive the required ordering and value from an honest transition and the evidence available at 6. If the acknowledgment can travel earlier, identify the additional evidence needed before a return.

**Stop if** the proof assumes a particular message was received solely from its having been sent, or uses a vote that was unavailable at the action it purports to justify.

[Zhao et al. 2024](papers.md#bythos) · [Fruzsa et al. 2021](papers.md#fire) · [Aguilera et al. 2021](papers.md#frugal) · [`4629e43b`](submissions.md#s-4629e43b) · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635)

[Ack binding](concepts.md#ack-binding) · [Designated voter](concepts.md#designated-voter) · [Event order](concepts.md#event-order) · [Receipt evidence](concepts.md#receipt-evidence) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="diverse-predictions"></a>
## Can different priority orders cover more possible winners?

**Proof obligation** — If six peers all favor the lowest visible priority, their successful predictions may concentrate on the same few winning values. A shortcut needs at least one useful peer.

**Experiment** — After removing the five known remote proposals, keep the planted target and resample each peer’s private values. Compare a shared ordering with one in which half the peers use the reverse order below the same cutoff. Measure the chance of any hit and the number of simultaneous hits for each competing minimum.

**Keep fixed** — Separate an optimistic selector that knows the other proposals from a rule a peer can implement. Exhibit the information available before the first remote opening and show that any actual omitted response is safe under recovery.

**Stop if** the candidate rule needs the true label of the hidden target or depends on another peer’s private stream before it can choose.

[Bavarian et al. 2020](papers.md#correlated-selection) · [Border 1991](papers.md#border) · [Cohen et al. 2008](papers.md#bottom-k) · [Kleiner et al. 2021](papers.md#rank-majorization) · [`e4fae483`](submissions.md#s-e4fae483) · [`2b99c208`](submissions.md#s-2b99c208) · [`621a7454`](submissions.md#s-621a7454)

[Hidden slot](concepts.md#hidden-slot) · [Rank conditioning](concepts.md#rank-conditioning) · [Selector bound](concepts.md#selector-bound) · [Side information](concepts.md#side-information)

<a name="omitted-peer-evidence"></a>
## What evidence replaces the sixth peer’s response?

**Proof obligation** — A proposer and five peers supply six votes. Some fast paths succeed at that threshold because another observer can later verify a conflicting vote. A neutral report that precedes the proposal may carry less information.

**Experiment** — Fix the peer to be skipped and one prospective leader. Swap the leader’s proposal with one private validation in the peer’s otherwise unchanged list. Try to replay both own-value returns through one finite return by that peer. Identify the first packet, signature, oracle reply or order dependency that prevents either replay.

**Keep fixed** — If an earlier packet blocks the replay, derive its binding property in the actual model. If the peer’s independent behavior is unchanged, account for every causal path through the other responders and provide a supported continuation for each fault assignment.

**Stop if** the proposed replacement assumes a publicly verifiable vote that is unavailable to the observer, or a relay through another participant still depends on the skipped peer’s reception of an opening.

[Vonlanthen et al. 2024](papers.md#banyan) · [Fischer et al. 1986](papers.md#easy-proofs) · [Civit et al. 2024](papers.md#mergeable-executions) · [Rahli et al. 2018](papers.md#velisarios) · [`28602efb`](submissions.md#s-28602efb) · [`3cefc635`](submissions.md#s-3cefc635) · [`5acab2a0`](submissions.md#s-5acab2a0)

[Execution merging](concepts.md#execution-merging) · [Fast path](concepts.md#fast-path) · [Hidden slot](concepts.md#hidden-slot) · [Receipt evidence](concepts.md#receipt-evidence) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="recover-six-from-five"></a>
## Can five reports preserve a decision made from six votes?

**Finite count and proof obligation** — A six-vote decision may leave just two visible honest witnesses among five reports. With one fault established outside the five, at least three witnesses remain. That difference controls whether a simple count can distinguish the two values.

**Experiment** — Let 0 through 4 report y, x, x, y, y. Compare old x voters 012356 with faults 03 against old y voters 013456 with faults 01. Both include faulty 0. Replace 0 with 5 in the recovery group. Check which honest participant must now distinguish the cases.

**Keep fixed** — Prove that every honest old voter reports its actual vote, even if a repair or a timeout has intervened. Justify the fault outside the group in each proof branch. Show how to gather five reports without waiting forever in the branch where the excluded party is honest.

**Stop if** the rule infers a fault from delay, keeps the accused party among the five, or assumes a vote already fixed when a report can precede that vote.

[Kokoris-Kogias et al. 2026](papers.md#orcaella) · [Kuznetsov et al. 2021](papers.md#fast-byzantine-consensus) · [Giridharan et al. 2026](papers.md#fast-smr) · [Vonlanthen et al. 2024](papers.md#banyan) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`82c90169`](submissions.md#s-82c90169) · [`36d15460`](submissions.md#s-36d15460)

[Excluded fault](concepts.md#excluded-fault) · [Fast path](concepts.md#fast-path) · [Indistinguishability](concepts.md#indistinguishability) · [Recovery threshold](concepts.md#recovery-threshold) · [Retained evidence](concepts.md#retained-evidence)

<a name="wait-for-validation"></a>
## When can a party safely wait for validation of a recovered value?

**Proof obligation** — Recovery may identify a unique value before a particular receiver validates it. If only Byzantine participants proposed it and no honest participant validated it, the liveness assumptions do not force that event.

**Experiment** — Delay the last receiver’s validation while another honest participant returns the value. Then try the same recovery rule with a Byzantine proposal and no honest proposal or validation of that value. Identify the precise evidence that differs before waiting becomes mandatory.

**Keep fixed** — Prove proposal membership and local validation at each return. To justify a blocking wait, derive an honest proposal or validation from the actual messages, or prove another source of progress. When evidence is incomplete, check that any fallback preserves prior honest returns.

**Stop if** a local timeout is treated as permanent invalidity, a public predicate substitutes for the receiver’s validation, or one unverified relay is taken as evidence that an honest party validated.

[Cachin et al. 2001](papers.md#ckps) · [Lu et al. 2020](papers.md#dumbo-mvba) · [Abraham et al. 2019](papers.md#vaba) · [`8621379f`](submissions.md#s-8621379f) · [`28602efb`](submissions.md#s-28602efb) · [`505094bd`](submissions.md#s-505094bd)

[Adoption](concepts.md#adoption) · [External validity](concepts.md#external-validity) · [Origin evidence](concepts.md#origin-evidence) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Validation spread](concepts.md#validation-spread)

<a name="silent-witness"></a>
## Can a single target finish after two exchanges if two other parties withhold?

**Conditional replay** — An observer may receive four replies from peers who all saw seven openings. A silent peer can still be the honest participant whose eventual decision has to survive two other executions.

**Experiment** — Choose 6 as the target. Hide senders 0 and 1 from it. Change 0’s proposal and let 1 be the eventual witness. In the middle execution 0 and 6 are faulty. Show one pair of responders each opening and see whether 1 can still make progress. Try to replay its finite return with faults at the other pair, then exchange the pairs.

**Keep fixed** — Keep each honest opening compatible across the histories in which it occurs. Separate remote transfer depth from elapsed time and prove the middle execution has a fair extension with compatible validation, oracle results and supported choices.

**Stop if** the sender whose proposal changes is the only eligible witness, a signature or secret cannot be reproduced, or a reply needs a third remote transfer before the target can return.

[Giridharan et al. 2026](papers.md#fast-smr) · [Kuznetsov et al. 2021](papers.md#fast-byzantine-consensus) · [Civit et al. 2024](papers.md#mergeable-executions) · [Fischer et al. 1986](papers.md#easy-proofs) · [`b94e35c4`](submissions.md#s-b94e35c4) · [`82c90169`](submissions.md#s-82c90169) · [`505094bd`](submissions.md#s-505094bd)

[Causal paths](concepts.md#causal-paths) · [Communication depth](concepts.md#communication-depth) · [Execution merging](concepts.md#execution-merging) · [Indistinguishability](concepts.md#indistinguishability) · [Silence](concepts.md#silence)

<a name="identify-relay"></a>
## Must a receiver identify the honest relay?

**Finite check and proof obligation** — Three replies from distinct participants include someone honest when there are at most two faults. A proof can choose that participant after fixing an execution. A receiver that names one sender in advance needs a stronger guarantee.

**Experiment** — Take three compact acknowledgments from 3, 4 and 5 at a receiver that has switched to x. In turn make each of the three the only honest acknowledger. Check whether that sender’s mark, direct vote and acknowledgment still imply both required observations. Try moving the two observations to different senders.

**Keep fixed** — Under every admissible fault assignment, identify an honest source for each inference and justify that the observations concern the same value. Show why each other branch emitting the same payload either establishes the same facts or conflicts with the receiver’s evidence.

**Stop if** an inference names a particular honest sender without evidence, combines claims that can both come from faulty senders, or infers a marked sender from a compact acknowledgment alone.

[Bonomi et al. 2021](papers.md#bracha-dolev) · [Halpern et al. 1992](papers.md#sequence) · [Schlögl et al. 2023](papers.md#disjoint-belief) · [Fruzsa et al. 2021](papers.md#fire) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`36d15460`](submissions.md#s-36d15460) · [`4629e43b`](submissions.md#s-4629e43b) · [`01d52cd0`](submissions.md#s-01d52cd0)

[Ack binding](concepts.md#ack-binding) · [Implicit evidence](concepts.md#implicit-evidence) · [Local knowledge](concepts.md#local-knowledge) · [Receipt evidence](concepts.md#receipt-evidence) · [Relay threshold](concepts.md#relay-threshold)

<a name="send-after-return"></a>
## Which disclosures can a slower participant still obtain after a fast return?

**Proof obligation** — A receiver can count an earlier positive after a full disclosure rules out a later switch. If an early return suppresses that disclosure, a slower receiver can lose support even when every message already sent is eventually delivered.

**Experiment** — Let the two faulty parties stop. Delay one honest participant’s recovery until a peer has returned on a shortcut. Track which transition can still send the peer’s complete state. Now replace that transition by a heartbeat and check the evidence required for an open candidate.

**Keep fixed** — For each honest participant needed in the recovery argument, establish that a committed state or a definitive absence of commitment reaches the slower participant under the actual progress premises. If fewer replies suffice, exhibit an alternative set with the same guarantee.

**Stop if** the argument uses a message that no honest transition still owes, relies on an omission fault behaving predictably under Byzantine faults, or treats a missing disclosure as evidence of no commitment.

[van der Meyden 2026](papers.md#limited-exchange) · [Fagin et al. 1997](papers.md#knowledge-programs) · [Zhao et al. 2024](papers.md#bythos) · [Halpern et al. 2001](papers.md#eventual-knowledge) · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`01d52cd0`](submissions.md#s-01d52cd0)

[Decision dependent communication](concepts.md#decision-dependent-communication) · [Event order](concepts.md#event-order) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Recovery evidence](concepts.md#recovery-evidence) · [Retained evidence](concepts.md#retained-evidence)

<a name="fragment-agreement"></a>
## When do two matching fragments rule out a common dissenting vote?

**Conditional test** — Two honest senders with the same vote can exclude a rival even if neither fragment identifies the vote by itself. Two different votes may still match the same candidate.

**Experiment** — Assign the left and right halves of a fixed encoding to two senders. First let both hold y. Try to return a different x. Then let them hold different values. Repeat with a missing hint, a duplicate index and two values that share a prefix.

**Keep fixed** — Prove that every admissible encoding of a common vote y at those senders that passes both checks for x implies x = y. Trace the proof through authenticated hint receipt, index resolution, lengths and any later restoration. Identify the other votes needed when the two senders disagree.

**Stop if** two honest records for the same y could pass both checks for another x, or the proof applies the common-vote condition before establishing that the two votes agree.

[Liang et al. 2011](papers.md#matching-set) · [Patra 2011](papers.md#code-core) · [Mizrahi Erbes et al. 2025](papers.md#crusader-extension) · [Reed et al. 1960](papers.md#reed-solomon) · [`6b369eea`](submissions.md#s-6b369eea) · [`6e19a967`](submissions.md#s-6e19a967) · [`505094bd`](submissions.md#s-505094bd)

[Deferred vote](concepts.md#deferred-vote) · [Erasure coding](concepts.md#erasure-coding) · [Hint streaming](concepts.md#hint-streaming) · [Joint binding](concepts.md#joint-binding) · [Recovery evidence](concepts.md#recovery-evidence)

<a name="fragment-origin"></a>
## How many matching labels force an honest sender to have voted for x?

**Counting bound** — A candidate can combine a left half from one honest voter and a right half from another. A party waiting for someone to disclose x needs to know what establishes its existence.

**Experiment** — Give each sender a table from possible votes to labels. For each candidate x, count the senders whose label for x occurs nowhere else in their table. Make as many of these senders faulty as the evidence permits. Try to fill every remaining position from a different vote.

**Keep fixed** — For independent sender values, exhibit more uniquely identifying positions for x than possible faults among those positions. With correlated values, show exactly which joint choices are excluded by the earlier messages. Separately prove proposal membership and the receiver’s own validation.

**Stop if** the only exact matches can all be faulty, an unverified digest supplies the only link to x, or a receiver must wait for a full value from someone who can remain silent.

[Fitzi et al. 2006](papers.md#statistical-equality) · [Civit et al. 2023](papers.md#every-bit) · [Mizrahi Erbes et al. 2025](papers.md#crusader-extension) · [Abraham et al. 2025](papers.md#graded-dispersal) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`fe1de47f`](submissions.md#s-fe1de47f) · [`53cca95d`](submissions.md#s-53cca95d) · [`505094bd`](submissions.md#s-505094bd)

[Binding](concepts.md#binding) · [External validity](concepts.md#external-validity) · [Origin evidence](concepts.md#origin-evidence) · [Side information](concepts.md#side-information) · [Singleton preimage](concepts.md#singleton-preimage)

<a name="context-order"></a>
## Can an earlier or later hint change which value a reference means?

**Order test** — An index into an ordered stream has a stable meaning once its position is filled. Reusing a slot, counting arrivals across a gap or choosing the latest available hint can make the same reference appear to support different votes.

**Experiment** — At one receiver reverse two updates, then reverse an update and a reference. Keep the previous instance’s entry present. Deliver an independent restore first, last and without the referenced hint. Resend identical bytes after a failed lookup. Check which earlier delivery already satisfies fairness. Repeat with different gaps at another receiver.

**Keep fixed** — Name the authenticated sender, instance, table and entry that each honest reference denotes. Prove that every successful decoding recovers the fixed vote, that a later update cannot reinterpret counted evidence and that a repeated restore adds no second voter. Explain how the protocol progresses if a faulty sender withholds an entry.

**Stop if** an old slot can satisfy a new reference, a receipt count can skip an entry, the proof needs a fresh delivery of identical bytes or a faulty sender must complete a table.

[Pelletier et al. 2006](papers.md#rohc-order) · [Krasic et al. 2022](papers.md#qpack) · [Lumezanu et al. 2010](papers.md#informed-marking) · [Koulgi et al. 2003](papers.md#zero-error-side) · [`a7704e29`](submissions.md#s-a7704e29) · [`53cca95d`](submissions.md#s-53cca95d) · [`505094bd`](submissions.md#s-505094bd) · [`cec3ed03`](submissions.md#s-cec3ed03)

[Blocked decoding](concepts.md#blocked-decoding) · [Context synchronization](concepts.md#context-synchronization) · [Deferred vote](concepts.md#deferred-vote) · [Hint streaming](concepts.md#hint-streaming) · [Receipt evidence](concepts.md#receipt-evidence)

<a name="usable-vote"></a>
## Which sender benefits from the shortest representation?

**Paired experiment** — Making one message shorter can help a different receiver, leave a reference waiting for the same entry or increase the length of another message. The time when the vote becomes usable can differ from its arrival time.

**Experiment** — For each sender, compare the same openings under unchanged encoding, a reversible opcode exchange and an independently decodable vote. Hold the mark fixed. Repeat with the mark changed at the same width. Log the previous entry, vote, restore and acknowledgment at every receiver. Recompute the maximum after each change.

**Keep fixed** — Show that every displaced opcode still has an inverse chosen from authenticated information. State exactly which variant changes the need for earlier context. Compare transmitted bytes, installation times, first usable votes and last returns separately, including losses as well as gains.

**Stop if** the apparent saving relies on a noninvertible code, counts an unresolved vote, changes two variables without controls or measures only a sender’s upload completion.

[Krasic et al. 2022](papers.md#qpack) · [Kaspi et al. 2014](papers.md#instantaneous-coding) · [Etezadi et al. 2014](papers.md#burst-recovery) · [Lumezanu et al. 2010](papers.md#informed-marking) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`62127452`](submissions.md#s-62127452) · [`4629e43b`](submissions.md#s-4629e43b) · [`6e19a967`](submissions.md#s-6e19a967)

[Ack binding](concepts.md#ack-binding) · [Blocked decoding](concepts.md#blocked-decoding) · [Context synchronization](concepts.md#context-synchronization) · [Event order](concepts.md#event-order) · [Paired comparison](concepts.md#paired-comparison) · [Wire encoding](concepts.md#wire-encoding)

<a name="packet-order"></a>
## When can a shorter vote delay agreement?

**Queue experiment** — A backup can save one byte by using its sender identity to distinguish opcodes. Saving that byte can let its frame reach the receiver ahead of a packet needed to decide.

**Experiment** — Replay two sender policies on the same workload. Log the first receiver whose callback order differs. Track the required reply to its position in the queue, its effect on the last node, and the corresponding behavior maximum. Check the nearby case where only the order of two releases changes.

**Keep fixed** — Round-trip every payload for each source, including a message displaced from a short code. Prove the authenticated identity used to select the inverse agrees with the sending identity. Consensus must tolerate every admissible order.

**Stop if** decoding needs a timing assumption, the receiver cannot tell which sender chose the opcode, or changing widths also changes the evidence needed for the decision.

[Graham 1966](papers.md#list-schedules) · [Dean et al. 2013](papers.md#tail-at-scale) · [Halpern et al. 1992](papers.md#sequence) · [Krasic et al. 2022](papers.md#qpack) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`42bb3623`](submissions.md#s-42bb3623) · [`505094bd`](submissions.md#s-505094bd) · [`01d52cd0`](submissions.md#s-01d52cd0)

[Blocked decoding](concepts.md#blocked-decoding) · [Event order](concepts.md#event-order) · [Receipt evidence](concepts.md#receipt-evidence) · [Scheduling anomaly](concepts.md#scheduling-anomaly) · [Timing margin](concepts.md#timing-margin) · [Wire encoding](concepts.md#wire-encoding)

<a name="rare-losses"></a>
## How much can a higher win count hide?

**Paired replication** — Shortening references at every backup can win more comparisons but lose more time overall. A fixed workload budget also leaves uncertainty about rare expensive outcomes.

**Experiment** — Keep ties as a separate count. Increase the allowed gap from zero until both policies cover the same fraction of paired suites. Then sum the exact savings and losses in nanoseconds. Repeat on new draws and vary when other senders’ proposals become available.

**Keep fixed** — Use identical workloads for competitors. Treat a full suite as the unit of comparison, account for all failed runs and compute each maximum before taking the paired difference. Distinguish the search sample from a fresh comparison.

**Stop if** a policy requires omitting failed suites, separate competitors receive different inputs, or a claimed bound on a production result uses only a sampling error estimate.

[Dolan et al. 2002](papers.md#performance-profiles) · [Glasserman et al. 1992](papers.md#common-random-numbers) · [Dean et al. 2013](papers.md#tail-at-scale) · [`42bb3623`](submissions.md#s-42bb3623) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`4629e43b`](submissions.md#s-4629e43b) · [`3cefc635`](submissions.md#s-3cefc635)

[Paired comparison](concepts.md#paired-comparison) · [Performance profile](concepts.md#performance-profile) · [Progress estimation](concepts.md#progress-estimation) · [Sampling risk](concepts.md#sampling-risk) · [Scheduling anomaly](concepts.md#scheduling-anomaly) · [Timing margin](concepts.md#timing-margin)

<a name="sensitivity-mixture"></a>
## When does a different mix of timing errors reverse the ranking?

**Sensitivity experiment** — One schedule can reduce failures from a shifted release yet increase failures from a changed advertisement width. Counting every parameter equally and counting each family of changes equally can recommend different schedules.

**Experiment** — For each schedule, hold one workload fixed per opening. Change a single ordinary advertisement by one byte or a single release step by 500 ns, in either direction. Divide each count by the number of tests in that family. Vary the weight on widths from zero to one. Find the crossover separately for local action changes and horizon misses.

**Keep fixed** — Specify the perturbations and denominators before comparing the results. Keep changed choices, extra callbacks and horizon misses distinct. For compound changes, run a separate test because one-component counts do not determine the joint effect. Verify correctness for every admissible order.

**Stop if** the preferred schedule depends on an unstated distribution, changing a parameter also changes the workload, or an experimental horizon is treated as a protocol deadline.

[Davis et al. 2007](papers.md#interference-budget) · [Alizadeh et al. 2012](papers.md#bandwidth-headroom) · [Alizadeh et al. 2010](papers.md#incast-jitter) · [Aggarwal et al. 2000](papers.md#pacing-synchronization) · [`3cefc635`](submissions.md#s-3cefc635) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`4629e43b`](submissions.md#s-4629e43b) · [`fdc67f8d`](submissions.md#s-fdc67f8d)

[Event order](concepts.md#event-order) · [Input pacing](concepts.md#input-pacing) · [Paired comparison](concepts.md#paired-comparison) · [Sensitivity analysis](concepts.md#sensitivity-analysis) · [Timing margin](concepts.md#timing-margin)

<a name="restoration-residual"></a>
## Who still benefits when the full vote is sent?

**Conditional timing experiment** — A later full vote races with a reference or other evidence that may already have resolved the wait. A recipient that was waiting at the start can finish before the full vote reaches it. Extra packets can also delay a different receiver’s critical acknowledgment.

**Experiment** — Try a fixed release after two, three and four local callbacks. At the release event separate recipients already able to proceed from those still waiting. In a paired replay track when each could first count the vote, what other evidence became available, how much queue work the extra packet added and the four behavior maxima. Include recipients outside the waiting set in the final score.

**Keep fixed** — Use receiver state only in offline analysis unless the sender has authenticated feedback. Preserve every terminal disclosure and eventual delivery obligation. A reference and a full marked vote can have different effects, so compare first usable evidence under the same rule before measuring changes to the rule.

**Stop if** a proposed cancellation assumes the sender observes a remote completion, the analysis credits every delivered copy as a saved wait, or recovery still requires an omitted packet.

[Wang et al. 2019](papers.md#delayed-replication) · [Alizadeh et al. 2012](papers.md#bandwidth-headroom) · [Alizadeh et al. 2010](papers.md#incast-jitter) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`42bb3623`](submissions.md#s-42bb3623) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`531e11b1`](submissions.md#s-531e11b1) · [`188b4c04`](submissions.md#s-188b4c04) · [`1f095b44`](submissions.md#s-1f095b44)

[Deferred vote](concepts.md#deferred-vote) · [Delayed correction](concepts.md#delayed-correction) · [Delayed replica](concepts.md#delayed-replica) · [Incast](concepts.md#incast) · [Paired comparison](concepts.md#paired-comparison) · [Queue headroom](concepts.md#queue-headroom)

<a name="two-interpretations"></a>
## Can two incomplete rosters exclude every rival?

**Proof comparison** — A receiver sees an unresolved endorsement from 1, which advertises b and can only hide a vote different from b. An outsider votes for b. One roster uses the endorser and another substitutes the outsider. Neither receipt tells the receiver the hidden vote.

**Experiment** — Take distinct x, b and z. Use 01256 for x with a hidden z at 1 and 02356 with a real b at 3. For a rival b, rename only the vote at 1 to x. For a rival z, rename b votes to x. Check which genuine rival vote a single fixed choice would erase. Then compare two receivers each using both rosters.

**Keep fixed** — Prove that every rival still has its supporting votes and marks in the chosen interpretation. Recheck row guards, honest origin and all switching cases. For two such receivers, establish a shared genuine advertisement before using a joint map. Reconstruct recovery from the original disclosures.

**Stop if** the required map changes a genuine rival vote, a common backup depends on a faulty sender, or recovery needs a packet created only by the map.

[Bouajjani et al. 2018](papers.md#renaming-violations) · [Halpern et al. 1990](papers.md#joint-views) · [Guerraoui et al. 2010](papers.md#abstract-bft) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`6e19a967`](submissions.md#s-6e19a967) · [`4629e43b`](submissions.md#s-4629e43b) · [`1f095b44`](submissions.md#s-1f095b44)

[Deferred vote](concepts.md#deferred-vote) · [Joint binding](concepts.md#joint-binding) · [Origin evidence](concepts.md#origin-evidence) · [Protocol refinement](concepts.md#protocol-refinement) · [Row reuse](concepts.md#row-reuse) · [Value renaming](concepts.md#value-renaming)

<a name="one-more-backer"></a>
## What can a disagreement prove when only two supporters remain?

**Recovery experiment** — A voter can change its commitment. Counting its earlier vote requires evidence that the old vote still matters. Conversely a disclosed disagreement can rule out a case without contributing a third matching vote.

**Experiment** — At seven senders let 5 and 6 be the two ordinary supporters outside 0 and 1. Test the three sets obtained by adding 0, 1 and a distinct follower d separately. If neither supporter is honest, all three added senders must be honest. Give 1 and d unequal explicit votes and a terminal no-commit disclosure from d. Trace exactly which competing outcomes this excludes.

**Keep fixed** — Give each added sender its own distinct-sender threshold proof. Justify why the competing outcome requires compatible votes from 1 and d, accounting for a possible switch and for reports that carry no vote. Prove that a genuine recovering node eventually receives every required disclosure.

**Stop if** the allegedly terminal record is inferred from silence, d already belongs to the two supporters, or the contradiction assumes the very support it is meant to prove.

[Gray et al. 2006](papers.md#paxos-commit) · [Crain 2020](papers.md#auxiliary-views) · [Malkhi et al. 1998](papers.md#byzantine-quorums) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460) · [`42bb3623`](submissions.md#s-42bb3623) · [`1f095b44`](submissions.md#s-1f095b44)

[Auxiliary vote](concepts.md#auxiliary-vote) · [Backup switch](concepts.md#backup-switch) · [Excluded fault](concepts.md#excluded-fault) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence) · [Recovery threshold](concepts.md#recovery-threshold)

<a name="pooled-receipts"></a>
## Which facts survive when a sender’s private view is hidden?

**Evidence audit** — A marked sender may know the primary value it saw. The recipient of its short reply can have a different primary advertisement. The reply might still exclude a conflicting outcome even when it leaves the sender’s exact value unresolved.

**Experiment** — Keep the local input, packet order and choices fixed at one receiver. Change only the primary value seen by the endorser. Record three conclusions separately. Can the receiver name the hidden value, prevent a competing acknowledgment, or justify a later recovery proposal? Repeat after the sender discloses its exact vote.

**Keep fixed** — For a claim about executions, realize both histories under the same protocol and fault budget. For a claim about an abstract guard, give the exact sender facts and the implication they refute. Prove the positive implication on all admissible histories, including receivers with no early shortcut.

**Stop if** the alleged local proof pools another process’s private view, the two executions differ at the receiver, or a later disclosure is used to justify an earlier action.

[Halpern et al. 1990](papers.md#joint-views) · [Moses 2016](papers.md#action-preconditions) · [Crain 2020](papers.md#auxiliary-views) · [Gray et al. 2006](papers.md#paxos-commit) · [`4629e43b`](submissions.md#s-4629e43b) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`42bb3623`](submissions.md#s-42bb3623) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`62127452`](submissions.md#s-62127452) · [`1f095b44`](submissions.md#s-1f095b44)

[Ack binding](concepts.md#ack-binding) · [Auxiliary vote](concepts.md#auxiliary-vote) · [Distributed knowledge](concepts.md#distributed-knowledge) · [Indistinguishability](concepts.md#indistinguishability) · [Local knowledge](concepts.md#local-knowledge) · [Receipt evidence](concepts.md#receipt-evidence)

<a name="restored-index"></a>
## What can a receiver use when a restoration overtakes its hint?

**Message audit** — An endorser can compare its own decoded index with a frozen vote and mark. A recipient of that index can still have an empty entry, a prefix of the value or a complete entry awaiting validation.

**Experiment** — Fix a positive vote x and the matching mark. Deliver the claim, an index, a complete hint and an independent explicit resend in different orders. Try a partial hint with two possible suffixes. Record the first callback at which the implementation can justify x and the first at which it may count the mark.

**Keep fixed** — Check the exact source, entry, value and mark on the sending path. At the receiver prove what is retained, whether a blocked message is retried and which later disclosure suffices if no retry happens. Include a receiver that saw another primary advertisement.

**Stop if** the argument needs the sender’s table at the receiver, a partial prefix admits another value, or progress relies on an unsupported retry.

[Spring et al. 2000](papers.md#shared-cache) · [Yu et al. 2013](papers.md#instant-decode) · [Srinath et al. 2007](papers.md#feedback-prefetch) · [`42bb3623`](submissions.md#s-42bb3623) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`1f095b44`](submissions.md#s-1f095b44)

[Blocked decoding](concepts.md#blocked-decoding) · [Context synchronization](concepts.md#context-synchronization) · [Deferred vote](concepts.md#deferred-vote) · [Instant decoding](concepts.md#instant-decoding) · [Receipt evidence](concepts.md#receipt-evidence)

<a name="ninth-position"></a>
## When does keeping position 17 early justify deferring position 9?

**Coverage experiment** — At sender 6, sending 9 through 16 together covers an old gap. It pushes position 17 into the last batch. Saving 9 for that batch instead keeps 17 at the middle release but moves seven other positions one validation later.

**Experiment** — Compare 2–8, 9–16, 17–24 with 2–8, 10–17, then 9 plus 18–24. Force the needed position to be 9, 12 or 17 in turn. Count references that are usable at the first demand, votes sent in full, changed acknowledgment times and changes to the last honest completion.

**Keep fixed** — Show how the sender chooses and reindexes the retained older value from local history. Recheck the packet budget, ordering and full-value fallback. Justify any proposed demand by a feasible opening. Use paired maxima across all four behaviors.

**Stop if** the position can never be requested at the proposed step, the receiver lacks the corresponding entry, or a gain at one callback vanishes at the last required completion.

[Khuller et al. 1999](papers.md#budgeted-coverage) · [Srinath et al. 2007](papers.md#feedback-prefetch) · [Yu et al. 2013](papers.md#instant-decode) · [`222424fb`](submissions.md#s-222424fb) · [`531e11b1`](submissions.md#s-531e11b1) · [`d956fac3`](submissions.md#s-d956fac3) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`1f095b44`](submissions.md#s-1f095b44)

[Coverage by deadline](concepts.md#coverage-by-deadline) · [Hint streaming](concepts.md#hint-streaming) · [Paired comparison](concepts.md#paired-comparison) · [Prefetch timeliness](concepts.md#prefetch-timeliness) · [Validation spread](concepts.md#validation-spread)

<a name="callback-crossover"></a>
## How much spacing actually reverses a pair of replies?

**Queue experiment** — A one-byte saving changes an upload by 80 ns per copy. A competing reply that reaches the receiver first can occupy a 40,000 ns callback. The same spacing can hold up a voter that needs the reserve reply.

**Experiment** — Replay the race between 3 and 5 at receiver 0 and the two needed votes at receiver 1. Hold other releases fixed. Sweep extra work in 500 ns steps on both sides of each order change. Then rerun complete paired suites, varying width and spacing separately and together.

**Keep fixed** — Separate the threshold for overtaking from the first changed acknowledgment and the first changed maximum. Use queue observations only to diagnose traces. Implement a bounded rule using facts available at the sender. Check losses and fresh samples as well as wins.

**Stop if** the rule reads another node’s queue, depends on a hidden behavior label, or saves one callback at the cost of a worse final maximum across the paired suites.

[Lundqvist et al. 1999](papers.md#timing-inversion) · [Montazeri et al. 2018](papers.md#homa) · [Perry et al. 2014](papers.md#fastpass) · [`188b4c04`](submissions.md#s-188b4c04) · [`42bb3623`](submissions.md#s-42bb3623) · [`d956fac3`](submissions.md#s-d956fac3) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`1f095b44`](submissions.md#s-1f095b44)

[Critical path switch](concepts.md#critical-path-switch) · [Input pacing](concepts.md#input-pacing) · [Paired comparison](concepts.md#paired-comparison) · [Preemption lag](concepts.md#preemption-lag) · [Queue headroom](concepts.md#queue-headroom)

<a name="checkpoint-order"></a>
## Which orders can the membership test safely forget?

**Prefix audit** — The send rule inspects validated advertisements and a fresh vote. One audit compares it with an exact sequence that includes a local checkpoint. A second comparison keeps only the first two advertisers. They can disagree about the same callbacks.

**Experiment** — At 3 and 4 put the predecessor first, then 0, then 1. Insert the checkpoint before each advertisement. Swap the last two advertisements. Recompute the first available action after every prefix before comparing the tests. Repeat with duplicate values and delayed validation.

**Keep fixed** — Prove which prefixes the real implementation can reach. For each pair proposed for pruning, check enabled actions in both orders and equality of relevant state after both. Preserve actual clocks and queue order if the claim concerns completion time.

**Stop if** the test holds the vote fixed despite an earlier enabled action, omits a checkpoint that changes the first send, or treats equality of one guard as equality of queue states.

[Flanagan et al. 2005](papers.md#dynamic-por) · [Lundqvist et al. 1999](papers.md#timing-inversion) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`d956fac3`](submissions.md#s-d956fac3) · [`188b4c04`](submissions.md#s-188b4c04) · [`1f095b44`](submissions.md#s-1f095b44)

[Event independence](concepts.md#event-independence) · [Event order](concepts.md#event-order) · [Local knowledge](concepts.md#local-knowledge) · [Verification](concepts.md#verification)

<a name="third-symbol"></a>
## Can any two symbolic reports exclude a second answer?

**Evidence test** — With two symbolic senders, three explicit reporters and a faulty primary in at least one of the two outside histories consume all four available fault positions. A third symbolic role can leave room for a sender to change its candidate set.

**Experiment** — At receiver 6 compare all three sets, then every pair. Try {x, a}, {x, y, b} and {x, y, c}. Let the first sender show {y, a} only to 6 in the other history. Finally try three sets {x, zᵢ} where each honest sender voted for its own distinct zᵢ.

**Keep fixed** — Establish which complete sets the receiver can authenticate before acting. Prove that recovery excludes a rival with arbitrary honest votes, including different hidden values. Account for a failed test and a restoration that is late or absent.

**Stop if** a faulty reporter can remove the rival on both comparisons, the receiver needs an unavailable suffix, or the proof counts an honest vote for x merely because every pair agrees on x.

[Kosut et al. 2008](papers.md#sensor-ambiguity) · [Anilkumar et al. 2025](papers.md#byzantine-functions) · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460) · [`1f095b44`](submissions.md#s-1f095b44)

[Deferred vote](concepts.md#deferred-vote) · [Fault sets](concepts.md#fault-sets) · [Joint binding](concepts.md#joint-binding) · [Recovery evidence](concepts.md#recovery-evidence) · [Robust decoding](concepts.md#robust-decoding)

<a name="middle-branch"></a>
## Can one recovery return be replayed on both sides?

**Proof obligation** — Suppose one outside execution can reproduce a middle return of x and the other can reproduce a middle return of y. These separate matches allow agreement on both sides. A contradiction needs the same return in both comparisons.

**Experiment** — Select one all-proposed point of positive weight in a fair middle trace. Follow one returning descendant back through the actual polls and local choices. Match every dependency of that branch in two outside histories with a fixed faulty pair in each. Repeat for a relay that omits the vote of someone other than its recipient.

**Keep fixed** — Provide a related abstract trace that records the real return events and satisfies validation spread. Check the oracle calls and conflicting sender identities jointly. In each outside execution reach the early observation and the replayed observation on the same path.

**Stop if** the replays require different random outcomes at the returning node, a sender must become faulty after it speaks, or a required oracle reply cannot occur on that path.

[Goren et al. 2022](papers.md#probabilistic-views) · [Blum et al. 2020](papers.md#adaptive-isolation) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`4629e43b`](submissions.md#s-4629e43b) · [`505094bd`](submissions.md#s-505094bd)

[Branch replay](concepts.md#branch-replay) · [Execution merging](concepts.md#execution-merging) · [Local knowledge](concepts.md#local-knowledge) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Protocol refinement](concepts.md#protocol-refinement)

<a name="two-options"></a>
## Can two recipients clear their options separately?

**Proof obligation** — A refusal by 3 can coexist with a preliminary reply to 6. Adding a second option for 5 creates a case in which 3 has ruled out only one reply and the other recipient has ruled out its own ordinary commitment.

**Experiment** — Test each recipient separately. Then let 5 be silent and 3 rule out only the option for 5. Give 6 a preliminary reply and a subsequent ordinary negative. Compare the result with requiring all releases or all negatives. Finally remove the row from 5 in the receipt meant for 6.

**Keep fixed** — For each possible recipient, show that a genuine return excludes every five-person cut. After all honest terminal records arrive, reconstruct a compatible witness for every open value. Check that each receipt covers its entire roster except its own recipient.

**Stop if** a clearance for 5 can erase an outstanding reply to 6, recovery waits for a faulty participant, or the required row is missing when the intended recipient is faulty.

[Shrestha et al. 2025](papers.md#sailfish) · [Suri-Payer et al. 2021](papers.md#basil) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`1f095b44`](submissions.md#s-1f095b44) · [`e585fa7a`](submissions.md#s-e585fa7a) · [`7b296f3c`](submissions.md#s-7b296f3c) · [`e9199953`](submissions.md#s-e9199953)

[Conditional denial](concepts.md#conditional-denial) · [Quorum intersection](concepts.md#quorum-intersection) · [Recovery evidence](concepts.md#recovery-evidence) · [Refusals](concepts.md#refusals) · [Tentative ack](concepts.md#tentative-ack)

<a name="late-upgrade"></a>
## What survives an acknowledgment delivered out of order?

**Evidence test** — Only 6 can use the first acknowledgment from 3. The ordinary one may reach 5 first. Keeping just the first or last packet can lose usable evidence, while counting packets can turn four senders into an apparent five.

**Experiment** — At 5 and 6 vary the order of the two packets from 3. Deliver the last ordinary reply from another sender afterwards. Omit it on a second pass. Finally let 6 answer before it records its own commitment.

**Keep fixed** — Prove that every counted acknowledgment authorizes this recipient, value and group. Preserve ordinary evidence across reordering and preserve earlier receipts for recovery. Make every return include the receiver’s full commitment and five distinct identities.

**Stop if** an ineligible packet triggers a return, two packets from 3 fill two positions, or a late weaker packet can hide the ordinary reply when no further messages from 3 are due.

[Polyanskii 2026](papers.md#vantage) · [Duan et al. 2014](papers.md#bchain) · [`4629e43b`](submissions.md#s-4629e43b) · [`188b4c04`](submissions.md#s-188b4c04) · [`218e05be`](submissions.md#s-218e05be) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`7b296f3c`](submissions.md#s-7b296f3c) · [`c5470785`](submissions.md#s-c5470785)

[Designated voter](concepts.md#designated-voter) · [Local knowledge](concepts.md#local-knowledge) · [Receipt evidence](concepts.md#receipt-evidence) · [Recipient upgrade](concepts.md#recipient-upgrade) · [Tentative ack](concepts.md#tentative-ack)

<a name="one-anchor"></a>
## Which acknowledgment needs its exact roster?

**Proof obligation** — A receiver with four remote acknowledgments still has to bind a value before freezing its own state. At 3 the label from 4 may be enough. At 4 the label from 6 may be enough. The reason for each fallback is different.

**Experiment** — At 3 insist on 02356 from 4 and ignore only the label on 5’s reply. If 4 is faulty, try the designated vote of 3. At 4 insist on 02346 from 6 and ignore only the label on 5’s reply. Fault 3 and 6 together and check how 5’s report can still fit 03456. Then try 02356 at both anchors.

**Keep fixed** — Prove the existence of an ordinary witness for x at every genuine late signer, including when the only named sender is faulty. Show that a new certificate family cannot produce the same labels without that witness. Preserve the four distinct remote identities, the genuine local commitment and its later disclosure.

**Stop if** a genuine signer can name a different value under the same observations, the proof depends on a missing sender, or recovery admits five negatives after a genuine return.

[Babel et al. 2025](papers.md#mysticeti) · [Enes et al. 2020](papers.md#atlas-fast) · [`3cefc635`](submissions.md#s-3cefc635) · [`4629e43b`](submissions.md#s-4629e43b) · [`1f095b44`](submissions.md#s-1f095b44) · [`e9199953`](submissions.md#s-e9199953)

[Ack binding](concepts.md#ack-binding) · [Designated voter](concepts.md#designated-voter) · [Indirect certificate](concepts.md#indirect-certificate) · [Recovery evidence](concepts.md#recovery-evidence) · [Retained evidence](concepts.md#retained-evidence)

<a name="last-receiver"></a>
## Can changing one byte help a receiver that lacks a vote?

**Evidence test** — At participant 5, acknowledging its own row 02356 and explicitly acknowledging 02345 each cost one payload byte in Two rosters. The second label includes 4. A late 4 may still lack the vote from 2 that would let it build an ordinary certificate by itself.

**Experiment** — Give 5 the votes of 0, 2, 3 and 4 and both rows. Delay the vote from 4 at 6 and the vote from 2 at 4. Let 6 acknowledge 02356. Alternate only 5’s choice between 02356 and 02345. Restore the observed 02346 at 6 as a control. Check which choice can be made on the first eligible send.

**Keep fixed** — Use only the sender’s actual local observations and equally long packets. Prove the receiver rule on all fault sets, including when both 0 and 3 equivocate. Find a reachable schedule and compare the last completion, the class maximum and the paired aggregate while preserving the same pacing.

**Stop if** the required first-send choices never coexist, the alternative label is not usable before 2 arrives, or all gains vanish at the class maximum.

[Merideth et al. 2009](papers.md#wan-change) · [Gnan et al. 2026](papers.md#adaptive-bqs) · [`188b4c04`](submissions.md#s-188b4c04) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`d956fac3`](submissions.md#s-d956fac3) · [`1f095b44`](submissions.md#s-1f095b44) · [`e9199953`](submissions.md#s-e9199953)

[Critical path switch](concepts.md#critical-path-switch) · [Event order](concepts.md#event-order) · [Indirect certificate](concepts.md#indirect-certificate) · [Paired comparison](concepts.md#paired-comparison) · [Quorum choice](concepts.md#quorum-choice)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
