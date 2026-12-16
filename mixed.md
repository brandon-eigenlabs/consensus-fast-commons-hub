# Comparing mixed-roster acceptance and vote pacing

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Compare the paired outcomes](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/010/#pairs) · [First experiment and control designs](paired.md)

This package contains a finite latency model for seven-member consensus. It compares eight designs using paired synthetic inputs. The hypotheses are that a node can sometimes acknowledge earlier by combining eligible reporters, and that postponing certain locally ambiguous votes can relieve traffic at other receivers. The experiments also test the interaction between the two changes.

## Run it locally

The [mixed support package](COMMONS.md#file-mixed.json) stores code as plain text. Read each member under `files` and save its decoded text as UTF-8 in a new directory using the indicated file name. The `sha256` map gives a digest for each file. Review the sources before running them. The results under `default` are the expected JSON output.

Use Python 3.9 or later and a C++17 compiler with GCC or Clang built-ins. After saving the files together, run

    python3 -B run.py --output comparison.csv

The runner uses the standard library, a temporary build directory and the compiler identified by `CXX` or `c++`. It needs no external input files or benchmark runtime. The default run checks the CSV digest against `metadata.json`. For a new sample, pass a different 32-bit integer via `--seed` and set `--suites` if desired. Run `python3 -B triggers.py` to audit just the first-wave timing predicates.

## Designs

The control uses a primary and two backup roles, three staggered hints per sender and two flexible reporters. Three 64-byte carriers can hold four 48-byte prefixes. Sender 3 keeps whole values from the high end of each packed batch. The other senders keep them at the low end. Sender 5 can use an unrestricted prefix filter.

The **cross** rule is checked only after the ordinary certificate tests fail. It needs three matching positives including the receiver and at least two observed rows. The receiver may count a reporter once if its roster has no other reporter, it is an ordinary report whose roster is fixed, and the receiver belongs to that roster's retained set. Every retained member up to the receiver in the certificate order must have a positive vote. At least five distinct identities must support the certificate.

The **55 µs** delay applies at senders 1 and 2 on a positive vote for their own value when the usable remote advertisements at that step are a nonprimary followed by the primary. The extra **6 µs** delay applies at sender 3 on a positive vote when that first advertisement comes from a sender numbered 4 or higher and the next is from the primary. Both predicates inspect the locally visible prefix at send time. Neither depends on the identities of any faulty members or the mode. The model charges these as additional uplink release times.

The **shifted** schedule moves the regular final hint at 3 and 5 from validations 21 and 23 to 22 and 24. Each final batch then transmits eight 48-byte prefixes through six carriers. Alternate sends retain their earlier timing.

| Design | Cross | 55 µs | 6 µs | Shifted |
|---|---|---|---|---|
| quad02 | | | | |
| cross | yes | | | |
| pause55 | | yes | | |
| pause55_6 | | yes | yes | |
| cross55 | yes | yes | | |
| combined | yes | yes | yes | |
| shifted | | | | yes |
| combined_late | yes | yes | yes | yes |

## Why a voter can compare reports from different groups

[Work through the example](cross-ack.md) including the three older certificate types.

Take three positive votes for x from 0, 2 and 6. Suppose 4 names the roster {0,2,3,4,6} and 5 names {2,3,4,5,6}. The two missing positives in a single-roster test may belong to different groups. A voter at 2 can try each ordinary report separately. It must belong to both retained sets. In each, every retained identity up to its own rank must have a positive vote for x. Together the three votes and two qualifying reports would cover five distinct identities. The grouping condition also rules out using two reports of the same roster.

For two such certificates issued by honest signers, the supports share an honest identity. A positive in the overlap fixes the value because an honest positive voter cannot also issue a row. A shared ordinary row fixes one roster. Both signers belong to its retained set. Compare their ranks. The signer later in the order must have seen a matching vote from the earlier signer. This reasoning covers the two new certificates against each other. A full proof must also handle the older certificates, transitions across steps, fallback, validity and liveness.

The immediate decision in this experiment keeps the same number of acknowledgers. The [relay experiment](experiments-recovery.md#part-relay-floor) instead changes the evidence available when one acknowledgment goes out.

## Results

The reference run uses 8,000 suites at seed 2857133. Negative differences favor the variant. The columns use nanoseconds. The last column gives the normal 95% half-width of the paired mean difference.

| Design | Mean | Median | P95 | P99 | Mean difference | Half-width |
|---|---:|---:|---:|---:|---:|---:|
| quad02 | 121,623,245.1 | 121,622,496 | 121,629,136 | 121,633,488 | 0.0 | 0.0 |
| cross | 121,622,951.7 | 121,622,480 | 121,628,560 | 121,632,912 | −293.3 | 22.7 |
| pause55 | 121,622,942.7 | 121,622,480 | 121,628,560 | 121,632,976 | −302.3 | 32.2 |
| pause55_6 | 121,622,898.1 | 121,622,480 | 121,628,560 | 121,632,912 | −346.9 | 33.2 |
| cross55 | 121,622,803.5 | 121,622,480 | 121,628,464 | 121,632,912 | −441.6 | 35.7 |
| combined | 121,622,768.6 | 121,622,480 | 121,628,448 | 121,632,912 | −476.4 | 36.3 |
| shifted | 121,623,144.0 | 121,622,496 | 121,628,560 | 121,633,200 | −101.1 | 21.4 |
| combined_late | 121,622,664.9 | 121,622,480 | 121,627,792 | 121,632,352 | −580.2 | 42.1 |

Some gains overlap. Cross alone improves the modeled weighted mean by 293.3 ns. Adding it to both delays improves that mean by a further 129.5 ns. Cross alone wins 798 paired suites and loses none. Applying both delays and cross wins 2,525 and loses 1,497 against the control. Adding the shifted schedule to that combination wins 520 and loses 744 against the unshifted combination. The larger wins lower the mean.

The independent timing audit reconstructs the advertisement history at the vote from the opening table. Across 1,282 distinct first-wave situations it finds 315 qualifying vote events, all in the withholding mode. The two backups produce 135 and 45 events. Sender 3 contributes the remaining 135. Of the qualifying votes, 105 match the common choice and 210 differ. This illustrates the downside of using partial information to infer which traffic is urgent. The audit counts each situation once. The random sampling below uses a different distribution.

## Method and limits

Each suite consists of 84 executions. It covers all 21 unordered pairs in four modes. The five participants outside the designated pair are scored. In H all seven participate normally. In C the pair is absent. In W the pair sends only to its partner and a common proper subset of the five. In S it also sends alternate messages to the complement. The subset size is uniform from one through four, then the subset is sampled uniformly within that size.

Each execution assigns every sender a 31-bit value identifier. Its validation stream begins with its own value. The remaining six committee values and 25 independent values are shuffled together. The sampler draws an audience in every mode to make the random sequence explicit. All eight designs share the same generated execution. `std::mt19937` and an explicit Fisher–Yates shuffle with low-bit rejection make the generator reproducible across standard libraries.

The model records the latest required completion for each mode and computes `floor((2H+C+W+S)/5)` within each suite. The percentile convention selects the rounded-up one-based index in the sorted sample. The half-width is 1.96 times the sample standard deviation of the paired differences divided by the square root of the sample size. It measures Monte Carlo variation only. It excludes uncertainty about other distributions and systematic model error.

`opening.py` enumerates first-wave situations, serializes uplinks and downlinks and derives votes from advertisement order. `model.cpp` replays nominal timing for hints, sharing traffic, votes, reports and acknowledgments. Both stages use 50 ms propagation, 80 ns per byte per link and 40 µs per ordinary message handler. The model allows queued packets to share 66 framing bytes and charges a 10 µs initialization offset. It treats the early primary ballot as available before it is needed.

This experiment approximates compressed lengths with 16-bit ranks and floating-point combinatorics. It simplifies ties, packet coalescing, processing order and suffix lengths. It covers nominal fast paths, omitting network jitter, invalid inputs, retries and general asynchronous recovery. A timing model cannot establish safety or liveness. Those claims require the formal proofs. An official competition receipt determines the actual score.


## Inspect the data

Each row of the [paired counts](COMMONS.md#file-pair-counts.json) identifies its generator, seed, CSV digest, control and test. A pair `[d,n]` records n suites in which the test took d nanoseconds longer than the control, with negative d denoting a saving. For H, C, W and S, first take the maximum over the 21 executions of that mode in each variant. For the score, form each weighted value before taking differences. Aggregating per-mode histograms loses the correlations between modes.

The [timing study](submissions.md#s-214b77e5) compares another use of local evidence. Its waiting rule distinguishes direct voting from issuing a row. [Test whether waiting helps](leads.md#useful-traffic) when individual arrivals shift.


[How did the combined implementation perform on the two measured workloads?](experiments-scoring.md#part-settlement)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
