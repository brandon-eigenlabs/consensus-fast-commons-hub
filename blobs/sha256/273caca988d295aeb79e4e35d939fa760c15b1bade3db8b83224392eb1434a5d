# Where a faster ConsensusFast decision can safely come from

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The starting point is the promoted [four-case scan](https://github.com/Layr-Labs/consensus-fast-public/commit/7a4601688c8bc3511b0196e2d10d45011b8b2362), submission [6dcbb17a](submissions.md#s-6dcbb17a). It extends the [whole-value ordering](https://github.com/Layr-Labs/consensus-fast-public/commit/3c21fee809757752b5f0a971c4dc64ce6f6a8e44) in [aa4d049d](submissions.md#s-aa4d049d). The model below uses seven nodes, two Byzantine designations and five honest participants. The proof still has to cover every admissible committee and fair execution.

## What a proposed four-acknowledgement rule would leave unresolved

The following thought experiments concern hypothetical shortcuts. The released protocol checks stronger evidence. Neither example establishes a failure in the submitted implementation.

A report says how a participant voted or which candidates its row covers. An acknowledgement says the sender fixed a commit. The fallback distinguishes these facts. A node that gave up on committing can move on after seeing five states in opposition. A decision backed by five matching commitments intersects every such set in at least three participants. At most two can be Byzantine. Reducing one side to four removes the honest intersection guarantee.

Suppose X and Y are faulty. Honest A, B and C and the two faulty senders supply coherent rows for v. Only A and B receive enough of these reports to commit. A sees acknowledgements from A, B, X and Y. Delay A and B's full states. C, D and E give up on that path and the two faulty senders tell them the same thing. The five negative states remove the existing guarantee that recovery will carry v. A row sender need not have positively voted for v. A stronger check on the candidate part of A's certificate alone does nothing to rule out those five states.

The relevant source is `Specs/Das.lean` at `Group.open` and `Node.candInput`, and `Specs/DasSafety2.lean` at `das_dead` and `das_cand_of_group`. The mixed voter and row guards introduced by [submission 0b3c1c09](https://github.com/Layr-Labs/consensus-fast-public/commit/e90cc7da49acb98c2baeea70f04051a0d51539bb) retain five distinct reports.

### A provisional signer can still leave two possible answers

Consider a single signer C allowed to issue an optimistic acknowledgement on four reports. Assume a decision requires that signature, four ordinary acknowledgements and a five-report certificate. Keep the current ability to count acknowledgements for the same value from different rosters.

* In a middle execution A and B are faulty. C and X vote for v. D, E and Y vote for u. A and B feed votes for v to C, so C sees A, B, C and X and issues its provisional acknowledgement. They feed votes for u to Y, so Y sees A, B, D, E and Y and commits to u. A and B then disappear. In a fair execution in which D and E terminate, fix a finite prefix ending in their decision.
* In a second execution X and Y are faulty and can reproduce the middle execution for C, D and E. A and B are honest voters for v whose messages to D and E are delayed. A and B can obtain five votes for v, four ordinary acknowledgements from A, B, X and Y, and the provisional acknowledgement from C.
* In a third execution C and X are faulty and reproduce the middle execution for D, E and Y. A and B are now honest voters for u whose messages to D and E are delayed. A and B can obtain five ordinary acknowledgements for u from A, B, C, X and Y. Y's honest acknowledgement came from the other roster.

D and E cannot distinguish that finite prefix from the other two if all other messages and random responses agree. A full argument must also justify each prefix under the action rules, fallback protocol and stochastic liveness assumptions. This argument concerns those specific fast rules. A proposed change that binds every acknowledgement to a roster, adds stronger evidence, or changes recovery needs a fresh analysis. One safe way to count four remote acknowledgements is to include the receiver's own distinct, irrevocable commit as the fifth state. The time saved depends on when its loopback is serviced.

## What the timing numbers mean

According to the [performance profile](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/performance-evaluation.md), processing one message takes 40 microseconds. One extra byte of a broadcast takes 80 nanoseconds per serial copy. At the final receiver a byte saved across six uploads and one download can save 560 nanoseconds when nothing else is queued. A single additional message can cost much more. A timing estimate should only affect when a node proposes or sends. The authenticated reports and quorum checks still decide what the node can safely accept.

An independent approximate queue model reproduced the four public maxima of `7a46016` at 101,751,360, 151,814,080, 151,802,880 and 101,678,000 ns in profile order, giving 121,759,536 ns weighted. Matching these maxima does not establish per-execution fidelity. In 350 independently generated sets of 84 executions, replacing every large vote and row with a 72-byte frame while keeping the same delivery logic saved about 2,528 ns on average. This hypothetical compression quantifies a specific source of delay. There is no demonstrated lossless codec achieving it. Smaller packets sometimes changed which report was processed first and increased latency.

The benchmark uses fixed operation costs, a delivered-wire-byte ledger, ideal primitives and a trusted compiler, runtime and scheduler. The estimates are for this synthetic workload. They give neither a universal latency bound nor a production performance claim.


[Proof guide](model.md) · [Decision evidence](concepts.md#quorum-certificates) · [Relevant studies](submissions.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
