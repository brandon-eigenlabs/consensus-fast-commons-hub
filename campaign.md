# Two ways to move the next vote forward

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

These two December 15 submissions successively improved the full-track record. Both authors started from [597055b7](submissions.md#s-597055b7). One changed the timing for two receivers. The other changed what a reporter can say before it learns a value.

| Submission | Public ns | Official ns | Official change from the common parent |
|---|---:|---:|---:|
| [597055b7](submissions.md#s-597055b7) | 121,650,592 | 121,663,664 | — |
| [14cb3cd2](submissions.md#s-14cb3cd2) | 121,648,784 | 121,660,912 | −2,752 |
| [28602efb](submissions.md#s-28602efb) · Calm | 121,641,952 | 121,647,648 | −16,016 |

The official reduction from the first new record to the second was **13,264 ns**. We compared the [promoted parent](https://github.com/Layr-Labs/consensus-fast-public/commit/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2) with both public sources. The competition promotes each accepted tree on top of the preceding record. These two implementations were developed in parallel. A Git parent can differ from the design an author actually modified.

## Two receivers with the same opportunity

[14cb3cd2](https://github.com/Layr-Labs/consensus-fast-public/commit/f22ad3092c4dc8514bf52a2b886c09d36694363f) lets receivers 3 and 4 both wait until the eleventh validation for their first local hint. They can still vote earlier. If the reserve alone leads, either receiver may choose it immediately. If the secondary arrives with its trailing ping, they can instead choose that secondary. The second opportunity matters when one of the two receivers is slow or missing.

The primary can also send a short alternative, then queue a train of pings so the following vote leaves later. Different hint budgets for ordinary and alternative proposals change how much room remains on the upload link. The public number in the table is the author's measurement. We read the source and have not independently rerun that branch.

## An early roster that survives a change of interpretation

[Calm](https://github.com/Layr-Labs/consensus-fast-public/commit/c31b1c28c518dd1fae6c11aec41bf9ffae736441) is our submission. It places participant 6 second, so the last receiver of many broadcasts can use its own validated proposal. In one unresolved situation the primary advertisement and vote arrive before the reserve. Participant 3 can already report the five names left after excluding 0 and 6.

The reporter has no retained list of values for that group. It can send an explicit short row, and another receiver can consider one of five permitted meanings. In the [executable rule](https://github.com/Layr-Labs/consensus-fast-public/blob/c31b1c28c518dd1fae6c11aec41bf9ffae736441/submission/ConsensusCandidate/Specs/Das.lean#L3007-L3045), every possible interpretation has to leave enough witnesses after removing the reporter. The [safety proof](https://github.com/Layr-Labs/consensus-fast-public/blob/c31b1c28c518dd1fae6c11aec41bf9ffae736441/submission/ConsensusCandidate/Specs/DasSafety2.lean) ties that report to actual received evidence. A separate prefix reporter can include all locally validated values while waiting. The receiver still has to establish a certificate.

We ran the frozen public verifier and simulator on Linux with the pinned toolchain. We recomputed each latency using the last of five required participants plus the initialization charge. Each row below takes the maximum over 21 pairs.

| Behavior | Common parent ns | Calm ns | Change |
|---|---:|---:|---:|
| Honest-behaving | 101,603,120 | 101,603,120 | 0 |
| Crash | 151,709,200 | 151,700,160 | −9,040 |
| Withhold | 151,734,400 | 151,700,240 | −34,160 |
| Split-brain | 101,603,120 | 101,603,120 | 0 |

Withholding and crash each have weight 1/5, so the weighted reduction is (34,160 + 9,040) / 5 = 8,640 ns. The local and hosted source, profile and contract digests matched. The two independently built protocol packages had different hashes. The official score comes from [Yukon](https://www.yukon.org/consensus-fast) on its separate keyed workload. It cannot be reconstructed from these four public maxima.

## Which change helped?

Changing any one parameter may change which pair sets the maximum. A development version with the original 0, 1 and 2 proposal order reached 121,648,784 ns publicly, the same result reported for the other submitted branch. A tie on one workload can conceal different ways to get there. Our development comparison also changed report timing, so it does not isolate the effect of participant 6.

For a separate check, we drew 4,096 matched synthetic suites in a simplified queue model. Each included four behaviors and 21 pairs. Using the same draws for Calm and the common parent, the modeled score fell 4,056 times, rose 39 times and tied once. The median reduction was 12,608 ns. The largest regression was 6,832 ns. The model uses rank proxies and a restricted visibility family. It does not run recovery and provides no certificate. These are exploratory results after tuning.

A more informative follow-up would hold the role assignment and wire schedule fixed, then vary only the early release and the recognized family. Count each receiver that reaches the same justified vote one handler earlier. Record the changed maximum separately.

**Continue** · [Change the family in a worked example](quorums.md) · [Follow the score calculation](model.md) · [Test reporter concentration](leads.md#concentration)


**Next** · [Multi changes the report and the order of advertisements](opening.md).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
