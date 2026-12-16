# Can an early pledge save a message handler?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Home](README.md) · [Six responses](six-response.md) · [Symbol](experiments-recovery.md#part-symbol) · [Rows](strict.md) · [Calculation](COMMONS.md#file-early.json)

In a seven-member unanimous run the leader can finish last. It has six replies to process. A smaller packet can save hundreds of nanoseconds. Processing one fewer reply could save **40,000 ns**. Could one participant send its support before hearing the leader?

There are two obstacles. A pledge independent of the remote opening can distinguish very few winning values. Even a pledge naming the correct value can conflict with a later row that helps another value win.

## The race starts after validation

An ordinary opening that depends on a local input requires an [input step](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/simulator/src/src/simulator_core/node_runtime/node.c#L105-L119). That step [costs 40,000 ns](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/simulator/src/src/resource_models/compute/compute.c#L24-L36). The engine [releases outputs at completion](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/simulator/src/src/simulator_core/engine/engine.c#L183-L222). Even the first empty broadcast needs 71 wire bytes on each of two links, at 80 ns per byte.

| Earliest event in this schedule | Time, ns |
|---|---:|
| [Batch of 31 validations](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/performance-evaluation.md#L30-L66) | 50,021,600 |
| Input-dependent opening, allowing an empty payload | 50,051,360 |
| Reply after those validations and one opening handler | 51,301,600 |
| Leader after six reply handlers and initialization, empty first reply | 101,562,960 |
| Same calculation with one byte in the first reply | 101,563,120 |

An early prefix from the leader still arrives behind the batch in the [ordinary queue](queues.md). A [symbol](experiments-recovery.md#part-symbol) can help with bytes, but its sender still waits for an advertisement. The last two rows assume six separate responses to remote openings, 50 ms propagation and a busy receiver once replies begin. This is a floor for that schedule only.

## Let two different leaders try

Call a participant *skipped* if every contribution it makes to the leader’s return can be sent independently of remote openings. It may have sent several messages, including its entire local validation list. Fix its proposal, validation stream and choices through those sends.

Suppose one reference history gives leader 0 its own value *x*. Another gives leader 5 its own value *y*. Both skip 6. Assume each of 1 through 4 needs only its own local context and the corresponding leader’s opening for any replies needed at that leader. Neither side needs a relayed response. The leaders’ remaining actions and any oracle outcomes must permit the following replay.

| Execution | Faults | Deliveries |
|---|---|---|
| Middle | 0, 5 | Give 1 and 2 the opening for *x*, and 3 and 4 the opening for *y*. Neither leader sends anything to 6. Then both stop. |
| Left | 3, 4 | Complete the *x* history at honest 0. Faulty 3 and 4 supply its replies while replaying Middle to 1, 2 and 6. |
| Right | 1, 2 | Complete the *y* history at honest 5. Faulty 1 and 2 supply its replies while replaying Middle to 3, 4 and 6. |

In Middle, execute the two pairs’ replies before delivering unrelated openings. Take a finite supported return *v* at 6 in a fair continuation. In Left and Right postpone additional traffic from 0 and 5 toward the common honest participants through that return. Participant 6 sees the same transcript. Agreement within Left gives *x* = *v*, and within Right gives *y* = *v*. The argument also works for the same leader twice, using the other middle fault as a helper.

The crucial extra assumption is that each pair can produce its own reference replies **without the opposite pair’s openings**. Their input assignments may then differ across the two histories. The [earlier argument](six-response.md) kept those proposals fixed. As before, this needs authenticated channels that allow equivocation, a supported middle continuation and compatible validation, randomness and oracle choices. See [the replay assumptions](wave-assumptions.md). The calculation checks 1,260 placements with a common leader and 1,260 with different leaders. It checks record compatibility, not the reachability of a Lean execution.

## Which observations can the leader use?

An empty reply still identifies a sender. A reply that has yet to arrive might contain the very information that would change the decision. [Silence](papers.md#silence) and [Null Messages](papers.md#null-messages) ask when an omitted message can carry information under synchronous assumptions. Here the finite prefix can postpone a message, provided a fair continuation can still deliver it. An asynchronous voter needs positive evidence for every report that it counts.

The three histories above each fix two faulty participants. [Unbeatable consensus](papers.md#unbeatable) gives a related way to reason about what a participant cannot see in a crash model. [Oblivious message adversaries](papers.md#oblivious-adversaries) can change the delivery graph each round. Moving from that model to a fixed fault set requires checking that all the omissions and contradictory messages in a single history are jointly possible.

## How much can one guess help?

Take a fixed set of *m* eligible leaders. Assume the winner returns its own proposal, every comparison satisfies the replay conditions, and the six other proposals are exchangeable among the skipped participant’s 31 distinct validation entries. For each skipped participant only **one value** can qualify across all the eligible leaders other than itself. Each leader has probability 1/31 of having that value. Summing over the six possible skipped peers per leader gives a single-run upper bound of *r* = min(1, 6*m*/31).

For two leaders this gives 12/31. Now suppose the 21 honest-behaving runs are independent with the same distribution of winners and missing replies. Both leaders are required in ten runs. In another ten, one is required, five times each. Count a failure to skip as a success whenever the winner is exempt. The two success probabilities in the one-required cases average at most (1 + *r*)/2, since each miss can help only one side. Their product is largest when equal. In the last run both are exempt.

The chance of beating the six-handler floor in every run this way is at most **(12/31)¹⁰ × (43/62)¹⁰ ≈ 0.00000195**. These sampling assumptions do not describe fixed competition seeds.

An exact calculation tests concrete guesses. Give every proposal and private value an independent continuous rank. The lowest-ranked eligible proposal wins. Each peer picks the indicated zero-based rank from its 31 entries.

| Eligible leaders, starting at 0 | Guesses by participants 0 through 6 | At least one peer matches |
|---:|---|---:|
| 1 | 0, 0, 4, 10, 15, 21, 29 | 18.98% |
| 2 | 0, 0, 0, 0, 0, 0, 0 | 14.44% |
| 2 | 0, 0, 1, 2, 3, 5, 7 | 27.44% |
| 3 | 0, 0, 1, 2, 3, 5, 6 | 36.38% |
| 7 | 0, 0, 1, 1, 2, 3, 3 | 60.47% |

The winner’s guess never counts. Conditional on the winning rank and the other proposals below it, the private counts have independent binomial distributions. The program integrates the joint match probabilities by inclusion and exclusion. These are example schedules. A match alone guarantees neither safety nor a faster return.

## A correct guess can still be unsafe

Consider a proposed change where 6 pledges *x* before hearing anyone, 0 may return *x* on that pledge and five matching responses, and 6 may later issue the [row](strict.md) 03456 when the first remote advertisement is from 1. Assume that the pledge leaves all those later actions available.

* In Middle, faulty 0 advertises *x* to 1 and 2, and *y* to 3 and 4. Faulty 0 and 5 also send votes for *y* to 3 and 4. Hide both faulty senders from 6. Deliver 1’s advertisement first at 6. Its row plus the four *y* votes from 0, 3, 4 and 5 let 3 and 4 acknowledge *y*. The faults stop. Continue to a return at 6.
* In Left, faulty 3 and 4 reproduce Middle to 1, 2 and 6 and support *x* at 0. Honest 0 receives the pledge and *x* replies from 1 through 5. Delay the row to 0 through its proposed return.
* In Right, faulty 1 and 2 reproduce Middle to 3, 4 and 6. Honest 0 and 5 support *y*. The four genuine confirmations from 0, 3, 4 and 5 plus one from faulty 1 let 0 return *y* on an ordinary five-vote, five-acknowledgment path.

The same return at 6 would have to equal both values. This counterexample requires those specific actions to coexist, including the vote and row orders. It concerns the proposed pledge extension.

## A restriction worth testing

Limit pledgers to 2 and 3. Allow only 0 to use a pledge, after freezing a group commitment for *x* and receiving endorsements for *x* from every remaining follower. Test a recovery candidate *y* drawn from an open group by requiring at least one of these conditions.

* A frozen report from 0 with no commitment or a commitment for *y*.
* Four compatible follower reports.
* Three compatible follower reports in which every participating pledger explicitly marks *y*.

A compatible report is an explicit neutral record or a mark for *y*. Silence never counts.

If honest 0 used the shortcut for *x*, its frozen commitment excludes *y*. A different *y* has at most two faulty supporters and one genuinely neutral skipped pledger. Neither threshold passes. If 0 is faulty, an ordinary five-member group excluding 0 has four honest followers. A group including 0 has at least three. To use the second count, require its participating pledgers to mark the group value.

Ordinary unanimous returns must also require explicit marks from both 2 and 3, so a genuinely unmarked pledger can safely depart from its earlier vote in this case.

[The check](COMMONS.md#file-early.json) rejects all 892 wrong-value profiles. A plain three-report rule admits 180. It also checks 1,440 sufficient-report profiles with faulty 0. These counts address one extra recovery test. With no open group, a genuine neutral pledger could wait for one other follower’s mark for its pledged value or three distinct followers’ contrary records. After a genuine shortcut the latter is impossible. This choice, the frozen-state transition and compatibility with other return paths still need proofs. A useful next test is whether a genuine pledge can improve a worst run while preserving all those obligations.

## Reproduce

Save the `source` field of [early.json](COMMONS.md#file-early.json) as `early.py`. Review it, check the recorded SHA-256 and run `python3 early.py` with Python 3.9 or later and assertions enabled. Compare the parsed result with `output`. A second enumeration with one private value per peer checks the integration formula directly.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
