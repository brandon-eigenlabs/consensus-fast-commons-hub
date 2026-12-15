# How much clock error can this opening absorb?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

For the [staggered opening](report-timing.md), the model uses independent shifts of each sender's opening times and a serialized 100 Mbit/s link. Times below are in microseconds, before propagation. Let P be the primary release time, Dⱼ the sharing start at participant j and Fⱼ the earliest permitted advertisement time there. For two batches of 135-byte sharing datagrams, six destinations require 129.6 µs and five require 108 µs. A 136-byte advertisement takes 10.88 µs per copy. A sender may have to wait for the sharing packets to leave before advertising.

For the current ordering, consider the following seven separations. They describe the nominal regime where a full upload at 1 through 4 is limited by sharing traffic, a five-destination upload at 4 is also limited by sharing traffic, and a five-destination upload at 2 or 3 reaches its advertisement floor.

| Separation | Nominal gap, µs | Example of what crosses first |
|---|---:|---|
| D₁ + 129.6 − P | 1.60 | At 2, a full primary and the backup |
| D₂ − D₁ | 1.50 | At 6 with 0 and 3 absent, the two leading backups |
| D₃ − D₂ | 1.50 | At 6 with 0 and 1 absent, the reserve and the next participant |
| D₄ − D₃ | 1.50 | At 5 with 0 and 1 absent, the two candidates following the reserve |
| F₃ − D₄ − 108 | 1.50 | At 1, shortened uploads by 3 and 4 |
| F₂ − F₃ | 1.50 | At 1, shortened uploads by 2 and 3 |
| P − F₂ − 10.88 | 1.62 | At 1, a shortened primary and a shortened reserve |

The last gap includes an extra copy because participant 2 sends to 0 before 1. All seven gaps total 10.72 µs for any clocks in this regime. If one requires every ordering to hold strictly under independent offsets of magnitude ε, each gap must exceed 2ε. Consequently 14ε < 10.72 µs and ε < 765.72 ns. Five of these gaps are quantized to 0.5 µs. For ε ≥ 750 ns, those five alone would require at least 10 µs, leaving 0.72 µs for the other two. The current clock pattern is therefore at the limit of this particular ordering strategy. This does not bound other protocols or imply that every smaller offset is harmless.

Each crossing can be reproduced by making the earlier source late and the later source early. With the current clocks, offsets of 801 ns, 751 ns for each of the next five cases, and 811 ns for the last cause the indicated reversals. In the fifth case, for example, both shorter senders reach everyone except participant 6. Normally 1 sees 4, 3, 0. Shifting 4 later and 3 earlier by 751 ns changes that prefix to 3, 4, 0, so the backup's existing ascending-pair rule acts before seeing the primary.

## A wider-margin alternative

An experimental ordering starts sharing at 97.5, 99.5, 101.5, 101.5, 101.5 and 101.5 µs. The primary releases at 225 µs. The first two advertisement floors are 213.5 and 211.5 µs, and the remaining four use their ordinary 60 µs handling gap. The first two participants after the primary check their initial hint at validation 7 and 8. The backup may select its own proposal when its marker arrives with no remote proposal. The reserve can choose the first available leader at its marker. The ordinary two-advertisement shortcut requires an ascending pair on one side of the receiver with the first alternative among the first two backup roles. A pair that starts at a low-priority number and straddles the receiver is left for the next vote.

The revised scheme aligned at all 164,096 endpoint checks for ±999 ns and in all 24 strict permutations of the last four starts. At ±1,001 ns there were misses. Timing tests still favored the original rule. In 2,200 synthetic paired suites, the revised opening with tuned hints saved 176.8 ns in honest and 120.5 ns in crash behavior but cost 660.0 ns in withholding and 1,165.6 ns in split behavior. Overall it was slower by 270.3 ns, with 632 improvements and 1,227 regressions. The revised schedule, hint budgets and pacing differ together. This comparison does not isolate the cost of increasing the clock margin.

The model exercises ordinary fast-path schedules only. It approximates aggregation, tie resolution and compressed lengths and assumes the nominal validation burst. None of the timing inequalities is a premise of the consensus safety or liveness proofs.

The wider-margin comparison used 2,200 paired suites at generator seed 593519. [More on paired comparisons](concepts.md#paired-comparison) · [Model and costs](model.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
