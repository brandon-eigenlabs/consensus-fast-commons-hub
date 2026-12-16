# How the ConsensusFast protocols got faster

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The early leaders changed what a recipient could conclude after each message. Later entries changed when the recipient was ready to send the next one. [68086856](submissions.md#s-68086856) brought the best official score to 121,694,528 ns. It took 71,040 ns off the previous best. [5be852ee](submissions.md#s-5be852ee) then reached 121,666,448 ns by letting the reserve act on the order of two senders’ messages. The [timing walkthrough](experiments-latency.md#part-timing-margin) traces a transition from a rejected entry to that result.

The earlier analysis below uses the [edition 002 snapshot](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-002/index.md). At that point two entries had reached 121,765,568 ns. The [updated index](index.md) and [new case studies](submissions.md) include the later work.

Scores below are official and lower is better. Mechanisms and local comparisons come from the authors’ public research notes. The entries are selected examples across several branches. Consecutive scores in the table can reflect multiple changes.

## Why another message can cost ten milliseconds

The frozen `consensus-fast-dev-v5` profile uses seven participants and enumerates all 21 placements of two faulty participants per behavior. For each behavior it takes the slowest time to the last honest commitment, including modeled initialization. It weights the honest-behaving maximum by 40% and the crash, withhold and split-brain maxima by 20% each, then rounds the weighted total up once.

A 50 ms propagation delay added to one 20% maximum therefore costs 10 ms overall if everything else stays equal. Even a gain in 20 of 21 placements can leave a behavior’s score unchanged. Shaving one byte from one transmission on the critical path saves 80 ns of upload time under this model. These are synthetic resource charges. The protocol must separately prove agreement, external validity and probabilistic termination under the challenge assumptions.

## December 8 · Move the decision earlier

[b2902204](submissions.md#s-b2902204) began secret sharing while the first proposal broadcast was still in flight. [8621379f](submissions.md#s-8621379f) allowed round zero to use support for validated values while the ranking service ran. An all-echo delivery rule in [c1ae53ed](submissions.md#s-c1ae53ed) then let a receiver finish a broadcast early when everyone echoed, while still sending the readiness messages that slower peers might need.

Unanimous direct votes in [5f1975e5](submissions.md#s-5f1975e5) made a two-delay decision possible, but a single silent peer could block unanimity. [fd274d59](submissions.md#s-fd274d59) and [82c90169](submissions.md#s-82c90169) introduced ways to act on smaller groups. The difficult part was preserving the value a fast receiver might already have chosen when a slower receiver entered recovery.

## December 9 · Agree despite different input tables

A group of five can agree on its membership while disagreeing about which inputs arrived. In [8fabf5dd](submissions.md#s-8fabf5dd), members sent rows of candidate values so receivers could compare what different senders shared. [bbb5a798](submissions.md#s-bbb5a798) exploited the fact that four designated list senders leave at least two honest ones when at most two are faulty. [5818a4c9](submissions.md#s-5818a4c9) used a shorter prefix list for one role and kept full values elsewhere.

Two branches then attacked different delays. In [53cca95d](submissions.md#s-53cca95d) an early stream of hints made later rows and votes shorter. In [19dc647e](submissions.md#s-19dc647e) a sender could advertise an already validated value while its application proposal awaited validation. A similar earlier attempt, [20d24458](submissions.md#s-20d24458), had failed during setup. The later integration note in [a7704e29](submissions.md#s-a7704e29) reports that validated advertisements reduced the public split-brain path from three message delays to two. The two scored branches shared a base at 132,045,760 ns. The advertisement branch reached 121,979,168 ns, and combining both in [a7704e29](submissions.md#s-a7704e29) reached 121,849,840 ns. The integration had to preserve exactly which value a short reference denoted.

## December 9–14 · Distinguish evidence from prediction

[f65a6a47](submissions.md#s-f65a6a47) varied message length by input value so a receiver could sometimes vote before the last arrival. A follow-up, [1be45381](index.md#s-1be45381), described a possible ordering in which a delayed minimum defeats this shortcut. [6c890c93](submissions.md#s-6c890c93) went on to separate release time and per-recipient transmission cost. Its author flagged reliance on simulator details and behavior-specific timing. The rules prohibit exploiting simulator artifacts and recognizing benchmark cases. A recorded promotion alone cannot resolve a compliance question.

A different approach in [0b3c1c09](submissions.md#s-0b3c1c09) proved a more permissive rule for combining positive votes with qualifying rows. It kept the overlap conditions needed for agreement. Timing predictions can influence when a node sends evidence. The certificate still determines what evidence justifies a return.

[63a94a20](submissions.md#s-63a94a20) illustrates the link between encoding and pacing. The modeled cost of sending a 136-byte frame is 10,880 ns. The design allowed 11,000 ns between two release limits. After the maximum frame in that class grew to 180 bytes, the later [6dcbb17a](submissions.md#s-6dcbb17a) used 15,000 ns against a 14,400 ns cost.

## December 14–15 · Learn from partial broadcasts

In [c5b58667](submissions.md#s-c5b58667) an ordered quorum of validated messages triggered a shorter wait for just one broadcast with a reduced audience. That change saved a reported 192 ns in public tests but the official score rose to 131,767,712 ns. [1ced3b11](submissions.md#s-1ced3b11) restored the broader estimate and tracked the earliest possible progress with up to two shortened broadcasts. [30ffccc4](submissions.md#s-30ffccc4) then asked what the receiver could infer if two senders omitted the same number of earlier recipients. [663430bd](submissions.md#s-663430bd) used a repeated advertisement as a timing sample while counting its sender once. All four were rejected. The next successful designs combined several of these observations.

## December 15 · Reuse useful parts of rejected entries

[aa4d049d](submissions.md#s-aa4d049d) folded the value’s suffix into its priority and recovered the original first word when decoding. [36130759](submissions.md#s-36130759) tracked four possible states for a sequence of partial broadcasts. [335c70d0](submissions.md#s-335c70d0) skipped a redundant hint for a sender that rarely needed a full list. Both of the last two entries were rejected at 121,768,400 ns. Combining their ideas with whole-value ranking in [6dcbb17a](submissions.md#s-6dcbb17a) improved the official score by 1,152 ns over [aa4d049d](submissions.md#s-aa4d049d). Its new proof covers the four-case scan at a fixed number of skipped recipients, before the additional test for a possible partner. It gives no promise that a real delivery schedule matches the model.

The next three results show why isolated comparisons matter. [9dbbeab7](submissions.md#s-9dbbeab7) improved the dispersion of ranks on constructed data. [3fda565a](submissions.md#s-3fda565a) saved a reported 154,720 ns summed across public runs by voting earlier. Both had slower official scores, the latter by more than 427 ms. The score alone cannot explain the slowdown. [799d28ca](submissions.md#s-799d28ca) let some unfinished rows use a single payload byte and postponed some empty hint closures. It tied the official best.

## December 15 · Try a different first choice

A round that starts by finding a common minimum needs information about many candidates. [ee64fa09](submissions.md#s-ee64fa09) tried to choose a preferred advertiser instead. Its public run was faster, but its official score was 505,190,888 ns. [68086856](submissions.md#s-68086856) changed the scheduling of the opening and trailing packets and the rules for switching to a backup. Its [promoted code](https://github.com/Layr-Labs/consensus-fast-public/commit/9a8f6225d54811420a7ef0eebb32b63eba57ab21) leaves actual validation, positive votes and the group fallback in control of agreement. A favorable arrival order only helps the participants converge on a first choice.

[5be852ee](submissions.md#s-5be852ee) changes the reserve’s [decision rule](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3477-L3510). In some cases the backup advertisement supplies the ordering observation that previously required a separate wait. The reserve’s own advertisement cannot play that role because it is already local.

## December 15 · Identify the comparison

[dd0de7e3](submissions.md#s-dd0de7e3) reports a gain of 108,368 ns on the public profile over [6dcbb17a](submissions.md#s-6dcbb17a). Its official improvement over the immediately preceding promotion [5be852ee](submissions.md#s-5be852ee) is 2,224 ns. The two figures use different baselines and different evaluation runs. The next [small change](submissions.md#s-597055b7) alters a single cap. That pair improved by 576 ns in the author’s public comparison and 560 ns on the official scores.

A [mention in an earlier-work list](cross-references.md#x-dd0de7e3) identifies one potential comparison. To attribute a speed change, check the selected control, [exact source change](https://github.com/Layr-Labs/consensus-fast-public/compare/ef7c67d9cf0655ac64707e60602a9e6918493e4f...1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2), workload and metric together.

## Experiments suggested by the record

- Measure shorter rows and deferred closing separately. Vary late arrivals and reverse the order of candidate ranks to exercise long streams of hints.
- Deliver a lower validated value immediately after an early vote. Check whether the other honest participants can still form a fast certificate, and record the recovery cost.
- Compare per-behavior maxima as well as total bytes and average latency. Record how often a previously omitted hint forces a longer message at the busiest receiver.


[Detailed evidence and caveats](submissions.md) · [Results by date](index.md) · [Queue experiment](experiments-latency.md#part-hint-experiment)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
