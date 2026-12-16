# A queue that changed our prediction

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

We tried to replace a local hint with a hash callback. Both events give the protocol another chance to send. Only the hint, however, sits behind messages that were already waiting in the ordinary inbox. This distinction invalidated a timing prediction in our preliminary model. We set aside that schedule.

## Reconstruct the order by hand

Consider a free processor at the start of the validation burst, with no further callback work. For the [published workload](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/docs/performance-evaluation.md#L30-L63), the node starts with one valid value. At 50.021600 ms it receives 31 more validation events. Each takes 40 µs. The last handler finishes at 51.261600 ms. All times in this example omit the final 10 µs initialization charge.

For a concrete interval, use [the first hint threshold](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L4080-L4090) of 7 at receiver 3. Reaching it takes six handlers. A physical self-message sent then joins the queue at 50.261600 ms. Suppose the primary advertisement is already waiting. Its vote joins the queue just after that self-message.

| Event | When it enters the ordinary inbox | Earliest handling order after validation |
|---|---:|---:|
| Primary advertisement | 50.201620 ms | 1 |
| Local hint | 50.261600 ms | 2 |
| Primary vote | 50.275220 ms | 3 |

The first and last network times are illustrative calculations for a clear incoming link, with a release at 0.100500 ms. At 80 ns per byte, a 316-byte opening takes 25.28 µs per copy. For the third recipient, three uploads and one download take 101.12 µs. A 72-byte vote behind six opening uploads reaches that same recipient after another four serializations of 5.76 µs each. Other traffic can postpone both events. [The earlier timing study](experiments-latency.md#part-timing-margin) works through a different schedule.

The hint handler can see the advertisement before the vote. A local [selection rule](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3481-L3510) can use that order to choose among validated values.

## Change just the control event

Suppose a hash callback becomes ready during the burst, after the advertisement has entered the ordinary inbox. The [node runtime](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/simulator/src/src/simulator_core/node_runtime/node.c#L85-L100) enqueues callbacks separately. At the next step it checks the callback queue first. The in-progress handler finishes, then a callback can run while the advertisement and most validations are still waiting. A predicate that asks whether the advertisement has been processed can now return false.

This example separates two uses of callbacks. A sender can use bounded computation to space its own transmissions. A receiver needs an event with the right queue order if it wants to inspect the ordinary messages that were already waiting. The model also allows arbitrary scheduling for the [safety proof](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/Consensus/Requirements/Safety.lean). A delay is never proof that a peer has heard a proposal.

## What the finite check covers

Our scheduling check keeps an upload clock for each physical sender and a download clock for each receiver. When another copy is ready, its link starts at the later of the release and the previous finish. The next link works the same way after propagation. The check records which validated advertisement a sender would choose first.

For a fixed framing, one all-responsive pattern plus 21 silent-pair patterns, 630 partial-broadcast patterns and 1,260 split patterns give 1,912 tests. The last two counts use 21 pairs and 30 nonempty proper subsets of five honest recipients. The split tests also vary the alternate vote width over two possibilities. These are synthetic message orders. The [official workload](model.md) instead measures 84 complete executions with specific inputs and queues. A match on the first choice says little about the last acknowledgement, arbitrary input lengths or progress under an adversarial order.

**Read next** · [Test a checkpoint](leads.md#callback-order) · [Compare two local queues](concepts.md#event-order) · [Check which waits have eventual delivery arguments](papers.md#chitu)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
