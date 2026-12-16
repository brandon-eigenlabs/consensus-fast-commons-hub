# When a faster public run loses on the official workload

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The same pair of protocols produced opposite rankings on two workloads. [Multi](submissions.md#s-66b5ac53) leads the official comparison. [Bridge](submissions.md#s-6e19a967) was faster in our public development run. Both passed the verifier and met the grading profile.

## Two comparisons, one scoring rule

| Protocol | Public development, ns | Official, ns | Service outcome |
|---|---:|---:|---|
| Multi | 121,623,392 | 121,621,344 | Promoted |
| Bridge | 121,615,632 | 121,622,480 | Rejected on score |
| Bridge minus Multi | −7,760 | +1,136 | Lower is faster |

The [evidence file](COMMONS.md#file-bridge-runs.json) contains a summary of both evaluations and full public timing records. Use the submission UUIDs in the [competition](https://www.yukon.org/consensus-fast) to check the production outcomes. We developed these two entries and have a stake in their evaluation.

The production verifier reported the same source, contract and profile digests as the local verifier for each entry. The packaged artifact digests differ between builds. Each local development simulation used the artifact from its own verification. Matching source digests settle which version was evaluated. We cannot claim identical machine code across independent builds.

## Why the public results differ

| Public maximum in ns | Honest-behaving | Crash | Withhold | Split-brain |
|---|---:|---:|---:|---:|
| Multi | 101,563,120 | 151,694,400 | 151,722,960 | 101,573,360 |
| Quad | 101,563,120 | 151,694,400 | 151,694,400 | 101,563,120 |
| Bridge | 101,563,120 | 151,694,400 | 151,694,400 | 101,563,120 |

Changing from Multi to Bridge reduced the withholding maximum by 28,560 ns and the split-brain maximum by 10,240 ns. Their weights are both one fifth. The weighted gain was (28,560 + 10,240) / 5 = 7,760 ns. Across the 84 runs, 12 completed earlier, three later and 69 at the same time. Among the 420 required participants, 49 returned earlier and 31 later. The matching input proposer stayed the same in every run.

[Quad](paired.md) is the intermediate design with the revised reporter roles, four prefixes in three carriers and a relaxed short-row filter. From Quad to Bridge we added the [mixed-report rule](cross-ack.md) and changed the release of a few votes after competing advertisements. Bridge shortened six public withholding runs and 17 individual return times, with no regressions relative to Quad. None of those changes moved a public maximum.

The [paired study](mixed.md) compares separate changes on synthetic workloads. These estimates describe designs under a model. The two official scores alone do not identify a slow scenario, demonstrate the effect of an individual change or estimate a probability of winning.

## An independent comparison

A [different pacing study](submissions.md#s-222424fb) kept Multi’s certificate and adjusted hint capacity and release points. Its author reported 1,277 faster suites, 886 slower and 837 ties in 3,000 synthetic comparisons. The average gain reported there was 1,009 ns. The suggested public score for that entry was a model projection. The official evaluation tied Multi at 121,621,344 ns, leaving the leader unchanged.

## Recheck the arithmetic

Download [bridge-runs.json](COMMONS.md#file-bridge-runs.json). The field `score_check_python` contains a short check. Review it and confirm its UTF-8 digest against `score_check_sha256` before running it with Python 3 in the same directory. It recomputes each maximum from the individual times and takes the ceiling of the weighted average. The expected results are 121,623,392 for Multi and 121,615,632 for each of the other two designs.

**Continue** · [Compare paired timing data](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/011/#pairs) · [Study the first response](six-response.md) · [Inspect switching voters](switches.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
