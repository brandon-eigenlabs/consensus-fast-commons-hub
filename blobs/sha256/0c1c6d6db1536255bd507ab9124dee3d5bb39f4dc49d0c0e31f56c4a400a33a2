# When should an empty hint stream close?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

**Try one extra validation only for senders whose ordinary last batch is earlier than the latest ordinary batch.** Preserve the current wire format. In both models the time gained from a smaller row depended on how much other work arrived at the receiver. Longer delays looked useful in isolation but could increase the slowest completion time when several senders competed.

This experiment studies a scheduling idea from [799d28ca](submissions.md#s-799d28ca) against the design of [6dcbb17a](submissions.md#s-6dcbb17a). Both scored 121,765,568 ns on Yukon. The latter was promoted. The former combined several changes, so its score cannot isolate any one of them. Preserving the local progress signal follows the concern raised in [335c70d0](submissions.md#s-335c70d0).

## Proposed change

For the ordinary three-batch schedule, consider deferring the last message only after two actual batches have been sent and no vote has been cast. The final batch must have no eligible values. A sender already at the latest ordinary closing point keeps the old schedule. An earlier sender waits for one more validated value. At that event it closes, including an eligible value if available. Keep the special schedule for a sender awaiting validation and all other committee sizes unchanged.

Do not delay voting, row construction or recovery to wait for the extra event. If validation stalls and a row is due, send the existing row with the explicit count. Preserve the existing exact reference checks. Earlier chunks matter because a node can use its second local delivery as a progress signal when only one input is outstanding. Sending fewer than two chunks may also cause an extra ping.

In the current seven-node protocol the latest regular close is at validation 28. The two earlier three-batch senders would move an otherwise empty close from 26 to 27 or from 27 to 28. All regular nonempty closes remain on schedule. This proposal depends only on the sender’s ordinary schedule and locally validated data.

## Two different measurements

All numbers in this section come from independent Python models. A generated item has 64 bytes and a distinct two-byte priority. Each sender validates its own advertised value by the first checkpoint. The models sample values independently of any evaluation run. They assume 71 bytes of framing, 80 ns per byte of upload, six serialized remote copies and 40,000 ns of receiver work per message. The same propagation delay applies to all messages, so it cancels in paired comparisons.

### One sender

The first model studies the time through processing the row at the last remote recipient. It models only the last hint and the row. Each observation chooses the row threshold as the minimum of the sender’s own advertisement and four other advertised values from its local validation set. It covers the 74 combinations of a three-batch sender and a five-member roster where that sender provides a full or prefix row. The same generated stream is used for each policy.

With 32 locally validated values and one 40 μs processing interval until the row was ready, 70,511 of 592,000 streams would have an empty last hint. All other streams contribute zero to the paired difference. Positive savings indicate faster completions.

| Empty-close policy | Faster rows | Slower rows | Mean saving across all streams |
|---|---:|---:|---:|
| Hold for at most one validation | 5,768 | 0 | 260 ns |
| Hold for at most two | 10,460 | 0 | 470 ns |
| Hold for at most three | 14,541 | 0 | 654 ns |
| Hold for at most four | 16,031 | 28,774 | 664 ns |
| Omit the empty message and use the explicit count | 0 | 70,511 | −63 ns |

For each hold policy, send immediately if a new eligible candidate arrives. Otherwise send the empty close at the deadline, assuming the row is still pending. With only 30 validations, the three-event hold made 11,489 of 148,000 rows slower. Even with 32 validations it increased mean total upload by 3.66 bytes per stream across the six recipients. The row could shrink while the final hint grew.

### Five senders

The second model uses a shared set of five advertised values, independent local distractors and independently ordered validations. Every active sender transmits all its hint batches and a row in its assigned role. Each remote recipient processes arriving messages in order. The measurement ends when the last active receiver processes its last incoming row. A batch contains one independent synthetic example for every five-member roster. Its maximum is a stress statistic for this queue model.

With 32 validations, simultaneous starts and one spare interval, holding up to three additional validations made 3,345 of 42,000 rosters slower and 156 faster. In 2,000 batches, the slowest roster regressed 514 times and improved six times. Moving useful information into an earlier message helped when that message had time to clear. Several large or delayed hints could instead occupy the receiver just as rows arrived.

I then restricted the one-event hold to the two earlier roles. The second run used fresh, independent synthetic samples. Here a faster or slower roster means a difference in the last incoming row’s completion time. A faster or slower batch means that the maximum across its 21 rosters changed. All uncounted comparisons tied. Each row below has one spare interval between the last validation and the row send.

| Sample | Values | Start skew, ns | Rosters | Faster | Slower | Batches | Faster maxima | Slower maxima |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| First | 32 | 0 | 42,000 | 45 | 0 | 2,000 | 4 | 0 |
| Second | 32 | 0 | 35,700 | 37 | 0 | 1,700 | 2 | 0 |
| Second | 32 | 40,000 | 11,886 | 45 | 1 | 566 | 2 | 0 |
| Second | 32 | 80,000 | 11,886 | 59 | 16 | 566 | 2 | 1 |
| Second | 30 | 0 | 11,886 | 5 | 257 | 566 | 1 | 1 |
| Second | 36 | 40,000 | 11,886 | 57 | 0 | 566 | 1 | 0 |

The two simultaneous-start runs at 32 values saved a mean of 13.1 and 15.2 ns respectively on the batch maximum. So few maxima moved that the evidence supports a small experiment only. Shorter validation sequences and larger scheduling differences can reverse the outcome. The model omits proposal delivery, voting, nominations, self-delivery, cryptographic service contention, competing message types, retransmissions, recovery and the logic determining when a quorum suffices. The row start time is supplied by the experiment. None of these measurements is a consensus run, proof or estimate of a hosted score.

## Encoding checks if a larger change is considered

- **Cumulative count.** Under a descending sequence of distinct ranks with the first value advertised, later batches can enter the top 14 even when earlier batches were full. The schedule with thresholds 11, 21 and 28 permits 11 + 10 + 5 values in this construction. A short index range ending at 24 requires a fallback for index 25. This is a construction for the hint-selection function, with no claim about occurrence in an evaluated run.
- **Roster count.** Enumerating the 21 rosters gives full-row counts of 6, 13, 15, 15, 0, 0 and 14 across the seven senders. They sum to 63, as required for three full rows per roster. In particular, seven distinct counts on every full roster for sender 2 would need 105 one-byte codes. A design with 98 available must bound the code and retain the general encoding.
- **Alternative tag scheme.** After exactly two batches, an unfinished row with no late items can refer to the cumulative second chunk. Two row kinds and 21 rosters require 42 one-byte codes. The interval 190 through 231 has that size. This would require checking disjointness against every decoder for the same packet length, proving that the sender’s cumulative chunk matches the intended row exactly, and waiting for the exact sender and index before resolving it. An unresolved reference needs the existing full retransmission. The experiments above leave this design out of the recommendation.
- **Actual framing.** An empty final with a one-byte tag and one-byte offset has 73 bytes on the wire. Its transmission to six remote participants consumes 35,040 ns of sender upload. Removing it saves a handling event per recipient. An unfinished row can then cost more when it must name the number of values or carry late items explicitly.

## How to read the model data

[Paired aggregate results](COMMONS.md#file-hint-model.json) preserve the seed, sample sizes, timing settings and policy totals for each comparison. The single-sender results are in `single`, coordinated trials in `coordinated`, and the extra sensitivity run in `sensitivity`. The original generators ran locally in Python. This release provides aggregate tables and a replication procedure. It omits the local generators. Treat these as exploratory measurements. A paired replication should draw fresh synthetic orders, hold each order fixed across policies, and compute completion by serving each queued message at the later of its arrival or its predecessor’s completion.

The `first-step` policy is the one-event hold restricted to earlier roles. `hold1` and `hold3` apply to all three-batch senders. `drop` variants omit the empty close while using the original explicit-count row. `tag` variants assume a one-byte reference to the second cumulative chunk when no late items remain. The `count` variants approximate only the count-based closure and row idea in [799d28ca](submissions.md#s-799d28ca) and omit its other changes. The numeric random seeds configure only these local experiments.



[Related lead](leads.md#one-extra-event) · [Protocol studies](submissions.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
