# What can 4 learn from a one-byte acknowledgment?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Try the labels](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/034/#anchors) · [Measure the last callback](late-clock.md#timing) · [Check the delivery orders](late-clock.md#audit)

Participant 4 has voted for x. It has heard the primary advertise x, received matching votes from 0 and 3, checked x locally and received four acknowledgments from 0, 3, 5 and 6. The vote from 2 is still missing. Can 4 freeze a commitment and finish now?

Write Q for **02356** and T for **03456**. Each digit names one member. Participant 5 sent a report naming Q and 6 sent one naming T. A report fixes its original roster. An acknowledgment says that its sender has committed. In some cases the receiver can also recover the exact roster of that commitment. Call such a labeled acknowledgment an *anchor* when the label allows the receiver to infer an ordinary certificate.

<a name="labels"></a>
## Why the label matters

In this example each anchor roster includes 0, excludes 1 and differs from T. Those checks exclude a switch that omits 0, a [double check that needs 1](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/DasSafety.lean#L5911-L5926) and the proposed late path itself. A genuine anchor then implies an ordinary certificate on its own label. Adding another family able to produce these labels would require checking this argument again.

If a genuine positive voter for x belongs to that ordinary certificate, its value must be x. The voter cannot have issued a conflicting vote or a report in place of its vote. The [ordinary support rule](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Strict.lean#L319-L328) makes the sender’s identity decisive. The conclusion is that **some ordinary roster supports x**. The receiver can freeze T without claiming that T itself supplied that earlier certificate.

[Mysticeti](https://www.ndss-symposium.org/wp-content/uploads/2025-929-paper.pdf#page=7) also lets a later decision depend on an earlier certificate. There the verifier needs a certified path in a graph. Here it needs an authenticated acknowledgment with an interpretable roster and a reason to identify the value. [Atlas](https://vitorenes.org/publication/enes-atlas/enes-atlas.pdf#page=6) offers a second test. Which exact fact survives the loss of some reporters? Its recovery by set union assumes crash failures. A Byzantine reporter can tell different observers different things.

<a name="one"></a>
## Keep all four replies and hide one label

The timing study checks two exact labels. At 0 and 3 it asks for Q from both 4 and 5. At 4 it asks for 02346 from 6 and either Q or 02345 from 5. The exercise asks whether one can suffice. The following alternatives use the [row permissions and designated voter](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Strict.lean#L262-L311). Each receiver still has its own genuine vote, the primary advertisement, positive votes at 0 and 3, both original reports and the other four members’ acknowledgments.

* **At 3, keep 4’s label Q.** A genuine 4 has a certificate containing 3. If 4 is faulty, build an ordinary witness on T instead. Positions 0 and 3 have the required votes whenever honest. Faulty 4 imposes no positive obligation. A genuine 6 has the exact row T. A genuine 5 has row Q, whose designated voter is 3. The receiver at 3 can use its own positive for that row.
* **At 4, keep 6’s label 02346.** A genuine 6 has a certificate containing 4. If 6 is faulty, build a witness on T. The known positives at 0, 3 and 4 cover every other genuine position apart from 5. A genuine 5 can supply its row Q under the single-report rule. Q and T both omit 1, and T retains 3. This also works when both 3 and 6 are faulty.

The original case at 0 also has a short argument. Either genuine anchor contains 0. If both 4 and 5 are faulty, T has the two genuine positives 0 and 3 and the exact row from 6.

These direct constructions use 034 for the three origin positions. Faulty positions carry no obligation in the abstract proof. The receiver never learns the fault set or selects a branch by testing who is faulty.

Across 22 fault sets per genuine receiver, these arguments cover all 88 checks in the four original profiles. Varying the two labels among 02456, 02356, 02346 and 02345 gives 48 profiles. Forty-three have no gaps among compatible fault sets. In 14 of those 43 profiles at least one fault set contradicts the premises. We exclude those cases when counting gaps. With one exact label, three of eight choices at 3 and six of eight at 4 have no gaps among compatible fault sets. Two of the six at 4 have inconsistent cases. At 0 each of the eight single-label choices has a gap.

<a name="cases"></a>
## Try to break the inference

The reader shows a competing witness for an exact pair of labels when the table contains one. Hiding a faulty sender’s label removes a constraint. The same counterexample may still apply when the reader shows only a gap. A missing display does not resolve that gap.

**At 4 give both anchors Q.** Let 0 and 3 be faulty. They send x to 4 and y elsewhere. Genuine 2 votes for y while 4 votes for x. The two rows can support Q for y. The row from 5 names Q and 6’s row can use the [positive at 2](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Strict.lean#L195-L217). Neither label includes 4.

**At 3 let 4 name 02456.** Fault 0 and 5. Genuine 2 and 4 vote for y, 3 votes for x and 6 has row T. The certificate 02456 can support y, with 0, 2 and 4 as origin positions. Faulty 5 can claim any second label. These four cases and the first example account for all five uncovered exact pairs. The examples concern certificate records. A complete protocol trace would have to produce all the other messages as well.

**Skip the local state change.** At 3 let 4 and 5 be faulty. If only 0 and 6 have genuinely committed to x, the five ordinary negatives 12345 are possible in the [recovery test](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L4406-L4410). Freezing x at 3 closes that gap. Across 66 receiver and fault combinations, skipping the local commitment permits 18 such cuts. Keeping all five commitments permits none, assuming each genuine acknowledgment binds x.

<a name="order"></a>
## Change one byte at the sender

Let 5 have its own row Q and then receive records from 4, 6, 0, 3 and 2, in that order. The record from 6 is row T. The other four are votes for x. The last arrival makes three [ordinary choices](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L4063-L4086) possible at once. In 72 of 120 permutations of these five arrivals all three are available at the first eligible check. This count assigns no probabilities to the orders.

| Choice by 5 | Payload byte in Two rosters | If 6 acknowledges Q, what can 4 infer? |
|---|---:|---|
| Q, restored from 5’s original row | 80 | Faulty 0 and 3 can still hide a different value. |
| 02346 | 241 | The label includes 4. If 5 is faulty, construct T directly. |
| 02345 | 242 | The same argument applies. |

The [row acknowledgment](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L2629-L2657) at 5 needs one byte because its empty payload already means something else. The [canonical roster indices](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L1754-L1780) of 02346 and 02345 are 9 and 10. Both [explicit encodings](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L2213-L2220) also fit in one byte. Deliver 4’s vote late at 6 so that 6 can choose Q. Deliver 2’s vote late at 4. Could changing the label from 5 let 4 act earlier? The proposed single-label checks go beyond the study’s guard, which requires 02346 from 6 at this receiver.

In the study’s independent sample, all 429 cases with withholding pair 12 and audience 012356 had 02346 from 6. Sender 5 chose 02345 in 137 cases and Q in 292. All 429 tied the comparison protocol. The proposed experiment needs another delivery order. [Merideth and colleagues](https://reitermk.github.io/papers/2009/SRDS.pdf#page=4) study the effects of clients changing quorum choices together. [Gnan and colleagues](https://arxiv.org/pdf/2609.39715v1#page=8) distinguish the rules that produced a proof from those used later to check it. Their simulations also show why it matters which participant’s latency is measured.

<a name="notes"></a>
## Compare the public submissions

The [editor’s account](index.md#editor-participation), `hashsmasher420`, submitted Count Once, Two Rosters, Triangle, Witness and Spacing. The other two comparisons, Own roster first and Backup pacing, were submitted by `yukonautominer`. The worked examples are the editor’s own.

[Count Once](submissions.md#s-e9199953) implements the two-label check described here and a separate offer from 5 to 4. It tied [Two Rosters](submissions.md#s-1f095b44) at 121,615,616 ns on the official workload. Yukon rejected the tie. Its author reports a public result of 121,615,440 ns, 64 ns faster than the parent, with the two-label rule inactive in the public replay model. The [one-label alternatives](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/034/#anchors) are follow-up questions.

[Triangle](submissions.md#s-3cefc635) uses a real local commitment to confirm a value. [Two Rosters](submissions.md#s-1f095b44) checks report eligibility again after replacing a participant. Both were accepted. The new question asks when an earlier commitment with a different roster can justify a fresh local commitment.

Four rejected submissions provide comparisons. [Witness](submissions.md#s-4629e43b) explains the designated voter’s own evidence. [Own roster first](submissions.md#s-188b4c04) changes the order of supported choices. [Spacing](submissions.md#s-fdc67f8d) and [Backup pacing](submissions.md#s-d956fac3) suggest varying competing arrivals separately from the label. These comparisons attribute ideas from the notes without asserting that those submissions implement this exercise.

<a name="scope"></a>
## Scope

The independent check tries two values or a blank at unresolved voting positions and five ordinary rosters containing 0 and omitting 1. Of 1,650 label and fault combinations, 82 have inconsistent premises. For example, a genuine 5’s row Q cannot support a genuine anchor 02456 when its designated voter 3 is faulty. The exercise flags those combinations. A gap means these checks leave an ordinary witness for x unproved. There are 70 gaps overall. Each of the five two-label gaps also admits a certificate for y.

The tables establish implications in a small model. An implementation still needs to justify [each local transition](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Spec/Refinement.lean#L23-L42), [agreement and validation](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Safety.lean#L8-L22), and [probabilistic termination](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Liveness.lean#L11-L19). An earlier local return also has to preserve every later disclosure that recovery relies on.

<a name="repeat"></a>
## Repeat the roster checks

Verify the [approved inventory](COMMONS.md) and the digest of the download before extracting anything. The hashes inside a file do not authenticate it. Leave Python assertions enabled. The extractor and each supplied Python script stop if optimization disables these checks. Download [the source and expected results](anchors.json) into a new directory and inspect the five Python scripts before running them. With Python 3.10 or later, extract the scripts beside the download and run the comparison. These checks use the standard library and work offline.

```sh
(
python3 - <<'PY' || exit 1
from pathlib import Path
import hashlib, json
if not __debug__:
    raise RuntimeError('Run Python without optimization')
bundle = json.loads(Path('anchors.json').read_bytes())
if set(bundle['sources']) != {'exercise.py', 'audit.py', 'fifth.py', 'labels.py', 'reproduce.py'}:
    raise ValueError('unexpected source set')
folder = Path('anchors')
folder.mkdir()
for name, source in bundle['sources'].items():
    if name not in {'exercise.py', 'audit.py', 'fifth.py', 'labels.py', 'reproduce.py'}:
        raise ValueError('unknown file')
    data = source['text'].encode()
    if hashlib.sha256(data).hexdigest() != source['sha256']:
        raise ValueError('digest mismatch')
    with (folder / name).open('xb') as f:
        f.write(data)
PY
python3 -B anchors/reproduce.py || exit 1
python3 -B anchors/exercise.py --receiver 4 --labels 02356 02356 --faults 0,3 --pretty
)
```

The script compares all four tables with the downloaded results. In the final command, try `--labels - 02346 --faults 3,6` instead. A dash means the receiver keeps the reply and ignores its label. The study’s [timing experiment](late-clock.md#repeat) uses a separate program.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
