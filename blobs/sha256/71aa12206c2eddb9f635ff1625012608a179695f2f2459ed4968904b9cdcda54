# When is a report worth more than another vote?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Participant 1 has heard a proposal from 6. It could fill the flexible reporting role for several five-member groups that exclude 6. If it waits, it may be able to make a positive vote that counts in even more groups. A different early report issued after hearing **two** proposals may be tied to just one group. A policy that disables both early options changes two different tradeoffs.

See [the last-two proposal](submissions.md#s-3f2d46fd) and [its next change to two empty messages](submissions.md#s-fb797c53). The first study estimated a saving of 990 ns on its own control. In the experiments below, the same restriction would remove a useful one-advertisement option. Applying a proposed rule to a new parent requires a new control.

## Four extracted implementations

Each column comes from all 84 public executions. We checked the returned values at the five required participants, completion, validity, agreement and compliance. The [data](COMMONS.md#file-stagger.json) include per-participant times, the index of the selected proposal, the designated pair, the source and artifact digests and the frozen profile and contract digests. Times in the table include initialization. Smaller is faster.

| Worst time in ns | Multi | Extra packing | Plain | Stagger |
| --- | ---: | ---: | ---: | ---: |
| Honest | 101,563,120 | 101,563,120 | 101,563,120 | 101,563,120 |
| Crash | 151,694,400 | 151,694,080 | 151,694,080 | 151,694,080 |
| Withholding | 151,722,960 | 151,694,080 | 151,717,360 | 151,694,400 |
| Split | 101,573,360 | 101,563,120 | 101,563,120 | 101,563,120 |
| Weighted | 121,623,392 | 121,615,504 | 121,620,160 | 121,615,568 |

- [Multi](submissions.md#s-66b5ac53) is the common ancestor. Its short roles include a flexible report that can help more than one roster.
- All three variants start the sharing earlier, shift the releases, allow [mixed support across rosters](cross-ack.md) and use empty messages at participants 5 and 6 for two distinct reports.
- **Extra packing** uses the [four-prefix encoding](paired.md) at 1, 3 and 5. The first two backups sometimes hold a positive vote for 55 microseconds. The third can wait for six microseconds.
- **Plain** uses only whole entries at 1 and 3, with different hint windows and no such positive-vote pauses. Participant 5 sends four batches at validation counts 10, 17, 23 and 28.
- **Stagger** starts from Plain. It preserves the early one-advertisement report at 1 and suppresses the early two-advertisement report there. If 1 votes after hearing 5 then 0, it adds 15 microseconds of charged work. A reversible encoding also removes a byte from some long votes at the expense of other payloads.

Relative to Multi, Stagger reduced 77 individual return times and increased 11, leaving 332 unchanged. The final required return improved in 18 executions and regressed in three. Two regressions were in withholding and the third was in split behavior. The largest improvement was 34,320 ns. The largest regression was 9,440 ns. The chosen proposer stayed the same throughout. Relative to Plain, Stagger shortened ten individual times and two final returns, with no regressions in this sample. The event model matched all 1,680 required times and 336 selected proposers for the four public controls.

## How often does the choice reverse?

The following paired experiment uses 8,800 independently generated suites and seed 2453791. Every design uses the same suite within a pair. Every suite includes the 21 designated pairs in each of the four behavior classes. The comparison is against Multi throughout.

| Design | Faster | Tied | Slower | Change in weighted mean, ns |
| --- | ---: | ---: | ---: | ---: |
| Extra packing | 7,379 | 47 | 1,374 | −2,343.0 |
| Plain | 8,222 | 112 | 466 | −2,039.8 |
| Stagger | 8,290 | 80 | 430 | −2,129.7 |

The best public score and the lowest paired mean favor Extra packing. The frequency of improvements over Multi favors Stagger. Neither comparison identifies the winner on a particular unseen workload. The independent model estimates the initial waves, including validation order, length and service time. It does not implement the whole recovery protocol. Measured public results above and [official scores](scores.json) have different inputs.

## Compare individual ways to wait

A narrower rule is to wait when two nonprimary advertisements arrive and the flexible reporter is second. Continue to allow the single-advertisement reports, whose exclusion lists start with the primary. In all other respects retain the existing eligibility, gated row, vote and recovery rules. The motivation is that a row binds the sender to a particular roster. Waiting for another proposal can yield a positive vote that counts in many rosters. The receiving code must still validate the vote or row with all ordinary checks.

The direct continuation in the model records the positive choice and its send time even when the sender can send a row earlier. An independent replay of the local choices in all 1,282 initial schedules agreed with both fields. In the nominal openings the narrower rule skipped 80 reports, of which 34 came from participant 1, 19 from 4 and 27 from 5. Each then issued a primary vote at its third handler. Fewer than five valid advertisements were available before that point, so the gated row did not activate. No honest, crash or split timing changed.

| Change from the corresponding control | Extra packing weighted mean change, ns | Plain weighted mean change, ns |
|---|---:|---:|
| Restrict to the last two participants | +723.3 | +490.0 |
| Keep the backup singleton in that restriction | +314.8 | +109.4 |
| Skip early two-advertisement rows at the backup | −44.1 | −43.4 |
| Wait when the flexible reporter is second, except at 5 | −83.7 | −72.5 |
| Wait when the flexible reporter is second | −93.8 | −79.7 |
| Reversible positive-vote compression alone | −19.5 | −20.6 |
| Both the waiting rule and compression | −112.2 | −100.2 |

Each column uses 3,200 paired synthetic suites of 84 executions and seed 80034127. The combined change won 694 and lost 87 of the Extra packing pairs. It won 755 and lost 60 of the Plain pairs. The largest regressions were 3,360 and 4,320 ns, respectively. The compression swaps a 65-byte positive vote with a 64-byte frame starting at 125, 127 through 231, or 247 through 252. Its inverse restores either shape, including any shorter single-value row that now carries an extra tag. The timing estimate assumes the modeled fast paths, with no such single-value row. The model approximates compressed byte lengths, aggregation and service tie order and does not simulate arbitrary adversarial schedules or recovery.

Under the same ordinary sharing clocks, all 164,096 tests combining the opening schedules with independent ±749 ns sender offsets preserved the expected initial choices. At ±751 ns, 6,496 tests had at least one mismatch. For example, with the last sender late and the other six early, participant 1 can see participant 2 at 237.389 µs, participant 6 at 248.269 µs, and the primary at 259.149 µs. Its existing one-advertisement backup rule acts before it sees the primary. This is a scheduling limitation. The corner checks do not prove a timing interval or any consensus property.

[What limits the timing margin?](clock-cycle.md) · [Compare more waiting rules](leads.md) · [Earlier measurements](wire-experiments.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
