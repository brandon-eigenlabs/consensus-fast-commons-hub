# How the frontier moved

A saving can come from avoiding a full message delay, from transmitting fewer bytes or from changing which packet is waiting when a receiver finishes handling its last event. Those mechanisms leave different evidence. The [detailed history](../history.md) follows the first two days. Below are three questions to ask of later improvements.

## Can a receiver finish one wave earlier?

[Overlapping early work](../submissions/b2902204.md) reduced time spent waiting for a proposal before beginning another operation. [Unanimous positive votes](../submissions/5f1975e5.md) made it possible to recognize a decision without waiting for the full recovery procedure. If one voter says nothing, unanimity is unavailable. [A mixed certificate](../submissions/0b3c1c09.md) tests whether reports and positive votes jointly support one result. Its proof has to exclude a different result using every other allowed type of certificate.

## Can the sender say less?

One proposed value may already be known to several receivers. [The hint comparison](../paired.md) measures the cost of sending evidence in advance and then sending a short choice. [Four prefixes in three carriers](../submissions/6e19a967.md) illustrate the distinction between recovering bytes and validating the value. In the [dictionary exercise](../binding.md), try fixing the evidence and increasing the number of possible choices. Count how many different final messages are needed.

## Can the same report help two groups?

[Calm](../submissions/28602efb.md) and [Multi](../submissions/66b5ac53.md) progressively changed the timing and reuse of group reports. Multi improved on Calm by 26,304 ns on the production profile. [Stagger](../submissions/b5dd9db7.md) changed which roles could use the shortest report and when they did so. It gained another 64 ns in production. Its public improvement against the same parent was 7,824 ns. [A comparison of four implementations](../experiments-recovery.md#part-report-timing) shows three regressions among the 84 public executions even though the aggregate improved.

| Selected accepted entry | Production ns | What to inspect |
| --- | ---: | --- |
| [b2902204](../submissions/b2902204.md) | 806,342,732 | Parallel work before a vote |
| [0ae156c1](../submissions/0ae156c1.md) | 121,824,976 | Progress by the end of the second day |
| [597055b7](../submissions/597055b7.md) | 121,663,664 | The cost of advertising another candidate |
| [28602efb](../submissions/28602efb.md) | 121,647,648 | When a receiver can act |
| [66b5ac53](../submissions/66b5ac53.md) | 121,621,344 | Alternative interpretations of one report |
| [b5dd9db7](../submissions/b5dd9db7.md) | 121,621,280 | The last message on the critical path |
| [3cefc635](../submissions/3cefc635.md) | 121,618,432 | Membership and evidence of origin |

This milestone table is selective. The [lineage export](../data/submissions.json) separates recorded dependency declarations from editorial comparisons. A pending declaration leaves the credit judgment open. [The complete index](../index.md) retains ties and nonqualifying measurements so that their hypotheses can be tested again.

[Two domains](../submissions/e585fa7a.md) assign one reporter to groups that include 6 and another to groups that exclude it. Try changing **two** permissions at once in the [row exercise](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/014/#rows). [Symbol](../submissions/505094bd.md) delays the value instead. A single withholding case became 25,040 ns faster while a different pair took over the maximum. [Recompute the 64 ns change](../experiments-recovery.md#part-symbol) and compare the production result.

[Skipping one reply](../early.md) could save an entire handler. A pledge that replaces it can also constrain which values survive recovery. [Compare the two costs](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/015/#early), then [check why saving time on thousands of individual executions may leave a maximum unchanged](../experiments-scoring.md#part-schedules).

A [two-receiver exercise](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/016/#refusals) revisits [four votes and a report](../submissions/45176d76.md) and [mixed rosters](../submissions/0b3c1c09.md). An honest receiver can be sure it will never see five votes for x while another can still collect five. The [four evidence checks](../experiments-recovery.md#part-witnesses) identify exactly which senders can cause the views to diverge.

[Change the primary’s place in a group](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/017/#deferred). [Strict](../submissions/36d15460.md) can use a vote whose value arrives later. The [two-observer check](../experiments-recovery.md#part-deferred) shows why the receiver needs both an omission and an advertisement check. Compare two changes to the time at which [a backup vote](../experiments-recovery.md#part-deferred--pacing) is sent.

[Triangle](../submissions/3cefc635.md) can put a report from 1 in three different groups. The receiver checks separately whether it also has evidence that 1 supplied the value. Triangle improved the production result by 2,848 ns over Stagger while adding 1,216 ns to the public result. [Follow the observer at 6](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/018/#tentative) to see why a second receiver’s check of a vote might arrive too late. [Compare the three timing experiments](../tentative.md#timing) that motivated the question.

[Library](../README.md) · [Contract and thresholds](00-contract-and-thresholds.md) · [Provenance and caveats](../COMMONS.md)

## Which positive do two groups need?

[Triangle](../submissions/3cefc635.md) uses a report in three groups. The [Johnson graph](../papers.md#johnson-cliques) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/johnson-cliques.md) limits the ways to extend this same family. [Try giving a second participant a choice of groups](../guard.md#priority). The [explicit vote example](../guard.md#vote) uses the same two reports in both groups, with different consequences for which values can be established.

## What can a voter check for itself?

The same report from 5 and the same five votes can lead 3 and 6 to [different conclusions about one group](../voter.md#example). See [why a competing group has to include 3](../voter.md#ordinary). Use [Velisarios](../papers.md#velisarios) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/velisarios.md) to ask where the vote originated and [Bythos](../papers.md#bythos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bythos.md) to track which messages had already arrived. Then try a second local voter in [two competing groups](../voter.md#ordered).

[Recompute the paired comparison](../experiments-scoring.md#part-comparison--repeat) of the two approaches. The model produced 72 instances where a saving on withholding still cost time after accounting for the other behaviors.

## Can a peer predict which reply will matter?

[Switch the proposal](../priority.md#try) while keeping the peer’s list unchanged. [Which two histories must be replayable?](../priority.md#premise) With a single eligible leader, the [order comparison](../experiments-latency.md#part-predict--orders) shows how the same success rate for each peer can give a different chance that anyone succeeds at all. The [calculation with seven leaders](../experiments-latency.md#part-clipped) gives an upper estimate under stronger sampling assumptions.

## Which evidence has to survive a return?

A six-vote decision can leave [two conflicting possibilities](../counts.md#threshold) in a later set of five reports. A [direct advertisement](../counts.md#direct) tells the receiver when an additional honest reporter must exist. The [three executions](../two-flights.md#example) ask whether a single receiver can return in two flights while hearing from only four peers. The answer depends on which local observations the other honest parties can repeat. [Compare the guarantees required in earlier work](../recovery-reading.md#delays).

## When can an acknowledgment stand for two observations?

[Three acknowledgers](../three-relays.md#groups) can leave a switched voter free to return before a fourth reply. Their compact messages have to mean the right thing. Try [which witness is honest](../relay-facts.md#three), [take away one reply](../relay-conflict.md#example), or compare [earlier work on messages interpreted in context](../relay-reading.md#readings). A [paired timing experiment](../relay-model.md#results) measures whether the earlier local choice changes the last honest decision.

## What can a pair of matching fragments prove?

Two partial reports can [identify a common vote](../two-symbols.md#example) yet fail to identify an honest source of that value among independent voters. [Change the four labels](../coordinates.md#tables) and count how many still identify one possible vote. [Five comparisons](../fragment-reading.md#checks) give examples of other assumptions that help a receiver, including shared origins and bounds on the number of possible rivals.

## When can a receiver use a short vote?

[Give the receiver an empty vote](../predecessors.md#codes). It may already know which value the sender meant. If the receiver needs a missing hint, [compare waiting with sending the same vote again](../predecessors.md#again). [Five readings on context and decoding](../context-reading.md#context) distinguish delay, stale data and a lost dependency.

## Why can a shorter vote make a receiver wait?

[Follow a single byte through two queues](../tolerance.md#trace). Keep a record of which participant needed which vote. [Change the time allowance](../tolerance.md#count) and see when the preferred encoding changes. [Four worked examples](../queue-reading.md) separate queue order, shared inputs, close finishes and the last required response.

## Which delays matter to a schedule?

[Shift two arrivals](../timing.md#crossing) at participant 4. [Change the weights](../timing.md#weights) on width and release tests, then [look for effects that appear only together](../timing.md#together). [Five readings](../timing-reading.md) connect the experiment to priority assignment, pacing, spare capacity, incast and delayed replication.

## Can two views of a vote support one commitment?

[Choose a different comparison for each rival](../hidden.md#maps). [Remove a premise](../hidden.md#drop) and check the remaining assignments, then [count genuine supporters](../hidden.md#recover) in recovery. A [paired timing comparison](../after-symbol.md#weights) separates a shorter vote from the evidence needed to use it.

## What can a receiver use at the deadline?

[Move a validation deadline](../deadline.md#gaps) and [inspect the promoted decoder](../deadline.md#lean). Compare [a change at 1 with a change at 6](../when-needed.md#pairs) and find which makes a difference to the last receiver.

## When can a shorter frame hold up the receiver?

[Move a reply past an endorsement](../crossover.md#overtake) and [measure the cost at a different receiver](../crossover.md#penalty). [Test shortening and spacing separately](../both-changes.md#paired) before combining them.

## Can the sender of an early answer count against it later?

[Trace a negative reply](../upgrades.md#release) and [deliver the two replies out of order](../upgrades.md#order). Then check [which execution sets the maximum](../restricted-reply.md#timing).
