# Evidence and recovery in a short opening

[Library](README.md) · [Evidence](COMMONS.md) · [Original files](COMMONS.md#experiment-files)

Each chapter preserves an earlier report. Its filename and digest identify the original standalone article. Section headings and links here follow the combined report.

<a name="contents"></a>
## Chapters

- [Where a faster ConsensusFast decision can safely come from](#part-evidence)
- [What recovery must remember](#part-recovery)
- [Six explicit endorsements and a seventh sender](#part-recovery-sets)
- [Why a backup cannot simply acknowledge four reports](#part-absent-primary)
- [Can five votes at one receiver be impossible at another?](#part-witnesses)
- [When does a vote with no value count?](#part-deferred)
- [What does a deferred vote cost?](#part-symbol)
- [How early can one relay help?](#part-relay-floor)
- [When is a report worth more than another vote?](#part-report-timing)

<a name="part-evidence"></a>
## Where a faster ConsensusFast decision can safely come from

[Original evidence.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/evidence.md) · `sha256:e4c84b143972b9237bfca9d6d6ad83793b0b5ad865495e1670e69cef786bf4fa`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The starting point is the promoted [four-case scan](https://github.com/Layr-Labs/consensus-fast-public/commit/7a4601688c8bc3511b0196e2d10d45011b8b2362), submission [6dcbb17a](submissions.md#s-6dcbb17a). It extends the [whole-value ordering](https://github.com/Layr-Labs/consensus-fast-public/commit/3c21fee809757752b5f0a971c4dc64ce6f6a8e44) in [aa4d049d](submissions.md#s-aa4d049d). The model below uses seven nodes, two Byzantine designations and five honest participants. The proof still has to cover every admissible committee and fair execution.

### What a proposed four-acknowledgement rule would leave unresolved

The following thought experiments concern hypothetical shortcuts. The released protocol checks stronger evidence. Neither example establishes a failure in the submitted implementation.

A report says how a participant voted or which candidates its row covers. An acknowledgement says the sender fixed a commit. The fallback distinguishes these facts. A node that gave up on committing can move on after seeing five states in opposition. A decision backed by five matching commitments intersects every such set in at least three participants. At most two can be Byzantine. Reducing one side to four removes the honest intersection guarantee.

Suppose X and Y are faulty. Honest A, B and C and the two faulty senders supply coherent rows for v. Only A and B receive enough of these reports to commit. A sees acknowledgements from A, B, X and Y. Delay A and B's full states. C, D and E give up on that path and the two faulty senders tell them the same thing. The five negative states remove the existing guarantee that recovery will carry v. A row sender need not have positively voted for v. A stronger check on the candidate part of A's certificate alone does nothing to rule out those five states.

See [the fallback rules](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L4153-L4174) and [the proof of honest overlap](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/DasSafety2.lean#L2024-L2056). The mixed voter and row guards introduced by [submission 0b3c1c09](https://github.com/Layr-Labs/consensus-fast-public/commit/e90cc7da49acb98c2baeea70f04051a0d51539bb) retain five distinct reports.

#### A provisional acknowledgement can still leave two possible answers

Consider one participant C allowed to issue an optimistic acknowledgement on four reports. Assume a decision requires that message from C, four ordinary acknowledgements and a five-report certificate. Keep the current ability to count acknowledgements for the same value from different rosters.

* In a middle execution A and B are faulty. C and X vote for v. D, E and Y vote for u. A and B feed votes for v to C, so C sees A, B, C and X and issues its provisional acknowledgement. They feed votes for u to Y, so Y sees A, B, D, E and Y and commits to u. A and B then disappear. In a fair execution in which D and E terminate, fix a finite prefix ending in their decision.
* In a second execution X and Y are faulty and can reproduce the middle execution for C, D and E. A and B are honest voters for v whose messages to D and E are delayed. A and B can obtain five votes for v, four ordinary acknowledgements from A, B, X and Y, and the provisional acknowledgement from C.
* In a third execution C and X are faulty and reproduce the middle execution for D, E and Y. A and B are now honest voters for u whose messages to D and E are delayed. A and B can obtain five ordinary acknowledgements for u from A, B, C, X and Y. Y's honest acknowledgement came from the other roster.

D and E cannot distinguish that finite prefix from the other two if all other messages and random responses agree. A full argument must also justify each prefix under the action rules, fallback protocol and stochastic liveness assumptions. This argument concerns those specific fast rules. A proposed change that binds every acknowledgement to a roster, adds stronger evidence, or changes recovery needs a fresh analysis. One safe way to count four remote acknowledgements is to include the receiver's own distinct, irrevocable commit as the fifth state. The time saved depends on when its loopback is serviced.

### What the timing numbers mean

According to the [performance profile](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/performance-evaluation.md), processing one message takes 40 microseconds. One extra byte of a broadcast takes 80 nanoseconds per serial copy. At the final receiver a byte saved across six uploads and one download can save 560 nanoseconds when nothing else is queued. A single additional message can cost much more. A timing estimate should only affect when a node proposes or sends. The authenticated reports and quorum checks still decide what the node can safely accept.

A conditional calculation explains one recurring time. Suppose the last broadcast recipient must process all six peer votes. If each sender must first process the 31 new validations and five remote inputs, the earliest vote starts at 50,021,600 + 36 × 40,000 = 51,461,600 ns. A separate minimum-size vote to the last peer needs six 71-byte uploads, one 71-byte download and one propagation delay. Once the first vote arrives the receiver needs six message steps. Including initialization gives 51,461,600 + 7 × 71 × 80 + 50,000,000 + 6 × 40,000 + 10,000 = **101,751,360 ns**. Earlier sends, a different packet schedule or a different decision rule can change this calculation.

An independent approximate queue model reproduced the four public maxima of `7a46016` at 101,751,360, 151,814,080, 151,802,880 and 101,678,000 ns in profile order, giving 121,759,536 ns weighted. Matching these maxima does not establish per-execution fidelity. In 350 synthetic sets of 84 executions using independent random ranks, replacing votes and rows of 130 or more wire bytes with 72-byte frames saved about 2,528 ns on average in the weighted score. The median saving was 1,360 ns. This hypothetical compression quantifies a specific source of delay. There is no demonstrated lossless codec achieving it. Smaller packets sometimes changed which report was processed first and increased latency.

### Two experiments worth separating

* **Reuse an earlier nomination.** If the sender already announced the exact candidate that makes a row large, test omitting it from the row and referencing that announcement. Check both delivery orders, including a missing announcement followed by a full resend. The receiver needs to reconstruct exactly the row an honest sender cast.
* **Change who waits for whom.** In [the five-report check](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L3620-L3667), some voters wait for earlier members of a fixed order. A cyclic priority among the first three could still ensure that for each voter pair at least one needs the other’s report. Keep all three ahead of the fourth for compatibility with the other guards. Test the worst receiver across all fault pairs before investing in the proof. In 4,000 synthetic withholding sets, both cyclic variants increased the average worst completion time by more than 2,500 ns. The [pairwise proof](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/DasSafety2.lean#L1481-L1530) explains which comparison would have to change.

The benchmark uses fixed operation costs, a delivered-wire-byte ledger, ideal primitives and a trusted compiler, runtime and scheduler. The estimates are for this synthetic workload. They give neither a universal latency bound nor a production performance claim.


[Proof guide](model.md) · [Sender coverage and message ordering](proof-experiments.md) · [Submission studies](submissions.md)

### Check the omitted identities

When a report intentionally leaves several possible groups open, compare all pairs of interpretations after removing the reporter. The [enumeration](rosters.md) checks a concrete overlap condition. If the participant in common sends only a piece of the value, [one honest witness may not identify the value](fragments.md). These finite tests neither check the transitions that create reports nor establish a Lean certificate.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-recovery"></a>
## What recovery must remember

[Original recovery.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/recovery.md) · `sha256:08f1812b27134534c31006c0bd92010661a306b17e2102b37ba13cdac22a3bab`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose a node sends a provisional preference for **x** as soon as a primary advertisement arrives. It can still cast a different binding vote later. Can another participant use the preference as its seventh vote?

In the version studied here, that change would break the argument that a later honest candidate must equal the early decision. The following example shows exactly where the argument runs out. It concerns a hypothetical change to [5be852ee](submissions.md#s-5be852ee). The published [unanimity rule](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3835-L3839) requires seven binding votes.

### A schedule to test

Let 0 through 4 be honest and 5 and 6 Byzantine. Every honest participant validates two distinct proposals **x** and **y**. Assume that an early preference from 1 may satisfy the amended rule at 0. A later, different vote by 1 still counts as an ordinary positive vote everywhere else. Keep the group and lock recovery rules unchanged.

| Sender | Message available to 0 | Binding vote available to 1 through 4 |
|---|---|---|
| 0 | x | x |
| 1 | Provisional x | y |
| 2, 3, 4 | x from each | x from each |
| 5, 6 | x from each | y from each |

One way to arrange the honest choices uses the [priority selectors](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3481-L3511). Give 1 its own advertisement for **y** and 0’s advertisement for **x**. After it sends the proposed preference, deliver 0’s vote before 1’s local hint. Give 2 both advertisements before 0’s vote. Let 3 and 4 see 0’s advertisement and their local checkpoints before that vote. Delay 1’s actual vote to 0. No honest identity is forged.

Now 0 can return **x** under the proposed rule. Each of 1 through 4 sees four votes for **x** and three for **y**. With no rows, neither reaches the five required by [the local commit test](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3710-L3722).

### Follow the open commitment

Assume a finite prefix lets the honest participants finish their round-zero recovery trigger. Their ordinary messages from earlier steps can still be delayed. In particular, delay 0’s full group state and its candidate. The following events concern the other four honest receivers.

1. Each reports that it made no group commitment. Deliver those four states to all four receivers. Add a report from 5 claiming a commitment to **y** by the group {1, 2, 3, 4, 5}. The claim is a message from 5 alone.
2. There are five states. Only four oppose **y**, fewer than the five needed to close it. The purported group has size five. Under [the open-list and backing tests](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3817-L3827), **y** remains open. Its backers are 1, 5 and 6.
3. The weak threshold is three. Each receiver has validated **y**. The [nonempty branch of candidate selection](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L4155-L4167) can choose **y**. A change that only affects the empty-list fallback never runs here.
4. The four honest candidates for **y** and one from 5 can support [positive marks](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3848-L3874). Four such marks plus one from 5 can support a conflicting decision at 1.

The key gap appears at step 3. A weak quorum contains an honest reporter. In this example the only honest reporter for **y** is 1, and 1 was allowed to change its mind. [The existing lemma about candidates](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/DasSafety2.lean#L1118-L1145) uses a binding vote by **every** honest participant.

This is a hand analysis with an explicit recovery-prefix assumption. A complete counterexample in Lean would have to construct a reachable execution of a precisely specified modified implementation. We have no such mechanization and make no claim of an error in the existing proofs or a general impossibility result.

### What would fix the argument?

For each proposed shortcut, ask whether the one honest member of a weak supporting set could be the sender allowed to change its mind. Excluding that sender from the supporting set raises a second question. Can a legitimate earlier commitment still provide the required support if two participants remain silent? Retaining safety by waiting forever would lose progress.

[Abraham and colleagues](papers.md#revisiting-recovery) show examples of both kinds of failure during leader changes. [Thelma](papers.md#thelma) compares the evidence available from two paths. [Ditto](papers.md#ditto) studies a handoff with different cryptographic assumptions. The useful common question is what an observer can safely infer about another participant’s earlier decision.

**Continue** · [Test a provisional preference](leads.md#provisional-recovery) · [Trace a nomination used as a reference](submissions.md#s-30d31164) · [Review recovery evidence](concepts.md#recovery-evidence)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-recovery-sets"></a>
## Six explicit endorsements and a seventh sender

[Original recovery-sets.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/recovery-sets.md) · `sha256:e72141b3d5f1bb8357a899cb7a0042897b5c6b85a580f27e76cfd4e941f0184d`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose a seven-participant protocol tolerates two Byzantine faults. The primary can resolve an endorsement that simply refers to its advertisement. A follower may need the actual value to learn whether that endorser saw the same advertisement. What can a recovering observer prove from five disclosures?

### A check on the sender sets

[Guerraoui and Vukolić, Property 2 and Theorem 5](https://vukolic.com/RQS-DC.pdf#page=33) give a useful diagnostic. Try representing the fastest evidence by the six identities that explicitly name a value. Use the same fast set twice, which Property 2 permits.

- Both fast sets are {0, 2, 3, 4, 5, 6}.
- A recovery set is {0, 1, 2, 3, 4}.
- Their common identities are {0, 2, 3, 4}. Two possible fault sets {0, 2} and {3, 4} cover the intersection.

That model of the evidence fails Property 2. The two fault sets belong to different possible histories. No history needs four Byzantine participants. Counting all seven senders instead leaves five common identities, which two pairs cannot cover. That arithmetic leaves a proof obligation. What durable fact did participant 1 contribute, and can every recovery observer use it?

The theorem concerns a particular fast consensus guarantee with distinct roles, at least two proposers and three learners, and eventual synchrony for termination. The calculation alone gives no lower bound on a participant’s return time in ConsensusFast.

### What evidence could survive recovery?

- [FinWhale, Definition 1 and rules on pp. 2:7–2:8](https://drops.dagstuhl.de/storage/00lipics/lipics-vol397-disc2026/LIPIcs.DISC.2026.2/LIPIcs.DISC.2026.2.pdf#page=7) uses six references at seven participants with two faults and one allowed straggler. Each names a block. When a leader equivocates, the conflicting blocks supply evidence that can change how a later validator counts possible faults. Can a mismatch between two authenticated reports establish the same fact locally?
- [Kudzu, Section 5.1, Lemmas 6–8](https://drops.dagstuhl.de/storage/00lipics/lipics-vol356-disc2025/LIPIcs.DISC.2025.42/LIPIcs.DISC.2025.42.pdf#page=12) bounds how many honest first votes can dissent from a fast result. Its own replica bound allows zero stragglers at seven with two faults. Once a faulty primary is established, which incompatible reports from distinct followers exhaust the remaining fault budget?
- [Kampa, Section 6, Table 7](https://ceur-ws.org/Vol-3460/papers/DLT_2023_paper_18.pdf#page=7) separates early return for a preferred bit from adopting that bit for fallback. With two Byzantine faults among seven, the early threshold is seven and adoption starts at three. Can all observers identify the same preferred value if the primary equivocates?
- [Vander Vos and Cason, Algorithm 1 and Lemma 2](https://arxiv.org/pdf/2608.13434#page=4) preserve a value identifier at a round transition. Their proof relies on more than five times as many replicas as faults. What must a participant record before sending its first recovery report if a full value arrives later?
- [Cohen et al., Section 2.1, condition N1](https://drops.dagstuhl.de/storage/00lipics/lipics-vol146-disc2019/LIPIcs.DISC.2019.12/LIPIcs.DISC.2019.12.pdf#page=9) compare nearby input vectors under split delivery. To test a proposed ambiguity, fix each shared honest observer’s messages, inputs and random choices. Can the two alleged executions still produce different permitted results? Their probability bound concerns synchronous binary agreement and joint halting.

### Try changing one voter

Open the [three-quorum explorer](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/013/#cover). Keep five participants in the recovery set and all seven in both fast sets. Then drop a participant in the recovery set from one fast set. Restore that participant and drop a participant outside the recovery set. Only one of the two changes reduces the intersection.

The explorer counts ordered pairs of possible fault sets of size zero, one or two. There are 29 such sets and 841 ordered pairs. For each intersection, count the common participants that the union of a pair misses. The [full table](COMMONS.md#file-covers.json) also restricts both sets to exactly two participants, as in the benchmark. There are 441 such pairs.

| Size of the shared set | Covers allowing up to two faults in each history | Covers with exactly two in each | Smallest number missed |
| ---: | ---: | ---: | ---: |
| 3 | 36 | 30 | 0 |
| 4 | 6 | 6 | 0 |
| 5 | 0 | 0 | 1 |

Here is a check by hand. For four shared participants, every cover must assign two of them to the first fault set and the other two to the second. The first pair has six choices. For five shared participants, four slots leave at least one identity outside the union. There are five choices of the survivor and six choices of the first pair, hence 30 closest pairs. A separate enumeration checked all 128 intersections against all 841 ordered pairs.

### A candidate rule for one symbolic voter

Consider a primary at 0. Participant 1 can send an authenticated message referring to the first advertisement from 0 that it accepted. The message leaves out that proposal’s bytes. For an honest primary this is easy to interpret. The hard case is an honest participant that receives a different value from 0. This is a design question for [binding](concepts.md#binding), even if every packet is authenticated.

One possible rule requires the primary’s advertisement and vote for the same value x, the symbol from 1 and an explicit endorsement of x by each participant from 2 to 6. An honest explicit endorser can mark x only when its actual vote is x and it saw the advertisement for x. Keep these facts frozen. Allow recovery to ask each follower for the marked value or an explicit statement that the follower made no such mark.

If 1 is honest and marked another value, then 0 must be faulty. At most one of the five explicit followers can also be faulty. Consequently at least four of them honestly marked x. If 0 is honest, an honest 1 using the symbol must instead have marked x. The distinction is useful because the recovery code can test *agreement of reports* without knowing which case actually occurred. Delivery of an unmarked report helps rule out a possible shortcut. Silence supplies no such information.

The counting test leaves several obligations open. A proof has to cover a faulty symbol sender, ordinary certificates that use different rosters, an honest node which never receives a faulty party’s report, late explicit retransmissions, and the recovery candidate of the symbolic voter itself. Check that the new rule preserves external validity and progress in each case. This page describes an investigation. The calculation above does not certify an executable rule.

[Research questions](leads.md) · [Bibliography](papers.md) · [Latest competition studies](submissions.md) · [Library home](README.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-absent-primary"></a>
## Why a backup cannot simply acknowledge four reports

[Original absent-primary.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/absent-primary.md) · `sha256:fe2dfed7db1a1f073f4eac658beb5a28d721317200504d13dbae002217ca426a`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A 40 μs message handler is worth saving when it holds up the first acknowledgment of a committee. One tempting shortcut lets a backup acknowledge four of five reports while the primary is missing. Waiting for five acknowledgments at the receiver still leaves a conflict with the separate seven-vote fast path.

The example below concerns a proposed change. It gives a conditional counterexample to that combination of return rules. It does not describe a flaw in an accepted protocol.

### The two fast histories

Number the seven participants 0 through 6. Use the same initial proposals, validations and independent early sends in the two histories. Give participants 0 and 2 distinct proposals y and x respectively. Both proposals can be valid everywhere.

* In the first history, the active roster is {2, 3, 4, 5, 6}. Participant 2 sends an early acknowledgment of x after support from {2, 4, 5, 6}. Participant 3’s advertisement is present, but its ballot is still missing. Participant 4 may be the second early acknowledger. The other acknowledgers follow their ordinary checks. Given the five required acknowledgments and their supporting reports, 5 can return x.
* In the second history, 0 advertises y. All seven endorse y, enabling 5 to return y on the unanimous fast path. In particular 0, 1 and 3 can send their endorsements without seeing any of the other participants’ second-wave choices.

An early acknowledgment from 2 is the critical event. It can require participation by the backup pair, the leader and a compatible short row from 6. For this example each of those requirements must be satisfiable in the first history. The report from 6 can instead be an ordinary positive ballot if the rule permits it.

The following dependencies must hold. The first voter actions of 2 and 4 through the reports needed by 2, and the early acknowledgment by 2, must be possible with no messages from 0 or 1 and no second-wave action from 3. Here a second-wave action means one depending on a received advertisement or choice. Value hints sent by 3 while processing local validations can be common to both histories. Participants 5 and 6 must be able to produce their needed reports and complete the first history using the early acknowledgment from 2 without needing any further action from 2 that depends on 3’s ballot. The second history must be possible with only the common early actions of 5 and 6 delivered to 0, 1 and 3 before those three vote. Each history uses supported local choices.

### A delayed primary

The [message interface](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Protocol/Interface.lean#L293-L344) allows independent delivery of previously sent messages. A faulty identity may send different payloads to different recipients in its own name. Each execution below has its own fixed pair of faulty participants.

| Execution | Faulty identities | What the other participants see |
| --- | --- | --- |
| Middle | 5, 6 | Deliver the first history to 2 and 4 through the early acknowledgment by 2. Give 0, 1 and 3 the second history through their own votes. Delay the advertisement from 0 to 2 and 4 and the ballot from 3 to 2. |
| Left | 3, 4 | Let 5 and 6 play the first history. Faulty 3 and 4 supply the remaining reports and acknowledgments needed for x. Honest 2 supplies its genuine early acknowledgment. |
| Right | 2, 4 | Let 5 and 6 play the second history. Faulty 2 and 4 give them the votes for y. Honest 0, 1 and 3 supply their genuine votes. |

In Middle, faulty 5 and 6 give their first-history reports to 2 and 4 only, then stop sending. The two honest groups can finish their indicated prefixes because the early packets, including any required validation hints from 3, match. After the prefixes, continue fairly among the five honest participants, with the required validation propagation. Fix any finite supported return v at 0. Existence of such a continuation is an explicit premise here. It follows from [probabilistic termination](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Liveness.lean) once the finite prefix has been embedded in a fair segmented trace with all proposals and admissible oracle choices.

In Left, 3 and 4 reproduce their Middle histories toward 0, 1 and 2. In particular 3 may send its y ballot there and its x ballot to 5 and 6. Deliver 5 and 6’s initial x-supporting reports to 2 as in Middle. Delay their further traffic to 0, 1 and 2 through 0’s chosen return. Participant 2 need never see an x ballot from 3. Participants 5 and 6 have all five contributions for the first history, allowing 5 to return x.

In Right, 2 and 4 reproduce their Middle histories toward 0, 1 and 3. Delay the later traffic of 5 and 6 to those three through 0’s return. In Middle only the two now-faulty identities had received their early x-supporting reports. Thus 0 can see precisely its Middle transcript again. Participant 5 has the seven votes for the second history and can return y.

[Agreement](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Safety.lean#L8-L16) compares honest observations at any two points of one execution. Left forces x = v and Right forces y = v. This contradicts x ≠ y.

### What the example rules out

Requiring the same final roster on every acknowledgment does not repair this gap. Two early senders who each require the other’s vote still admit the example because 4 can be faulty in both continuations. A direct report from 3 to 5 also leaves the gap open. Participant 3 can authorize x in Left and send a different statement to 0.

A viable change must break a specific dependency. For instance, require at 2 a genuine, irrevocable report from 3 that excludes 3’s ordinary vote for y. A short conditional row can serve this purpose if its other possible uses are compatible with recovery. Another route is to tie an early acknowledgment to the same primary advertisement that the unanimous voters must endorse. That variation has a narrower opportunity when the primary is absent. Changing the unanimous rule itself would also require checking the cost to the [40%-weighted honest-behaving workload](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/docs/performance-evaluation.md#required-scenarios).

### Scope and status

The argument assumes compatible finite oracle histories. The current opening uses local validation hints before processing advertisements. A sharing request at opening binds a dealer and a tag. The [ideal interface](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Crypto/SecretSharing.lean#L145-L177) gives a recipient no proof of another party’s ballot or of a unique tag per faulty dealer. The [priced implementation](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/simulator/src/src/resource_models/functionality/asks.c#L1-L21) also charges three sharing rounds, followed by another exchange for reconstruction. No secret evaluation is needed by the indicated early actions. Delay any unused callbacks through the finite prefixes. An actual protocol relying on additional non-replayable evidence would need a separate analysis.

This is a protocol-design counterexample under the stated histories. It has no formal Lean proof. The concrete completion times are irrelevant to safety. The fair extension and a full refinement from simulator events to abstract traces have not been mechanized.


**Continue** · [An early acknowledgment from a fixed primary](acknowledgments.md) · [Try to break one dependency](leads.md#backup-missing).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-witnesses"></a>
## Can five votes at one receiver be impossible at another?

[Original witnesses.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/witnesses.md) · `sha256:e46e6f151a430b2e25bfb3f21f6d4910093b8026e8f9ad3bd7a5741726fa9c07`

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Try the two receivers](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/016/#refusals). Fix the first five votes at participant 0. Change which voters disagree with 0 and watch what can still happen at 6.

Each exercise uses seven identities and at most two static faults. The [checker and its output](COMMONS.md#file-witnesses.json) test four evidence rules drawn up here. The cited papers have their own protocols and assumptions. A successful test still needs a proof that every legal execution respects the rule. A failing case needs a reachable history before it refutes an implementation.

<a name="part-witnesses--local"></a>

### Does my refusal rule out another receiver’s vote quorum?

[Uniform Adopt-Commit, Figure 4](https://arxiv.org/pdf/2611.41761v1#page=10) and [the Fast Tendermint repair analysis, Definition 1](https://arxiv.org/pdf/2610.16442v2#page=3) address different consequences of a mixed set of votes.

Let 0 retain one vote per sender. It sees x from 0 and 1, y from 2 and 3, and z from 4. No value can reach five in that array, even after 5 and 6 speak. Yet 6 can hear five votes for x from 0, 1, 2, 3 and 5 if 2 and 3 equivocate. The two views agree on every shared honest report.

For a fixed x, each observed objection removes a position from the local maximum. Up to two objections can disappear at another receiver. Three objections suffice to exclude five local votes. In the worst case five are necessary to exclude five elsewhere. If one objection comes from the honest receiver itself, that objection cannot disappear.

| Objections to x among the first five | Maximum local votes for x | Maximum elsewhere using only this count |
|---:|---:|---:|
| 0 | 7 | 7 |
| 1 | 6 | 7 |
| 2 | 5 | 7 |
| 3 | 4 | 6 |
| 4 | 3 | 5 |
| 5 | 2 | 4 |

The last column maximizes over possible faulty identities. A named, trusted sender can lower that number. The exercise fixes 0 and 6 as honest and shows a concrete set of senders. [Four votes and a report](submissions.md#s-45176d76) and [mixed rosters](submissions.md#s-0b3c1c09) add a further complication. A report that lacks a positive vote may support a particular group.

**Experiment.** Replace one definite objection with a row. For each roster the row can support, test whether an acknowledgment emitted on the mixed set still prevents the *same honest sender* from acknowledging x later. A second reachable acknowledgment by that sender refutes the guard. A five-vote set at another receiver alone does not.

<a name="part-witnesses--relay"></a>
### Is a relayed refusal as strong as an original one?

[Simple-IT, Figure 4](https://arxiv.org/pdf/2606.14404v2#page=10) distinguishes raising and relaying. [Signature-free view agreement, Figure 4](https://arxiv.org/pdf/2609.32985v1#page=13) distinguishes a candidate from a commitment.

Suppose a correct participant may request cancellation or endorse x, but cannot do both. A first honest relay must see enough direct requests. A later relay may use three relays instead. Five endorsements for x leave at most four potential requesters, counting both Byzantine identities. The checker finds 210 combinations of fault set and five endorsers permitting four direct requests, and none permitting five. A correct endorser may nevertheless relay after five requests in another history.

**Experiment.** Lower the direct threshold to four while keeping the relay threshold at three. With 5 and 6 faulty, let 0, 1, 2, 5 and 6 endorse x and let 3, 4, 5 and 6 request cancellation. Can a correct node still enter recovery on a conflicting candidate? Show which transition stops it or exhibit the complete message schedule. The two disjointness rules must distinguish who first raised the request from who later repeated it.

<a name="part-witnesses--stages"></a>
### Can two observers be two stages apart?

[Information Theoretic HotStuff, Algorithm 7](https://drops.dagstuhl.de/storage/00lipics/lipics-vol184-opodis2020/LIPIcs.OPODIS.2020.11/LIPIcs.OPODIS.2020.11.pdf#page=11) retains evidence of a prior change. [Bolt-Dumbo, Appendix C](https://arxiv.org/pdf/2103.09425v4#page=16) limits the spread of recovery positions in an ordered log.

Fix x in advance. Every honest second-stage report requires five first-stage supporters of x. An honest sender’s terminal record must preserve any first-stage support for x and prevent the sender from adding such support after denying it. Classify a set of five disclosures as level 2 with three claims of second-stage progress, level 1 with any retained first-stage support, and level 0 otherwise. Level 2 takes priority.

Three claims force one honest origin. Its five supporters include three honest ones. Every other five disclosures must include one of those honest senders. The checker verifies 2,685,690 combinations of faults, observers, claims and supporters. With faults 0 and 1, let the higher observer see 01234, second-stage claims 012, and first-stage support 01234. Observer 01456 relies solely on 4 to preserve the lower bound. It can miss all evidence if 4 erases its support. The same problem arises with only four prior supporters 0123, or two high claims 01 that need no honest origin.

[Symbol](submissions.md#s-505094bd) records a different piece of history, whether a participant backed the value in the first primary advertisement. Track the original sender of that fact through [recovery](#part-symbol).

**Experiment.** Can an existing frozen disclosure preserve that single fact for x even after a voter switches to y? Test every pair of recovery views with both candidates present. A level-2 view for x and a level-0 view for x refute the proposed retention rule. The one-value calculation alone gives no agreement between two different candidates.

<a name="part-witnesses--delays"></a>
### Can testimony about silence replace one contrary vote?

[Minimmit, Algorithm 1](https://arxiv.org/pdf/2508.10862v7#page=11) counts explicit contradictory votes or nullifications. [Accountable MonadBFT, §5.2.2](https://drops.dagstuhl.de/storage/00lipics/lipics-vol397-disc2026/LIPIcs.DISC.2026.47/LIPIcs.DISC.2026.47.pdf#page=14) uses attestations of silence with a timing condition.

Let 5 and 6 equivocate. Take x supporters 01256 and opposite votes 3456. Delay all messages from 2 while 0, 1, 3, 4 and 5 report that they have heard nothing from 2. The four contrary votes plus that silence observation name five distinct identities. Participant 2 may already have voted for x. Delivering its vote later can complete five votes for x. Nothing in the local reports of silence binds 2.

The [voting and reporting windows](submissions.md#s-214b77e5) are useful for choosing when to act. Treating a local estimate as one of five contrary votes would change the decision rule.

**Experiment.** Require the missing participant’s own terminal refusal before making the substitution. Does every needed recovery branch remain enabled when that participant is actually faulty and never replies? A progress argument must exhibit an alternative made entirely of honest messages. This example changes the evidence rules and the committee assumptions of the cited protocols.

### Reproduce all four checks

Save [witnesses.json](COMMONS.md#file-witnesses.json) in a clean directory. Use Python 3.9 or later. Extract and inspect the program before running it.

```sh
python3 - <<'PY'
from pathlib import Path
import json, hashlib
d = json.loads(Path("witnesses.json").read_bytes())
program = d["source"].encode("utf-8")
assert hashlib.sha256(program).hexdigest() == d["sha256"]
Path("checks.py").write_bytes(program)
PY
cat checks.py
```

When ready, run the checker and compare the parsed output. The digest checks extraction. Verify the edition separately using the [collection instructions](COMMONS.md).

```sh
python3 checks.py > observed.json
python3 - <<'PY'
import json
from pathlib import Path
read = lambda path: json.loads(Path(path).read_bytes())
assert read("observed.json") == read("witnesses.json")["output"]
print("Four checks reproduced")
PY
```

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-deferred"></a>
## When does a vote with no value count?

[Original deferred.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/deferred.md) · `sha256:23eb1d556a6cc4d8c5d82becc99c3193ef3c1dffdbc8f64f240164e29478dc3a`

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose 1 sends a short message saying it voted for the value advertised by primary 0. The receiver saw 0 advertise x. Does 1’s message count as a vote for x?

In [Strict](submissions.md#s-36d15460), the receiver can use the message under a specific condition. Its group of five **must omit 0**. The group must also contain two other positive votes for x. [Choose the group and faults](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/017/#deferred), then try to make every positive in the group unreliable.

<a name="part-deferred--cases"></a>
### Follow the fault into the count

Fix five positions, three of them positive. Identity 1 occupies one positive position with the short message. Up to two participants out of seven can be faulty.

| Proof case | What follows for 1 | What remains among the positives |
|---|---|---|
| Honest 0, honest 1 | Both receivers see the same advertisement if they receive one. Honest 1 voted for x. | At least 1’s genuine vote |
| Honest 0, faulty 1 | The message tells us nothing about 1’s actual vote. | Of the two explicit voters, at least one is honest |
| Faulty 0 outside the group | An honest 1 may have heard a different advertisement. | At most one other participant can be faulty, so at least one of the two explicit voters is honest |

The receiver does not learn which case it is in. It checks the group, the matching primary advertisement, the deferred message and the other senders’ evidence. The proof accounts for every possible case. In the last case we can replace 1 by 0 in a **proof witness** for three origins. We already know that 0 is faulty. Any honest participant in this new triple is therefore one of the two explicit voters. No message from 0 is added to the actual group.

This argument produces one genuine positive. To prove equality between decisions we also need the intersection argument. If the groups differ, they share at least three names. Sharing a reusable honest report forces a common omission and thus at least four common names. At most one sender can supply such a report for a given pair. If 0 is faulty and outside one group, at most one fault lies in the intersection. Even after setting aside 1, there is an honest common sender. If it supplies a reusable report, the stronger intersection bound gives one more. [Inspect the group pairs](strict.md) and [compare ordinary votes with reports](submissions.md#s-0b3c1c09).

<a name="part-deferred--example"></a>
### Keep 0 inside and the argument fails

Give two observers the following evidence. A dash means the sender is outside that group. Participants 0 and 2 can equivocate.

| Observer | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Left, for x | x | x | x | x | x | – | – |
| Right, for y | y | deferred | y | – | – | y | y |

An honest 1 heard x. The right observer heard y from 0. Counting 1 as a substitute for y while also using 0 puts both faults and the disputed position inside the overlap. Every remaining honest position belongs to just one group. The example is a pair of compatible evidence descriptions for a weaker rule. It makes no claim about what an implementation can schedule.

<a name="part-deferred--enumeration"></a>
### Compare all position patterns

Each string in the [data file](COMMONS.md#file-deferred.json) has seven positions. `P` is an explicit positive and `D` is a deferred vote. `R` is an admissible report with one immutable group label. A switching participant `U` supplies an unmarked vote and needs four other marked positives `M` outside the primary. A separate experiment uses `B`, a report accompanied by its sender’s authenticated input. An absent participant imposes no constraint on that side.

For each unordered pair with repetition the left candidate is x and the right candidate is y. The test considers an honest primary advertising x, an honest primary advertising y, and a faulty primary. It intersects the possible honest actions for each person. Empty intersections force faults. Participants forced faulty on either side count toward the same limit of two. A case with honest 0 cannot force 0 faulty. An unconstrained third value can be renamed to x without losing a witness under these rules.

| Rule | Position patterns | Pairs | Pairs allowing conflicting evidence |
|---|---:|---:|---:|
| Strict | 346 | 60,031 | 0 |
| Allow 0 inside the deferred group | 416 | 86,736 | 2,829 |
| Drop the advertisement check for the deferred vote | 346 | 60,031 | 3,258 |
| Require just two origins | 486 | 118,341 | 160 |
| Permit the three-group report below with its own authenticated input | 368 | 67,896 | 0 |
| Let the same report count for an arbitrary input | 368 | 67,896 | 12 |

In the third row, faults 2 and 3 can support both candidates. Participant 1 can honestly vote for x while another observer uses its message to support y. In the fourth row, faults 0 and 4 supply both explicit positives for the group 01234. The remaining three senders can give identical reports to both observers.

<a name="part-deferred--three"></a>
### One report, three groups

Consider a variation in which 1 names 12346. The report may also serve 12345 or 01234. Each pair shares four identities. The two pairs that include 12346 and a group without 6 both lack 5 on one side. That prevents participant 5 from supplying a second shared report. When neither group contains 6, only 1 may supply a shared report.

In 12345 and 12346 this particular report can supply a third origin for x if the observer also has 1’s own authenticated advertisement of x and two explicit positives. The advertisement is a different fact from a vote. In a single group with faults 4 and 5, the two observers might receive the same reports from 1, 2 and 3 and opposite votes from 4 and 5. A fixed input at honest 1 rules out counting its report as an origin for both values. The last line of the table drops exactly this binding.

For a broader view of the proof, [threshold decomposition](papers.md#threshold-decomposition) helps distinguish counting from membership. [Paxos Made EPR](papers.md#paxos-epr) suggests recording the enduring facts behind a derived relation. [Stellar verification](papers.md#verified-stellar) and [heterogeneous quorum systems](papers.md#heterogeneous-paxos) raise a separate question about which observers must agree. Their failure assumptions differ. No quorum axiom from those papers is presumed here.

<a name="part-deferred--performance"></a>
### Does the deferred option save time?

In 9,000 paired model suites, adding just the deferred option improved 424 scores, tied 8,576 and worsened none. The mean change in the weighted maximum was −141.38 ns. Comparing the entire Strict design against [Stagger](submissions.md#s-b5dd9db7) gave 7,466 improvements, 50 ties and 1,484 regressions, with a mean change of −3,282.95 ns. The public execution of Strict took 121,616,784 ns and Stagger took 121,615,568 ns.

Each model suite uses matched simulated inputs. Scores aggregate the maxima of four behaviors, giving twice the weight to honest behavior. A negative difference favors Strict. The table of differences in [deferred.json](COMMONS.md#file-deferred.json) records results from a queue and validation model that approximates early decisions. It omits general recovery. The same model supported schedule selection. These counts do not give a prediction interval for an official score. [Compare earlier paired experiments](experiments-scoring.md#part-schedules) and the [new pacing study](submissions.md#s-418b1908).

<a name="part-deferred--pacing"></a>
### Does a backup delay transfer from one design to another?

[One proposal](submissions.md#s-418b1908) delays the backup vote at 1 by 50 microseconds when a nonprimary advertisement arrives before 0. It delays 2 by 15 microseconds after 1 then 0. [Another](submissions.md#s-d956fac3) tunes 1 according to the preceding sender and also delays certain votes at 3 and 4. Both competition notes compare against Stagger. The table below asks what happens when these delays are applied to Strict.

| Rule applied to Strict | Faster | Tied | Slower | Mean change in weighted ns |
|---|---:|---:|---:|---:|
| First proposal | 92 | 1,109 | 799 | +767.65 |
| Second proposal | 86 | 1,103 | 811 | +706.07 |
| Second proposal, just 1 | 55 | 1,350 | 595 | +546.48 |
| Second proposal, just 2 | 65 | 1,831 | 104 | −15.78 |
| Second proposal, just 3 and 4 | 35 | 1,703 | 262 | +190.81 |

These are 2,000 additional paired withholding suites from a synthetic model, initialized with 718924753. The weighted change is one fifth of the difference in the worst withholding latency. It assumes the other three behavior maxima stay fixed. The approximate 95% sampling margin for the result for 2 alone is ±19.06 ns. A small mean gain can coexist with more losses than wins. In the other rows a large delay sometimes moves a backup vote behind the votes for the primary even when an observer will need the backup.

<a name="part-deferred--reproduce"></a>
### Reproduce the checks

Save [deferred.json](COMMONS.md#file-deferred.json) in a clean directory. With Python 3.9 or later, extract and inspect the program.

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib, json
d = json.loads(Path("deferred.json").read_bytes())
source = d["source"].encode()
assert hashlib.sha256(source).hexdigest() == d["sha256"]
Path("checks.py").write_bytes(source)
PY
cat checks.py
```

Run the program to repeat the logical enumeration. The second command compares its output and summarizes the recorded timing histograms. It does not regenerate traffic.

```sh
python3 checks.py > observed.json
python3 - <<'PY'
from pathlib import Path
import json
d = json.loads(Path("deferred.json").read_bytes())
assert json.loads(Path("observed.json").read_bytes()) == d["output"]
for key in ("versusWithoutDeferred", "versusStagger"):
    rows = d["model"][key]
    n = sum(count for _, count in rows)
    assert n == d["model"]["suites"]
    print(key, sum(delta * count for delta, count in rows) / n)
PY
```

The test omits local guards, delivery, validation, acknowledgment conditions, refinement and recovery. A zero count concerns two certificates under the stated rules. The [frozen challenge](model.md) demands more, including safety for all permitted committee sizes and probabilistic liveness.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-symbol"></a>
## What does a deferred vote cost?

[Original symbol.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/symbol.md) · `sha256:69d273a2979335e0b1cdb6da8de1a793fe657716ea15cfcd364af844c455feda`

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Home](README.md) · [Symbol](submissions.md#s-505094bd) · [Stagger](submissions.md#s-b5dd9db7) · [Measurements](COMMONS.md#file-symbol.json) · [Shared rows](strict.md)

One public run got **25,040 ns faster**. The public score improved by **64 ns**. The same submission lost in production by **1,136 ns**. Those numbers answer different questions.

### A claim that two receivers hear differently

Participant 1 has already voted for the value it received from the primary, 0. The primary sees a short message from 1 saying that the vote matches its advertisement. An honest primary knows what it advertised. Can another participant resolve the same message using its local copy?

Suppose faulty 0 advertised *y* to 1 and *x* to everyone else. An honest 1 can send the symbol in good faith while holding *y*. The symbol can shorten the critical path at 0, but another receiver still needs a rule for handling this disagreement.

In Symbol, a follower using the shortcut needs to validate *x* locally. It needs 0’s advertisement and vote for *x*, the symbol from 1, and marked votes for *x* from **all five** remaining followers. A mark means that the voter saw the primary advertise that value. The explicit vote still has to resolve. A receiver cannot infer its value from an isolated mark. The ordinary value from 1 follows later.

#### Three different observations

An honest 1 who disagrees with this shortcut knows a different value. For the proof, that disagreement implies that 0 is faulty. Only one of 2 through 6 can also be faulty. At least four honestly marked *x*. Consider a recovery test for *y* at 1.

| What has arrived from a follower? | Evidence compatible with *y* under this test? | Reason |
|---|---|---|
| A frozen unmarked report | Yes | Its sender has stated that it did not mark an original positive for the primary. |
| An endorsement of *y* | Yes | A sender committed to this classification cannot have marked *x* as well if honest. |
| An endorsement of *x* | No | The values differ. |
| Nothing | No | The sender may already have endorsed *x* elsewhere. |

Two compatible reports from 2 through 6 would require two more faults. With one faulty peer reporting *y* and one delayed honest peer, counting silence would get to two. This refutes the simplified counting rule. It does not establish reachability of two different final decisions.

When the group is closed, the symbolic voter still needs a way forward. Four actual reports with no triple of endorsements rule out this particular dissent case. Otherwise three endorsements for the same value can supply a correction. With the primary and 1 excluded, a triple contains at least one honest reporter. See the [recovery question](leads.md#neutral-versus-absent) and the [distinction between a vote and an acknowledgment](leads.md#switch-ack-binding).

### Why 25,040 becomes 64

The score uses the **maximum** of the 21 pair latencies for each behavior. Compare just the two largest withholding times under Stagger.

| Designated pair | Stagger, ns | Symbol, ns | Change, ns |
|---|---:|---:|---:|
| 1, 2 | 151,694,400 | 151,669,360 | −25,040 |
| 0, 1 | 151,694,080 | 151,694,080 | 0 |

The unchanged pair takes over the maximum. The saving at that maximum is 320 ns. Withholding has weight one fifth. The other three maxima are unchanged. Five crash cases became slower, one by 14,400 ns, without changing the worst crash case. All 168 public executions passed compliance, agreement and external validity.

| Comparison | Stagger | Symbol | Symbol minus Stagger |
|---|---:|---:|---:|
| Public simulator, ns | 121,615,568 | 121,615,504 | −64 |
| Production listing, ns | 121,621,280 | 121,622,416 | +1,136 |

The [two-domain design](submissions.md#s-e585fa7a) shows the same sensitivity in a different setting. Moving a compact report to a second sender can help one pair yet leave another responsible for the score. The author reports the same public score for that version and its immediate predecessor.

### Separate the smaller packet from the waiting policy

In a timing model we changed the early message and the pauses after certain competing advertisements, first separately and then together. Each comparison used the same 12,480 generated suites against Stagger. The table gives mean changes to maxima in nanoseconds. Each suite has its own worst pair in each behavior.

| Change | Honest | Crash | Withholding | Split | Weighted |
|---|---:|---:|---:|---:|---:|
| Symbol only | −1,201.5 | +3.7 | +222.2 | −2,487.0 | −932.8 |
| Pauses only | 0 | 0 | −1,152.3 | 0 | −230.5 |
| Both | −1,201.5 | +3.7 | −931.4 | −2,487.0 | −1,163.5 |

The combination was faster in 6,152 suites, slower in 2,474 and unchanged in 3,854. The approximate 95% sampling half-width computed as 1.96 times the standard error is 43.8 ns for the weighted change. That precision concerns the mean of this timing model. The model approximates queues, decoding and early decisions. It omits general recovery and the interval cannot predict the winner of a single run.

### Recompute the comparisons

[Download symbol.json](COMMONS.md#file-symbol.json). The first section contains public times for each pair. The three histograms in the second section give the weighted score differences and their multiplicities. They permit independent checks of the summary statistics without running a simulator. The production values are the scores in the dated [competition index](index.md).

```python
import json, math
from pathlib import Path

data = json.loads(Path("symbol.json").read_text())
for key in data["production"]:
    runs = [r for r in data["public"] if r["submission"] == key]
    worst = {}
    for name in ("honest-behaving", "crash", "withhold", "split-brain"):
        rows = [r for r in runs if r["behavior"] == name]
        assert len(rows) == len({tuple(r["pair"]) for r in rows}) == 21
        worst[name] = max(r["latency"] for r in rows)
    print(key, (sum(worst.values()) + worst["honest-behaving"] + 4) // 5)

hist = data["paired"]["together"]["histogram"]
n = sum(count for _, count in hist)
mean = sum(d * count for d, count in hist) / n
var = sum((d - mean)**2 * count for d, count in hist) / (n - 1)
print(n, round(mean, 1), round(1.96 * math.sqrt(var / n), 1))
```

**Read next** · [Change a report without changing the group](#part-report-timing) · [When two groups share the same report](strict.md) · [Why a missing response can matter](six-response.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-relay-floor"></a>
## How early can one relay help?

[Original relay-floor.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/relay-floor.md) · `sha256:789e4562ec655737c41c99a71d0d10f1e0e056130eeb73ed30b3108273e9557b`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Consider letting a relay acknowledge four of five reports early when the only receiver allowed to use that acknowledgment is the sender of the missing report. That receiver knows its own report. A different receiver cannot assume the missing sender was honest. This distinction matters for the last 40 μs handler.

The argument below has two parts. A conditional recovery rule explains why the exception may be safe. A separate lower bound limits the saving in one crash roster even if a protocol can implement it without any extra proof metadata. The bound assumes a compatible seven-vote shortcut on a different value.

### A receiver that can use the earlier message

Let S be a five-person roster. An early acknowledgment on (S, x, d) attests four positive votes for x from S excluding d. The signer must be one of those four. A full acknowledgment attests positive votes for x from all of S. Receiver d may decide after all five signers acknowledge, including its own full acknowledgment. All early acknowledgments it uses must omit d. For this construction a positive vote is irrevocable. An early acknowledgment may be upgraded to a matching full acknowledgment.

Suppose recovery examines a set T of five complete disclosures. Each disclosure freezes its sender’s vote, acknowledgment or absence of one, and the support it observed. The sender cannot add an acknowledgment inconsistent with that disclosure or return using a new witness later. Check every disclosed witness against the votes of its claimed supporters in T. Reject the entire set on any mismatch. Five honest disclosures always pass because a recipient’s evidence from an honest sender is consistent with that sender’s immutable vote.

A true early decision at honest d implies at least three positive x disclosures in every passing T.

* If d belongs to T, its full witness covers all of S ∩ T, which has at least three members.
* Otherwise, S ∩ T has at least three members and at least one is honest. That signer’s disclosed witness covers all of S excluding at most d. It therefore covers all of S ∩ T again.

Three positive votes give a unique value inside T. A genuine unanimous seven-vote return also gives at least three honest positives in every T. An ordinary five-signer decision excludes an opposing positive majority if one honest signer in T reveals a checked five-member witness of backers, each either a positive vote for its value or a mutually exclusive row. The witness supplies at least three such positions inside T. This last premise needs independent verification when the protocol allows mixed certificates or other row formats.

One may prioritize the locally validated positive majority and otherwise retain an existing recovery rule satisfying those premises. If validation is missing, try a different admissible set or wait. A majority in the fully honest set has an honest validator, so the usual validation-spread premise supplies it eventually. A complete implementation still needs disclosure delivery, progress, lock and later-decision proofs. This is a proof proposal for the recovery choice.

### Why another receiver needs the missing sender

Consider seven participants with at most two static faults. Let S = {2, 3, 4, 5, 6} and O = {0, 1}. Assume two successful reference histories.

* In C the two participants in O are silent. Every member of S can return x in at most three waves.
* In U all seven respond. Every member of S can return y in two waves, with y different from x. The common opening of each S participant can be replayed in both histories. It may include validation hints produced before processing remote advertisements.

Call a message after the common opening a response. It may depend on opening deliveries but no other responses. A third-wave contribution can use responses, and a final receiver can combine all three waves. Count a contribution by its full local history, even if its payload does not explicitly mention all earlier receipts. No third-wave receipt can affect another remote contribution needed before the fast return. This model requires compatible oracle outcomes, locally supported choices, independent delivery, no transferable receipts and a supported fair continuation of the middle execution through a finite honest return. These are the same qualifications as in the [delayed-primary example](#part-absent-primary).

Fix a receiver k and another member e of S. For each d in S distinct from k and e, at least one contribution from e used by k must follow a response from d. To see this, suppose all such contributions omit d’s response. Name the remaining members of S h and p.

1. In Middle let k and h be faulty. Give e and p their C opening and response histories. Deliver to e all responses needed for its relevant C sends, including those from k, h and p. Give d and both members of O their U histories through their responses. In particular d need not send a C response to e. Let the faulty pair stop, then continue through a supported return v at 0.
2. In Left let p and d be faulty. They imitate Middle toward e and O while supplying C traffic to k and h. The genuine e has already received the C responses it needs. Delay other traffic from k and h to e and O until after 0’s middle return. Thus k returns x and 0 returns v.
3. In Right let p and e be faulty. They imitate Middle toward d and O while supplying U responses to k and h. The only participants to receive additional C responses from the hidden pair in Middle were e and possibly p. Participant d and both members of O provide genuine U responses. Thus k returns y and 0 returns v again.

Agreement is impossible. Consequently k needs a contribution from each of its four peers e sent after e processed a response from **every member of S except e and k**. Several contributions from e cannot avoid this condition. The latest required one follows the union of all earlier receipts. This result uses no syntactic distinction between a vote, a row, an acknowledgment and a compressed reference.

### A bound for the broadcast schedule

Use the [profile costs](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/docs/performance-evaluation.md#costs-and-resources). Assume every response that could distinguish C from U is released no earlier than λ = 51,301,600 ns. This is the end of 31 queued validation handlers and the first distinguishing 40 μs handler following the batch at 50,021,600 ns. The model also assumes ordinary messages are the only distinguishing source, each costs 40,000 ns at its recipient, and the live broadcasts reach every other live participant in FIFO order. The [broadcast loop](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/simulator/src/src/simulator_core/engine/engine.c#L205-L239) visits destinations in ascending order, skipping the sender and including the silent pair.

Write u = 5,680 ns for transmitting a 71-byte empty frame and D = 50,000,000 ns for propagation. Copy r takes at least r uploads and one download interval after release. A datagram using a shared header in the [network queue](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/simulator/src/src/resource_models/network/network.c#L22-L48) requires two earlier, still waiting packets for that same destination. Their uploads already cost at least two intervals after the new release. A shared header therefore preserves this lower bound even if the final downlink charge is smaller.

The earliest response to any live relay uses at least copy three. The earliest relay transmission after three responses is α = λ + D + 4u + 3 × 40,000. A relay covering all four responses must wait another handler. Receiver 6 gets copy six. With only full relays the lower bound including initialization is

`α + 40,000 + D + 7u + 4 × 40,000 + 10,000 = 151,694,080 ns`.

A relay with exactly three responses can help a single target, the one whose response it lacks. To serve every other receiver it must later broadcast an upgrade. Every such receiver processes both messages. A relay can choose at most one early target because its observed set can only grow. This gives five possible choices per relay, one for each of four targets or no early target.

The [calculation](COMMONS.md#file-relay-floor.json) contains the checker in `source` and the reference in `output`. Review the source, save its decoded text as `relay_floor.py` and run `python3 relay_floor.py` with assertions enabled. Compare the result with `output`. For each of the 3,125 patterns, the script charges the earliest possible release for each necessary message independently, sorts the resulting arrival lower bounds, and applies serial handler service. It discards irrelevant traffic, downlink contention, sender interference, actual ballot sizes and the need to attain these optimistic timings simultaneously. A recipient can only finish later if one of these arrival bounds increases.

Only two patterns give a lower bound below 151,694,080 ns. Exactly one of 2 and 3 sends early to 6, and every other sender waits for all reports. In either pattern the bottleneck moves to 5. Its lower bound is **151,688,400 ns**, a saving of at most 5,680 ns in this roster, or 1,136 ns at one-fifth weight relative to the ideal full-relay schedule. That difference is an upper bound on the saving from the changed dependencies. The calculation leaves performance on other classes open.

### What a practical experiment would need

The early relay must process the other three responses before 6’s. Its ordinary upgrade must reach 6 late enough to avoid an extra handler there but early enough for the other receivers. In particular, if 2 and 6 are the only immediate responders and every other response is a full handler later, 2 cannot help 6 early. Relay 3 could start with 2’s response, but an immediately arriving response from 6 would defeat the omission. Delaying 6 can also delay 2’s ordinary transmission. A new schedule has to solve all three timing constraints together.

An opening that already rules out the competing U value, a new source of binding evidence, or a changed successful two-wave family requires a fresh argument. A withholder who contacts only some recipients also changes the hypotheses. The role calculations, fair extension and protocol correspondence have not been verified in Lean.

**Continue** · [Which decision preconditions are local?](papers.md#action-preconditions) · [The four-reply test](four-acks.md) · [Checking an earlier relay](leads.md#relay-target)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-report-timing"></a>
## When is a report worth more than another vote?

[Original report-timing.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/report-timing.md) · `sha256:cd265a2ede7f28f1a0d590cc97822cac3620508b9edbdb5036bd7c7d0e972bea`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Participant 1 has heard a proposal from 6. It could fill the flexible reporting role for several five-member groups that exclude 6. If it waits, it may be able to make a positive vote that counts in even more groups. A different early report issued after hearing **two** proposals may be tied to just one group. A policy that disables both early options changes two different tradeoffs.

See [the last-two proposal](submissions.md#s-3f2d46fd) and [its next change to two empty messages](submissions.md#s-fb797c53). The first study estimated a saving of 990 ns on its own control. In the experiments below, the same restriction would remove a useful one-advertisement option. Applying a proposed rule to a new parent requires a new control.

### Four extracted implementations

Each column comes from all 84 public executions. We checked the returned values at the five required participants, completion, validity, agreement and compliance. The [data](COMMONS.md#file-stagger.json) include per-participant times, the index of the selected proposal, the designated pair, the source and artifact digests and the frozen profile and contract digests. Times in the table include initialization. Smaller is faster.

| Worst time in ns | Multi | Extra packing | Plain | Stagger |
| --- | ---: | ---: | ---: | ---: |
| Honest | 101,563,120 | 101,563,120 | 101,563,120 | 101,563,120 |
| Crash | 151,694,400 | 151,694,080 | 151,694,080 | 151,694,080 |
| Withholding | 151,722,960 | 151,694,080 | 151,717,360 | 151,694,400 |
| Split | 101,573,360 | 101,563,120 | 101,563,120 | 101,563,120 |
| Weighted | 121,623,392 | 121,615,504 | 121,620,160 | 121,615,568 |

- [Multi](submissions.md#s-66b5ac53) is the common ancestor. Its short roles include a flexible report that can help more than one roster.
- All three variants start the sharing earlier, shift the releases, allow [mixed support across rosters](cross-ack.md) and use empty messages at participants 5 and 6 for two distinct reports.
- **Extra packing** uses the [four-prefix encoding](paired.md) at 1, 3 and 5. The first two backups sometimes hold a positive vote for 55 microseconds. The third can wait for six microseconds.
- **Plain** uses only whole entries at 1 and 3, with different hint windows and no such positive-vote pauses. Participant 5 sends four batches at validation counts 10, 17, 23 and 28.
- **Stagger** starts from Plain. It preserves the early one-advertisement report at 1 and suppresses the early two-advertisement report there. If 1 votes after hearing 5 then 0, it adds 15 microseconds of charged work. A reversible encoding also removes a byte from some long votes at the expense of other payloads.

Relative to Multi, Stagger reduced 77 individual return times and increased 11, leaving 332 unchanged. The final required return improved in 18 executions and regressed in three. Two regressions were in withholding and the third was in split behavior. The largest improvement was 34,320 ns. The largest regression was 9,440 ns. The chosen proposer stayed the same throughout. Relative to Plain, Stagger shortened ten individual times and two final returns, with no regressions in this sample. The event model matched all 1,680 required times and 336 selected proposers for the four public controls.

### How often does the choice reverse?

The following paired experiment uses 8,800 independently generated suites and seed 2453791. Every design uses the same suite within a pair. Every suite includes the 21 designated pairs in each of the four behavior classes. The comparison is against Multi throughout.

| Design | Faster | Tied | Slower | Change in weighted mean, ns |
| --- | ---: | ---: | ---: | ---: |
| Extra packing | 7,379 | 47 | 1,374 | −2,343.0 |
| Plain | 8,222 | 112 | 466 | −2,039.8 |
| Stagger | 8,290 | 80 | 430 | −2,129.7 |

The best public score and the lowest paired mean favor Extra packing. The frequency of improvements over Multi favors Stagger. Neither comparison identifies the winner on a particular unseen workload. The independent model estimates the initial waves, including validation order, length and service time. It does not implement the whole recovery protocol. Measured public results above and [official scores](scores.json) have different inputs.

### Compare individual ways to wait

A narrower rule is to wait when two nonprimary advertisements arrive and the flexible reporter is second. Continue to allow the single-advertisement reports, whose exclusion lists start with the primary. In all other respects retain the existing eligibility, gated row, vote and recovery rules. The motivation is that a row binds the sender to a particular roster. Waiting for another proposal can yield a positive vote that counts in many rosters. The receiving code must still validate the vote or row with all ordinary checks.

The direct continuation in the model records the positive choice and its send time even when the sender can send a row earlier. An independent replay of the local choices in all 1,282 initial schedules agreed with both fields. In the nominal openings the narrower rule skipped 80 reports, of which 34 came from participant 1, 19 from 4 and 27 from 5. Each then issued a primary vote at its third handler. Fewer than five valid advertisements were available before that point, so the gated row did not activate. No honest, crash or split timing changed.

| Change from the corresponding control | Extra packing weighted mean change, ns | Plain weighted mean change, ns |
|---|---:|---:|
| Restrict to the last two participants | +723.3 | +490.0 |
| Keep the backup singleton in that restriction | +314.8 | +109.4 |
| Skip early two-advertisement rows at the backup | −44.1 | −43.4 |
| Wait when the flexible reporter is second, except at 5 | −83.7 | −72.5 |
| Wait when the flexible reporter is second | −93.8 | −79.7 |
| Reversible positive-vote compression alone | −19.5 | −20.6 |
| Both the waiting rule and compression | −112.2 | −100.2 |

Each column uses 3,200 paired synthetic suites of 84 executions and seed 80034127. The combined change won 694 and lost 87 of the Extra packing pairs. It won 755 and lost 60 of the Plain pairs. The largest regressions were 3,360 and 4,320 ns, respectively. The compression swaps a 65-byte positive vote with a 64-byte frame starting at 125, 127 through 231, or 247 through 252. Its inverse restores either shape, including any shorter single-value row that now carries an extra tag. The timing estimate assumes the modeled fast paths, with no such single-value row. The model approximates compressed byte lengths, aggregation and service tie order and does not simulate arbitrary adversarial schedules or recovery.

Under the same ordinary sharing clocks, all 164,096 tests combining the opening schedules with independent ±749 ns sender offsets preserved the expected initial choices. At ±751 ns, 6,496 tests had at least one mismatch. For example, with the last sender late and the other six early, participant 1 can see participant 2 at 237.389 µs, participant 6 at 248.269 µs, and the primary at 259.149 µs. Its existing one-advertisement backup rule acts before it sees the primary. This is a scheduling limitation. The corner checks do not prove a timing interval or any consensus property.

[What limits the timing margin?](experiments-latency.md#part-clock-cycle) · [Compare more waiting rules](leads.md) · [Earlier measurements](experiments-latency.md#part-wire-experiments)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)
