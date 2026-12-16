# How much time can a sender lose?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Home](README.md) · [Shared rows](strict.md) · [Timing assumptions and checks](COMMONS.md#file-phase.json)

At receiver 1, advertisements from 3 and 4 can keep the incoming link busy just long enough to delay the primary. A local checkpoint then consumes a 40,000 ns handler before the vote. Changing when senders begin sharing moves the primary ahead of that checkpoint. The same votes become available one handler earlier in ten of the 1,282 schedules examined.

| At receiver 1, in ns | Reference | First adjustment | Spaced |
|---|---:|---:|---:|
| Primary advertisement | 261,940 | 261,440 | 260,760 |
| Local checkpoint | 261,600 | 261,600 | 261,600 |
| Time left before the checkpoint | −340 | 160 | 840 |

This example uses partial deliveries from 3 and 4 to the other sender and to 0 and 1. Times omit one propagation delay and a common initialization cost. A gain of one handler at one receiver does not imply the same gain in the slowest decision.

## Separate the first send from the advertisement

Let `Di` be the launch time of participant *i*’s first sharing packet and `wi` the width of its ordinary advertisement in bytes. A sender transmits two rounds of 135-byte packets to six peers at 80 ns per byte. That occupies the full outgoing link for 129,600 ns. Each sender also has a minimum time for releasing its advertisement. The three designs keep those minimum times unchanged. The primary releases its 136-byte advertisement at 203,000 ns.

| Sender | Reference Di | First adjustment Di | Spaced Di | Spaced wi |
|---|---:|---:|---:|---:|
| 1 | 97,500 | 97,500 | 97,500 | 136 |
| 2 | 101,500 | 101,000 | 102,000 | 136 |
| 3 | 96,500 | 96,000 | 96,500 | 158 |
| 4 | 96,500 | 96,500 | 95,000 | 158 |
| 5 | 104,000 | 99,500 | 100,500 | 136 |
| 6 | 104,000 | 104,000 | 104,000 | 136 |

The earlier designs use 156 bytes at 3 and 4. Subtracting 129,600 ns from the two relevant checkpoints gives 132,000 and 172,000 ns. The search uses those shorter offsets below.

## Eleven timing checks

Each expression must be positive. A margin is the gap divided by its motion factor. With independent shifts of at most *r* ns in either direction, a gap against a fixed checkpoint can shrink by *r*. A difference between two launches can shrink by *2r*. The minimum of two starts moves by at most *r*. This calculation holds for every shift in the interval while the listed expression describes the path. The complete queue can change order and needs a separate check.

| Path or design constraint | Gap in ns | Factor | Spaced margin in ns |
|---|---|---:|---:|
| 2 after the checkpoint at 1 | `D2 + 240w2 − 132000` | 1 | 2,640 |
| 2 before the checkpoint at 5 | `172000 − D2 − 480w2` | 1 | 4,720 |
| Fifth copies from 5 then 2 | `D2 − D5 + 400(w2 − w5)` | 2 | 750 |
| 5 after the checkpoint at 6 | `D5 + 560w5 − 172000` | 1 | 4,660 |
| Fifth copy of 2 before sixth of 5 | `D5 + 480w5 − D2 − 400w2` | 2 | 4,690 |
| 5 after the checkpoint at 1 | `D5 + 240w5 − 132000` | 1 | 1,140 |
| 3 after the checkpoint at 1 | `D3 + 240w3 − 132000` | 1 | 2,420 |
| 2 before 3 at receiver 4 | `D3 + 320w3 − D2 − 320w2` | 2 | 770 |
| 4 after the checkpoint at 1 | `D4 + 240w4 − 132000` | 1 | 920 |
| 2 before 4 at receiver 5 | `D4 + 400w4 − D2 − 400w2` | 2 | 900 |
| Three advertisements before a checkpoint | `132000 − min(D3,D4) − 80(w3 + w4 + 136)` | 1 | 840 |

The copy comparisons use equal preceding sharing time. They screen for separation of outgoing transmissions, including across two destinations. The checkpoint formulas for one advertisement use an idle receiving link. In the last row the receiving link stays busy. Its first sharing packet arrives after two serialized copies. Ten incoming sharing packets and three advertisements follow through that link. The twelve packet times together give the same 129,600 ns offset.

## What the search checks

The [grid data](COMMONS.md#file-phase.json) give the inclusive ranges, gaps, factors and counts. There are 402,810,408 combinations of four starts and four widths. An initial screen retains 190,953 with minimum margin at least 700 ns. The reference scores −1,250 ns on these preferences and the first adjustment scores 140 ns. The spaced design reaches **750 ns**.

All 74,702 candidates scoring strictly above 750 ns failed a further queue filter. It requires no later nominal handler and retention of the first adjustment’s positive votes for the required participants. It also checks first-wave compatibility, the ten earlier votes, and the preference for 5 over 2 at receiver 6 under the selected launch shifts. An option that sacrifices a local preference could still reduce the final latency.

For the spaced design we checked one ordinary schedule, 21 silent pairs, 630 partial deliveries and 630 deliveries with two copies. Each partial pair uses one of the 30 nonempty proper subsets of the other five participants. The queue test uses **128 corners per radius**. Each of seven launches moves independently to its negative or positive endpoint. Checkpoint times, packet sizes and link service rates stay fixed. Both 700 ns and 749 ns pass. Interior points of the complete queue model were not exhaustively checked.

At 750 ns the fifth copies from 5 and 2 can tie at receiver 6. Breaking the tie in favor of 2 changes the compatible row. At 771 ns an order reversal at receiver 4 can change a vote. These are limits of the timing model. A protocol must establish safety and liveness under its actual asynchronous assumptions regardless of these preferences.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
