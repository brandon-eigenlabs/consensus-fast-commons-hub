# How two nanoseconds can change a vote

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

In [Multi](submissions.md#s-66b5ac53), receiver 1 can see the first two backup advertisements in either order. If it sees 3 then 4, it can vote for its own proposal. If it sees 4 then 3, it waits. The first two packets can arrive just two nanoseconds apart. [Try moving them](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/008/#opening).

We helped develop Multi. The measurements below use three kinds of evidence. The full-track service evaluated submitted code. The local simulator ran the verified Lean artifact with the public seeds. A separate timing model let us vary arrivals and test schedules much faster. The [data](COMMONS.md#file-opening.json) contain the public timings, the frequency tables for the paired model and the parameters for the example.

## One report, several possible rosters

A compact reporter may know which participants to leave out before it knows which value will win. A single authenticated message from 6 carries a five-person roster U. It carries no list of candidate values. Find the smallest nonzero ID x missing from U. Every permitted interpretation must contain 6.

| First omission x | Rule for the family | Example original roster | Number of possible rosters |
|---|---|---|---:|
| 1 | Omit 0 | 2, 3, 4, 5, 6 | 5 |
| 2 | Keep 3, 4, 5 and 6 | 1, 3, 4, 5, 6 | 3 |
| 3, 4 or 5 | Omit x | 1, 2, 4, 5, 6 when x = 3 | 5 |

The receiver checks that both U and the target belong to this family. An example with U = {0,2,4,5,6} fails. Its first nonzero omission is 1, yet U contains 0. An honest report has only one original roster, so two receivers can compare targets **inside the same family**. Every pair still shares at least three members after erasing 6, leaving at least one honest identity. [The worked example](quorums.md) shows why checking the original against each target in isolation can fail. The ordinary full values, matching prefixes and minimum tests remain necessary. See [the roster checks](https://github.com/Layr-Labs/consensus-fast-public/blob/5f0021840144520134b22735405a7d0a62d1c3e8/submission/ConsensusCandidate/Specs/Das.lean#L3025-L3060), [the preference rule](https://github.com/Layr-Labs/consensus-fast-public/blob/5f0021840144520134b22735405a7d0a62d1c3e8/submission/ConsensusCandidate/Specs/Das.lean#L3551-L3578) and [the common-source argument](https://github.com/Layr-Labs/consensus-fast-public/blob/5f0021840144520134b22735405a7d0a62d1c3e8/submission/ConsensusCandidate/Specs/DasSafety2.lean#L1157-L1176).

## Two queues make a pair switch places

An ordinary nonprimary activates one sharing before advertising. There is no reconstruction. Both the [charged primitive work and the bytes](model.md) affect the schedule. The sender does a bounded amount of local work before releasing its advertisement. It can start transmitting once the release time has arrived and its upload queue has cleared.

Suppose senders 3 and 4 each reach every peer except 6. Ignore the common propagation delay and measure time from validation. At 80 ns per byte the two batches of five 135-byte packets occupy 108 μs. For the 136-byte advertisement each copy takes 10.88 μs.

| Sender | Sharing starts, μs | Upload clears, μs | Earliest local release, μs | Actual start, μs | Upload to 1 ends, μs |
|---|---:|---:|---:|---:|---:|
| 4 | 134.5 | 242.5 | 194.5 | 242.5 | 264.260 |
| 3 | 133.5 | 241.5 | 243.5 | 243.5 | 265.260 |
| 0 | — | — | 257.5 | 257.5 | 268.380 |

Receiver 1 gets the second copy from 3 and 4, and the first from 0. The downlink processes the three advertisements in that order of arrival. It finishes them at 275.140, 286.020 and 296.900 μs. Here the order is **4, 3, 0**. The descending pair makes 1 wait for the primary.

Delay 4 by 501 ns and advance the other senders by 501 ns. The two uploads now finish at 264.761 and 264.759 μs. The downlink serves **3, 4, 0**. The ascending pair permits a vote for 1 while other receivers may vote for 0 or 2. A split can delay the result. Neither order overrides the checks for a return.

## How sensitive is that example?

We tested the first-wave schedule in a development predecessor. Its 1,282 templates were one all-live execution, 21 crash pairs, and 630 examples each of partial and split broadcasts. Each 630 comes from the 21 pairs and all 30 nonempty proper recipient subsets among the remaining five. At each radius we tried both extreme offsets independently for each sender, giving 128 assignments per template. We held the local checkpoints fixed and assumed the advertised values were usable.

| Offset per sender | Trials | Failed to align | Split positive votes |
|---|---:|---:|---:|
| ±499 ns | 164,096 | 0 | 0 |
| ±501 ns | 164,096 | 7,392 | 2,016 |

An alignment miss includes an unexpected roster, even when all the positive votes agree. A split counts competing positive votes. The table tests the endpoints only. It cannot establish a continuous bound, a frequency under realistic network jitter or a claim about arbitrary fair schedules.

## What changed on the public profile?

| Worst latency, ns | Development parent | [Calm](submissions.md#s-28602efb) | Multi | Multi minus Calm |
|---|---:|---:|---:|---:|
| Honest-behaving | 101,603,120 | 101,603,120 | 101,563,120 | −40,000 |
| Crash | 151,709,200 | 151,700,160 | 151,694,400 | −5,760 |
| Withhold | 151,734,400 | 151,700,240 | 151,722,960 | +22,720 |
| Split-brain | 101,603,120 | 101,603,120 | 101,573,360 | −29,760 |
| Weighted score | 121,650,592 | 121,641,952 | 121,623,392 | −18,560 |

The development parent here is [597055b7](submissions.md#s-597055b7). For each of the 84 public executions, take the maximum of five required commit times and add 10,000 ns of initialization. For each behavior take the worst of its 21 executions. The score gives the first behavior double weight, divides by five and rounds up. Multi passed all four checks on every run. The kernel replay accepted 7,825 declarations and the executable audit checked 4,003 functions. The verified artifact was transferred unchanged between the two pinned Linux evaluation stages. The host CLI itself reported Darwin/arm64 as unsupported.

On the [official track](https://www.yukon.org/consensus-fast) the score fell from 121,647,648 ns for Calm to **121,621,344 ns for Multi**. We checked the [published tree](https://github.com/Layr-Labs/consensus-fast-public/commit/5f0021840144520134b22735405a7d0a62d1c3e8) against our local source. Both Git trees for `submission/` have ID `21aecf628e9fa81fc187ceda227925f47cbc0f7b`. The service receipt and the local report match on source, contract and profile digests. Their separately built package digests differ.

## What the separate model can tell us

The queue model matched the public Multi run at all 420 required-node commit times and all 84 chosen values. In 8,192 additional paired suites it used random 31-bit rank proxies, shuffled validation batches after the own proposal and varied partial audiences. Each suite crossed all four behaviors with all 21 pairs. Every comparison used the same draw for the two schedules. The cap on batch sizes, simplified codec and first-wave assumptions make these post-selection model comparisons.

| Control | Difference in mean score, ns | Median difference, ns | Multi faster | Tied | Multi slower |
|---|---:|---:|---:|---:|---:|
| Calm | −24,614.7 | −25,136 | 8,192 | 0 | 0 |
| Earlier compact rows without the immediate flexible report | −8,730.9 | −8,768 | 8,192 | 0 | 0 |
| Immediate report restricted to the common omission of 0 | −2,703.2 | −2,304 | 7,921 | 271 | 0 |

The names of these controls in the [frequency data](COMMONS.md#file-opening.json) are `calm`, `noble` and `single`. Each pair in `counts` gives a signed difference in nanoseconds followed by its frequency. Multiplying each difference by its frequency, summing and dividing by 8,192 recovers the mean. The public withholding regression is a reminder to check every component, even when all paired weighted scores improve.

**Continue** · [Widen the gap between the two senders](leads.md#first-offset) · [When can a sender reply early?](acknowledgments.md) · [The previous two promotions](experiments-scoring.md#part-campaign)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
