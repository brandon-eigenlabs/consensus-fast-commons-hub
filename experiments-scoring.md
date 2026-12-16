# Experimental comparisons and scoring

[Library](README.md) · [Evidence](COMMONS.md) · [Original files](COMMONS.md#experiment-files)

Each chapter preserves an earlier report. Its filename and digest identify the original standalone article. Section headings and links here follow the combined report.

<a name="contents"></a>
## Chapters

- [Two ways to move the next vote forward](#part-campaign)
- [The same average can hide different delays](#part-schedules)
- [When does a faster withholding run still lose?](#part-comparison)
- [When a faster public run loses on the official workload](#part-settlement)

<a name="part-campaign"></a>
## Two ways to move the next vote forward

[Original campaign.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/campaign.md) · `sha256:584064c85ded7d8a1126d1e00eb61d6d0db4994b1165c0590e296c5a6fb52d68`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

These two December 15 submissions successively improved the full-track record. Both authors started from [597055b7](submissions.md#s-597055b7). One changed the timing for two receivers. The other changed what a reporter can say before it learns a value.

| Submission | Public ns | Official ns | Official change from the common parent |
|---|---:|---:|---:|
| [597055b7](submissions.md#s-597055b7) | 121,650,592 | 121,663,664 | — |
| [14cb3cd2](submissions.md#s-14cb3cd2) | 121,648,784 | 121,660,912 | −2,752 |
| [28602efb](submissions.md#s-28602efb) · Calm | 121,641,952 | 121,647,648 | −16,016 |

The official reduction from the first new record to the second was **13,264 ns**. We compared the [promoted parent](https://github.com/Layr-Labs/consensus-fast-public/commit/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2) with both public sources. The competition promotes each accepted tree on top of the preceding record. These two implementations were developed in parallel. A Git parent can differ from the design an author actually modified.

### Two receivers with the same opportunity

[14cb3cd2](https://github.com/Layr-Labs/consensus-fast-public/commit/f22ad3092c4dc8514bf52a2b886c09d36694363f) lets receivers 3 and 4 both wait until the eleventh validation for their first local hint. They can still vote earlier. If the reserve alone leads, either receiver may choose it immediately. If the secondary arrives with its trailing ping, they can instead choose that secondary. The second opportunity matters when one of the two receivers is slow or missing.

The primary can also send a short alternative, then queue a train of pings so the following vote leaves later. Different hint budgets for ordinary and alternative proposals change how much room remains on the upload link. The public number in the table is the author's measurement. We read the source and have not independently rerun that branch.

### An early roster that survives a change of interpretation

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

### Which change helped?

Changing any one parameter may change which pair sets the maximum. A development version with the original 0, 1 and 2 proposal order reached 121,648,784 ns publicly, the same result reported for the other submitted branch. A tie on one workload can conceal different ways to get there. Our development comparison also changed report timing, so it does not isolate the effect of participant 6.

For a separate check, we drew 4,096 matched synthetic suites in a simplified queue model. Each included four behaviors and 21 pairs. Using the same draws for Calm and the common parent, the modeled score fell 4,056 times, rose 39 times and tied once. The median reduction was 12,608 ns. The largest regression was 6,832 ns. The model uses rank proxies and a restricted visibility family. It does not run recovery and provides no certificate. These are exploratory results after tuning.

A more informative follow-up would hold the role assignment and wire schedule fixed, then vary only the early release and the recognized family. Count each receiver that reaches the same justified vote one handler earlier. Record the changed maximum separately.

**Continue** · [Change the family in a worked example](quorums.md) · [Follow the score calculation](model.md) · [Test reporter concentration](leads.md#concentration)


**Next** · [Multi changes the report and the order of advertisements](opening.md).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-schedules"></a>
## The same average can hide different delays

[Original schedules.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/schedules.md) · `sha256:42c4fb2f09080bfbaba4dfaaa17c1c7a00204e07a13129a7319bbffaa4141e93`

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Library](README.md) · [The timing calculation](experiments-latency.md#part-phase) · [The paired counts](COMMONS.md#file-schedules.json) · [Public versus production](experiments-recovery.md#part-symbol)

Two ways of spacing the first messages differ by **0.06 ns** in the average score of 9,000 paired suites. Look at individual decisions and the choice matters. In the split-brain runs, the first adjustment makes 593 executions slower than the reference. The spaced version makes none slower. In the withholding runs the first adjustment has no regressions and the spaced version has 128.

### What changed?

1. [Stagger](submissions.md#s-b5dd9db7) separates the senders’ early traffic and lets some reports serve several groups.
2. [Symbol](submissions.md#s-505094bd) lets one participant signal support for the primary before sending a value-bearing vote.
3. **Strict** requires the voters for a value to belong to the group being counted. It combines a stricter test for ordinary certificates with a different rule for unmarked votes and [a small set of permitted uses of each report](strict.md). It also changes the order of some outgoing messages. This comparison bundles several changes.
4. **Reference** changes a single local choice at 5. When it has heard from 2 and reaches its first local checkpoint, it can send a report for the group 23456.
5. **First adjustment** and **Spaced** each change the reference launch times. The spaced schedule also makes two ordinary advertisements two bytes longer. [Follow a single checkpoint](experiments-latency.md#part-phase) to see why a larger packet can help.

### Count scores and decisions separately

For a suite, take the maximum time to the last honest decision over 21 designated pairs for each fault behavior. Double the honest-behaving maximum, add the other three, divide by five and round up. Apply this calculation to each design on the same suite. Negative changes favor the first design.

| Comparison | Mean change in ns | Faster | Tied | Slower | Largest loss in ns |
|---|---:|---:|---:|---:|---:|
| Symbol vs Stagger | −1,173.6 | 4,441 | 2,694 | 1,865 | 7,984 |
| Strict vs Symbol | −984.1 | 5,231 | 11 | 3,758 | 8,080 |
| Reference vs Strict | −72.6 | 441 | 8,559 | 0 | 0 |
| First adjustment vs Reference | −258.4 | 793 | 8,207 | 0 | 0 |
| Spaced vs Reference | −258.3 | 793 | 8,205 | 2 | 352 |
| Spaced vs First adjustment | +0.06 | 0 | 8,998 | 2 | 352 |
| Spaced vs Stagger | −2,488.5 | 6,776 | 42 | 2,182 | 7,664 |

When switching from First adjustment to Spaced, **3,797 individual split-brain executions improve** and none slow down. All 9,000 split-brain maxima stay the same. In withholding runs, another 1,000 individual executions improve, 128 slow down, and two maxima increase. A maximum can stay fixed through thousands of improvements to other cases. It takes only one newly slow case to move it.

A choice depends on what must stay stable. First adjustment protects every observed suite score relative to the reference. Spaced keeps a larger margin for [eleven timing comparisons](experiments-latency.md#part-phase), 750 ns against 140 ns under independent shifts. Neither set of observations establishes a bound for the asynchronous protocol.

### Check the arithmetic

The [data](COMMONS.md#file-schedules.json) include the histogram of paired changes for each comparison. Download the file alongside this snippet to recompute each mean, count the regressions and estimate the sampling error with Python 3.

```python
import json
from math import sqrt
from pathlib import Path

study = json.loads(Path("schedules.json").read_text())
n = study["suites"]
for r in study["contrasts"]:
    h = r["weighted_histogram"]
    assert sum(c for x, c in h) == n
    average = sum(x*c for x, c in h) / n
    losses = sum(c for x, c in h if x > 0)
    variance = sum(c*(x - average)**2 for x, c in h) / (n - 1)
    assert round(average, 4) == r["change"]["mean"]
    assert losses == r["slower"]
    print(r["candidate"], r["comparator"], average, losses, 1.96*sqrt(variance/n))
```

The file contains summaries of a local timing model with synthetic validation orders, generator seed 1487391551 and fixed network costs. The model approximates ranks and traffic. The histogram supports an arithmetic check of the comparison. It contains neither protocol traces nor a complete simulator. The error estimate describes variability across modeled pairs. It omits model error and selection effects. Several versions were chosen after exploring related simulations.

The [separate Symbol comparison](experiments-recovery.md#part-symbol) used a different sample. Its public, model and official results illustrate why the sign of a measured change can differ from a prediction.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-comparison"></a>
## When does a faster withholding run still lose?

[Original comparison.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/comparison.md) · `sha256:7360f93d66ac7d21903e546310cfdc05a1ab2e9d970d3d3bff918bced3441d40`

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The same two protocols changed places between the public run and the leaderboard. [Triangle](submissions.md#s-3cefc635) took 121,616,784 ns with public inputs. [Witness](submissions.md#s-4629e43b) took 121,615,744 ns, a gain of 1,040 ns. With production inputs the two scored 121,618,432 and 121,618,480 ns respectively. Witness passed verification but missed promotion by 48 ns. The direction changed even though the implementation, profile and contract digests matched between environments for each protocol.

The following examples use independent synthetic data. They illustrate how the weighted score can change. They do not explain which cases determined the production scores.

The first of five synthetic batches contains this pair. Both models receive the same synthetic inputs. The change is the Witness maximum minus the Triangle maximum for the same behavior. Lower is better.

| Maximum over 21 assignments, ns | Triangle | Witness | Change |
| --- | ---: | ---: | ---: |
| Honest behavior | 101,563,120 | 101,563,120 | 0 |
| Crash | 151,694,400 | 151,694,640 | +240 |
| Withholding | 151,694,480 | 151,694,080 | −400 |
| Split | 101,563,120 | 101,563,620 | +500 |
| Weighted suite | 121,615,648 | 121,615,716 | **+68** |

The score weights the honest maximum twice and each other maximum once, then divides by five and rounds up. The 400 ns saving in withholding is outweighed by the two regressions taken together. The pair is number 126 counting from zero in the batch initialized with 749532691. It points to rows 108 and 134 in the [data](COMMONS.md#file-comparison.json).

The reverse also occurs. In pair 8 from the same batch a 400 ns increase in withholding came with a 15,120 ns improvement on crash and the other two maxima stayed fixed. The suite got 2,944 ns faster.

<a name="part-comparison--comparison"></a>
### What changed in 12,000 paired suites?

The comparison uses five fresh synthetic batches after the protocol choices had been made. The paired change is computed **after** rounding each of the two scores. Each case row below counts only changes for that behavior. The weighted row counts whole suites.

| Quantity | Faster | Tied | Slower | Mean change, ns | Median change, ns |
| --- | ---: | ---: | ---: | ---: | ---: |
| Honest maximum | 0 | 12,000 | 0 | 0 | 0 |
| Crash maximum | 11,188 | 266 | 546 | −884.37 | −320 |
| Withholding maximum | 8,367 | 1,208 | 2,425 | −6,339.47 | −5,200 |
| Split maximum | 52 | 9,721 | 2,227 | +86.41 | 0 |
| Weighted suite | 9,721 | 302 | 1,977 | −1,427.49 | −1,104 |

A faster withholding case went with a slower overall score 72 times. A slower withholding case went with a faster overall score 443 times. Keep the cases paired when assessing a change. Comparing just two independent tables of case quantiles loses this information.

The score changes ranged from −10,800 to +6,832 ns. Treating draws as independent for an approximate normal interval, 1.96 times the standard error of the paired mean was 30.94 ns. Variation between modeled draws does not measure error in the model or bound the score of a single production evaluation.

<a name="part-comparison--source"></a>
### What the data can support

The timing model uses ordered deliveries at seven participants. It draws proposal ranks, shuffles validated inputs and samples recipient groups of the modeled senders. It charges queued frames, message handling, hints, voting and acknowledgments at the published costs. The comparison changes [which groups can use a report](voter.md), the opening order and several encodings. An improvement in this table cannot be attributed to the voter rule alone.

For each batch I checked pairing of the two simulated assignments and their recipient masks and recomputed the maxima from all 2,016,000 per-case timing records. These are modeled fast-path times. The model omits general recovery. For official results and their qualifications use the [competition ledger](index.md) and [protocol studies](submissions.md).

The [signed comparison dataset](COMMONS.md#file-comparison.json) contains every paired set of maxima in its original draw order. It stores 1,239 distinct rows once each. A pair of zero-based row indices selects the Triangle and Witness maxima in that order. The input generator and individual event traces are outside this dataset. The batch hashes record equality of the assignment and recipient masks in the source comparison. The maxima alone cannot reconstruct those masks or establish that a model implements the protocol.

<a name="part-comparison--repeat"></a>
### Recompute the summary

Save this as `recount.py` next to `comparison.json`. Run `python3 -B recount.py`. Each tuple gives wins, ties, losses, mean, approximate 95% half-width, minimum, median and maximum. The program also checks that every row gets used.


```python
"""Run with the signed comparison.json in this directory. Python 3.10+."""
from pathlib import Path
from statistics import mean, stdev, median
import json

data = json.loads(Path("comparison.json").read_bytes())
assert data["units"] == "ns"
assert data["models"] == ["Triangle", "Witness"]
assert data["columns"] == ["honest-behaving", "crash", "withhold", "split-brain"]
rows = data["rows"]
assert len(set(map(tuple, rows))) == len(rows)
for row in rows:
    assert len(row) == 4 and all(type(n) is int and n > 0 for n in row)


def weighted(r):
    h, c, w, s = r
    return (2*h + c + w + s + 4) // 5


def stats(x):
    wins = sum(z < 0 for z in x)
    losses = sum(z > 0 for z in x)
    half = 1.96 * stdev(x) / len(x)**0.5
    return (wins, x.count(0), losses, round(mean(x), 3), round(half, 3),
            min(x), median(x), max(x))


pool = []
used = set()
assert len({r["seed"] for r in data["experiments"]}) == 5
for experiment in data["experiments"]:
    pairs = experiment["pairs"]
    assert len(pairs) == 2400
    gains = []
    for i, j in pairs:
        assert 0 <= i < len(rows) and 0 <= j < len(rows)
        used.update((i, j))
        a, b = rows[i], rows[j]
        change = weighted(b) - weighted(a)
        pool.append([v-u for u, v in zip(a, b)] + [change])
        gains.append(change)
    print(experiment["seed"], stats(gains))
assert used == set(range(len(rows))) and len(pool) == 12000
for name, col in zip(data["columns"] + ["weighted"], zip(*pool)):
    print(name, stats(list(col)))
print("More expensive despite faster withholding",
      sum(w < 0 and total > 0 for h, c, w, s, total in pool))
print("Cheaper despite slower withholding",
      sum(w > 0 and total < 0 for h, c, w, s, total in pool))
```

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-settlement"></a>
## When a faster public run loses on the official workload

[Original settlement.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/settlement.md) · `sha256:f0a31cdefab761e20b9b56da6ab7a20a0fa2f9ac2bbf721da2a7182ebe461198`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The same pair of protocols produced opposite rankings on two workloads. [Multi](submissions.md#s-66b5ac53) leads the official comparison. [Bridge](submissions.md#s-6e19a967) was faster in our public development run. Both passed the verifier and met the grading profile.

### Two comparisons, one scoring rule

| Protocol | Public development, ns | Official, ns | Service outcome |
|---|---:|---:|---|
| Multi | 121,623,392 | 121,621,344 | Promoted |
| Bridge | 121,615,632 | 121,622,480 | Rejected on score |
| Bridge minus Multi | −7,760 | +1,136 | Lower is faster |

The [evidence file](COMMONS.md#file-bridge-runs.json) contains a summary of both evaluations and full public timing records. Use the submission UUIDs in the [competition](https://www.yukon.org/consensus-fast) to check the production outcomes. We developed these two entries and have a stake in their evaluation.

The production verifier reported the same source, contract and profile digests as the local verifier for each entry. The packaged artifact digests differ between builds. Each local development simulation used the artifact from its own verification. Matching source digests settle which version was evaluated. We cannot claim identical machine code across independent builds.

### Why the public results differ

| Public maximum in ns | Honest-behaving | Crash | Withhold | Split-brain |
|---|---:|---:|---:|---:|
| Multi | 101,563,120 | 151,694,400 | 151,722,960 | 101,573,360 |
| Quad | 101,563,120 | 151,694,400 | 151,694,400 | 101,563,120 |
| Bridge | 101,563,120 | 151,694,400 | 151,694,400 | 101,563,120 |

Changing from Multi to Bridge reduced the withholding maximum by 28,560 ns and the split-brain maximum by 10,240 ns. Their weights are both one fifth. The weighted gain was (28,560 + 10,240) / 5 = 7,760 ns. Across the 84 runs, 12 completed earlier, three later and 69 at the same time. Among the 420 required participants, 49 returned earlier and 31 later. The matching input proposer stayed the same in every run.

[Quad](paired.md) is the intermediate design with the revised reporter roles, four prefixes in three carriers and a relaxed short-row filter. From Quad to Bridge we added the [mixed-report rule](cross-ack.md) and changed the release of a few votes after competing advertisements. Bridge shortened six public withholding runs and 17 individual return times, with no regressions relative to Quad. None of those changes moved a public maximum.

The [paired study](mixed.md) compares separate changes on synthetic workloads. These estimates describe designs under a model. The two official scores alone do not identify a slow scenario, demonstrate the effect of an individual change or estimate a probability of winning.

### An independent comparison

A [different pacing study](submissions.md#s-222424fb) kept Multi’s certificate and adjusted hint capacity and release points. Its author reported 1,277 faster suites, 886 slower and 837 ties in 3,000 synthetic comparisons. The average gain reported there was 1,009 ns. The suggested public score for that entry was a model projection. The official evaluation tied Multi at 121,621,344 ns, leaving the leader unchanged.

### Recheck the arithmetic

Download [bridge-runs.json](COMMONS.md#file-bridge-runs.json). The field `score_check_python` contains a short check. Review it and confirm its UTF-8 digest against `score_check_sha256` before running it with Python 3 in the same directory. It recomputes each maximum from the individual times and takes the ceiling of the weighted average. The expected results are 121,623,392 for Multi and 121,615,632 for each of the other two designs.

**Continue** · [Compare paired timing data](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/011/#pairs) · [Study the first response](six-response.md) · [Inspect switching voters](switches.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)
