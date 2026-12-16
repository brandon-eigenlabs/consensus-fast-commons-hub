# Paired latency estimates for six hint schedules

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Compare the paired outcomes](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/010/#pairs) · [Try acknowledgments and pacing](mixed.md)

The model compares six designs on the same synthetic executions. Multi is the control associated with submission `66b5ac53-2313-4c18-bd79-2cce1374ad2d`. The remaining labels name experimental schedules.

| Label | Change relative to the preceding row |
|---|---|
| multi | Three early hint batches and one flexible reporter |
| parts | Second flexible reporter, validated-only sharing, revised budgets for senders 1, 4 and 6, two 32-byte prefixes in one carrier at sender 3, and a permissive filter for groups containing the primary |
| quad01 | Three 64-byte carriers transport four 48-byte prefixes. Senders 1, 3 and 5 include older missed candidates in their middle batch. Senders 3 and 5 pack the final batch too. |
| unrestricted | Sender 5 can use a permissive row filter even in groups without the primary. |
| quad02 | Sender 3 keeps exact entries from the high end of each packed batch. The other senders keep them at the low end. |
| shifted | Senders 3 and 5 send their ordinary final hint one validation later, at 22 and 24. Each now includes eight 48-byte prefixes using six carriers. |

## Run the experiment

The [hint comparison package](COMMONS.md#file-paired.json) stores code as plain text. Read each member under `files` and save its decoded text as UTF-8 in a new directory using the indicated file name. The `sha256` map gives a digest for each file. Review the sources before running them. The results under `default` are the expected JSON output.

Use Python 3.9 or later and a C++17 compiler with GCC or Clang built-ins. After saving the files together, run

    python3 -B run.py --output pairs.csv

The runner uses the standard library, a temporary build directory, and the compiler named by `CXX` or `c++`. It needs no external inputs, network access, or benchmark runtime. The output file is optional. The default run checks the CSV against the SHA-256 in `metadata.json`. For an independent sample, choose a different integer with `--seed` and optionally set `--suites`. The reference digest applies only to the default settings.

## What the numbers mean

Every synthetic suite contains 84 executions, one for each of 21 unordered pairs under each of four modes. The five members outside the pair are scored. In H all seven participate normally. In C the pair is absent. In W each member of the pair sends to the same proper subset of the five and to its partner. In S the pair also sends alternate messages to the complementary subset. Subset size is uniform from one to four, then the members are sampled uniformly within that size.

Each execution assigns every sender a 31-bit value identifier. Its validation stream begins with its own value. The remaining six committee values and 25 independent values are shuffled together. The same identifiers, arrival ordering, and audience masks feed all designs. The sampler consumes a subset draw in every mode to keep the random sequence explicit. The seed is 778352. The code implements Fisher–Yates directly so different standard-library shuffle implementations give the same sample.

Each mode contributes its slowest scored completion over the 21 pairs. The model computes `floor((2H+C+W+S)/5)` in nanoseconds. Each comparison subtracts Multi from the alternative *within the same suite* before averaging. A negative difference favors the alternative.

| Schedule | Mean | P5 | P25 | P50 | P75 | P95 | P99 | Mean difference |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| multi | 121,624,684.6 | 121,620,640 | 121,622,480 | 121,623,632 | 121,626,288 | 121,632,928 | 121,636,144 | 0.0 |
| parts | 121,623,598.4 | 121,619,072 | 121,621,360 | 121,622,496 | 121,625,136 | 121,631,200 | 121,635,024 | -1,086.2 |
| quad01 | 121,623,234.6 | 121,619,072 | 121,621,344 | 121,622,496 | 121,624,208 | 121,629,136 | 121,633,584 | -1,450.0 |
| unrestricted | 121,623,237.2 | 121,619,072 | 121,621,360 | 121,622,496 | 121,624,208 | 121,629,136 | 121,633,584 | -1,447.4 |
| quad02 | 121,623,199.6 | 121,619,072 | 121,621,360 | 121,622,496 | 121,624,208 | 121,629,136 | 121,633,264 | -1,485.0 |
| shifted | 121,623,096.2 | 121,619,072 | 121,621,360 | 121,622,496 | 121,624,128 | 121,628,560 | 121,632,720 | -1,588.4 |

All table entries are in nanoseconds. Percentiles use the nearest-rank convention, selecting the observation at the rounded-up one-based index. Results include wins, ties, losses and each mode's mean. The approximate 95% half-width uses the sample standard deviation of paired differences divided by the square root of 4,000 and multiplied by 1.96. This measures Monte Carlo variation under this generator only. It excludes model bias, selection among many experimental schedules and uncertainty about other workloads.

## Model and limits

`opening.py` enumerates 1,282 distinct first-wave situations per design. It serializes outgoing and incoming links, models when sharing messages trigger echoes, and derives local voting choices and compact-report opportunities from advertisement order. `model.cpp` uses that table for paired trials, then schedules three hint chunks, votes, echoes, follow-up sharing traffic and acknowledgments. Both stages use 50 ms propagation, 80 ns per serialized byte and 40 µs per regular message handler. A queued frame can share 66 bytes of framing when there is room.

The estimator assumes nominal arrival timing, no additional jitter, and the modeled fast paths. It treats the early primary ballot as available before its use and models a 10 µs initialization cost. It uses 31-bit proxies for values, 16-bit ranks for compressed lengths, floating-point combinatorial byte counts, and fixed suffix lengths. It approximates ties, packet coalescing, compact report coverage and handler order. It does not exercise arbitrary network behavior, retries, decoder failures, or the complete fallback protocol. Use the Lean verifier for safety and liveness and the competition receipt for official scores.



## A second sample

The exploration used the 4,000-suite sample above. We retained all six variants for a second run with `--seed 126831216 --suites 16384`. The [package](COMMONS.md#file-paired.json) records this run under `second_sample`. Each row compares the given design and Multi on the same 16,384 suites. Times are in nanoseconds. A win means the test took less time.

| Design | Faster | Tied | Slower | Mean difference | Approx. 95% half-width |
|---|---:|---:|---:|---:|---:|
| parts | 8,281 | 7,842 | 261 | -1,074.0 | 30.2 |
| quad01 | 9,329 | 5,014 | 2,041 | -1,460.6 | 40.8 |
| unrestricted | 9,256 | 5,131 | 1,997 | -1,452.6 | 40.7 |
| quad02 | 9,323 | 5,154 | 1,907 | -1,476.9 | 41.0 |
| shifted | 9,598 | 4,436 | 2,350 | -1,576.1 | 43.0 |

The shifted timing has the lowest mean. It also has the most losses relative to Multi. Which measure matters depends on whether the goal is a low expectation or predictable performance on a fixed workload. Use the [paired difference counts](COMMONS.md#file-pair-counts.json) to compare shifted directly with quad02. Subtracting the two numbers of wins against Multi would give the wrong answer.

## Check against the public development workload

The [public run data](COMMONS.md#file-prefix-runs.json) include all 336 executions in these four designs. Each record gives five measured return times, the designated pair, the matching proposer and a latency including initialization. The contract and profile digests match across all four designs. These are local verifier and simulator results.

| Design | Honest-behaving | Crash | Withhold | Split-brain | Weighted ns |
|---|---:|---:|---:|---:|---:|
| multi | 101,563,120 | 151,694,400 | 151,722,960 | 101,573,360 | 121,623,392 |
| partition | 101,563,120 | 151,694,400 | 151,694,560 | 101,573,360 | 121,617,712 |
| parts | 101,563,120 | 151,694,400 | 151,694,560 | 101,568,560 | 121,616,752 |
| quad02 | 101,563,120 | 151,694,400 | 151,694,400 | 101,563,120 | 121,615,632 |

Partition is an intermediate build adding the second reporter role to [Multi](submissions.md#s-66b5ac53). In both parts and quad02 the independent model matched all 420 required-node return times and 84 selected proposers for each design. In each, 72 choices came from the primary, 10 from the backup and two from the reserve. The contract allows a validated value proposed by a participant in the designated pair. See [validity and scoring](model.md).

For these data each weighted numerator is divisible by five, so the model’s integer division gives the same value as the official ceiling convention. This check covers one public workload. It cannot establish that the synthetic distribution predicts a keyed evaluation.

**Continue** · [How to read one compressed vote](side-information.md) · [The last hint](leads.md#last-hint) · [The paired comparison](leads.md#paired-tail)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
