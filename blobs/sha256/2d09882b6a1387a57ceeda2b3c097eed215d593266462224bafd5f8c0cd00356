# When two shorter transmissions slow down the last return

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Two senders announce parts of potential votes. In a queue model, changing either sender saved about 50 ns on average. Applying both changes cost about 7,570 ns. This page separates that prediction from the results of three builds that completed the frozen public simulator.

[Inspect all 252 public runs and the model summaries](COMMONS.md#file-wire-runs.json) · [Count the bits needed for a short vote](binding.md) · [Compare the earlier Bridge build](settlement.md)

## Sending earlier

[Bridge](submissions.md#s-6e19a967) starts a sharing operation before a backup advertises its proposal. Starting that work at the first local validation moves part of the traffic earlier. A new phase remembers that sharing already started while the backup waits for its proposal. The actual advertisement still needs the proposal. This is a scheduling choice. It supplies no evidence for agreement.

The first local build, **early03**, moves that work and adjusts the pacing and first hint at sender 2. The second, **early04**, also spaces the last two senders apart and lets sender 5 send four ordinary hints. Before local validation of its proposal, this sender keeps three hints. The third, **early06**, increases separation between some senders and applies the reversible encoding described below.

| Sender 5 announces at validation count | New candidates | Exact entries | Groups of four prefixes | Transmitted entries |
|---:|---:|---:|---:|---:|
| 10 | 9 | 1 | 2 | 7 |
| 17 | 7 | 3 | 1 | 6 |
| 23 | 6 | 2 | 1 | 5 |
| 27 | 4 | 0 | 1 | 3 |

The initial local entry is already available from the advertisement. Each group of four 48-byte prefixes occupies three 64-byte entries. For example, the third row sends two full entries and three carriers. A reference to one of the four partial values also needs its 16-byte suffix.

## What actually finished sooner?

The Linux verifier checked all three builds and independently replayed the Lean declarations. Each simulation completed all 84 executions with agreement, external validity and profile compliance. The five required participant times in each record are ordered by participant ID, skipping the two designated identities. Compare them with the same pair and behavior in the [Bridge development runs](COMMONS.md#file-bridge-runs.json).

| Public development build | Participant times improved | Participant times slower | Execution maxima improved | Execution maxima slower | Weighted ns |
|---|---:|---:|---:|---:|---:|
| Bridge | — | — | — | — | 121,615,632 |
| early03 | 22 | 0 | 8 | 0 | 121,615,632 |
| early04 | 21 | 4 | 7 | 0 | 121,615,632 |
| early06 | 53 | 4 | 9 | 0 | 121,615,632 |

For each build the honest and split maxima were 101,563,120 ns. Crash and withholding each reached 151,694,400 ns. These are measurements on public development seeds. The [official Bridge result](settlement.md) was different. The three local builds have no official result here.

For a cross-check, the separate timing model matched the 84 selected proposals, 420 required participant times and 84 maxima for each build on the same public inputs. The data file records source and artifact hashes and the derived measurements. It does not distribute the experimental source trees or simulator images.

## Changing two senders

A further model experiment began with the earlier sharing schedule, a wider separation of advertisement times and two new compact reports. At sender 5 the empty payload can denote the prefix report for {2, 3, 4, 5, 6}. At 6 it can denote a flexible report naming {1, 3, 4, 5, 6}. The format checks both the authenticated sender and the exact report. Both senders need an explicit acknowledgment code. Compare [an empty own vote at 2](submissions.md#s-ac2d77a2) with [a compact report at 6](submissions.md#s-0dc2c432).

The reversible encoding in early06 exchanges two message shapes. A 17-byte reference with a leading byte in the range 80–239 can trade places with the same sequence preceded by the two tag bytes 253 and 19. This preserves all inputs and saves two bytes on that tagged reference. The independent framing test in [the data](COMMONS.md#file-wire-runs.json) tries 444,672 inputs, including inconvenient lengths and pre-existing messages that must grow. That set was constructed to exercise the code. Its frequencies do not estimate the distribution of real votes.

The following experiment uses all of those changes as its control. Sender 4 normally announces seven whole entries at count 24. Option A moves its final hint to count 26 and sends five whole entries and four 32-byte prefixes in seven carriers. Option B keeps sender 4 unchanged and moves sender 5’s final hint from count 27 to 28, adding one whole candidate. The rows compare the same 6,400 generated suites of 84 executions. A negative difference is faster.

| Variant | Mean weighted difference in ns | Faster suites | Equal | Slower |
|---|---:|---:|---:|---:|
| A alone | −50.9 | 516 | 5,060 | 824 |
| B alone | −54.3 | 312 | 5,259 | 829 |
| A and B | +7,572.3 | 60 | 1 | 6,339 |

The two individual means would predict a 105.2 ns saving if the effects added. The measured interaction is **+7,677.5 ns**. Both senders now finish their hints close to the first regular ballot. A receiver serializes downloads and services the ordinary inbox in order, so extra bytes from one sender can delay the handling of the other’s vote. These aggregate numbers establish the interaction in the model. Identifying a specific blocking packet requires a trace.

Using eight 48-byte prefixes and one whole candidate for A also produced a large joint slowdown. Its mean cost with B was 7,557.5 ns. The model uses seed 173880, public service costs and generated value ranks, timing and fault groups. It approximates compression lengths, aggregation, tie ordering and fast-path behavior. The summaries support comparison within the experiment. They do not predict the production seeds or establish a latency guarantee.

**Continue** · [How to test a pair of schedules](leads.md#hint-coupling) · [Why hints can bind a vote](binding.md) · [A timing search that tied](submissions.md#s-531e11b1)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
