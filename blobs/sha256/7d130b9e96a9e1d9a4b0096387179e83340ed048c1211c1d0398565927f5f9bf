# Can one early acknowledgment wait for the evidence?

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Participant 1 sends a symbol saying it voted for the value advertised by primary 0. In [Triangle](submissions.md#s-3cefc635) a follower normally [leaves 0 out of the group](experiments-recovery.md#part-deferred) when it counts the symbol before receiving the value. Suppose we let **one follower count both 0 and the symbol** and acknowledge early. Can the receiver make this safe by checking 1’s explicit vote before returning?

They can hear different things from 1. The following conditional counterexample uses five acknowledgments whose supporting groups may differ. [Try the three executions](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/018/#tentative), then check what must stay the same for the argument to work.

<a name="middle"></a>
## Follow the observer at 6

Write `01234` for the group containing 0 through 4. Choose distinct valid values *x* and *y*, with *y* requiring a long vote at 1. In the middle execution, 0 and 4 are faulty.

1. Deliver 2’s advertisement first at 6. Participant 6 can send the [reusable report](strict.md) labeled `13456`. Its alternate group `01456` also omits 2. Keep 6 from hearing 0 and 4 directly.
2. Deliver 0’s advertisement for *x* to 2 and 3, and for *y* to 1 and 5. Each endorses the value it saw. Participant 4 backs *x* at 2 and *y* at 1.
3. At 2, deliver 1’s symbol before its explicit *y*. The proposed rule lets 2 acknowledge *x* on `01234`. It has four direct votes for *x*, including its own. At 1, four direct votes for *y* plus 6’s report justify an ordinary acknowledgment on `01456`.
4. Let 0 and 4 stop. Take a finite branch of a fair continuation in which 6 returns *v*. The branch may include 1’s explicit *y*, a correction at 2 and a full recovery.

<a name="outside"></a>
## Keep that observation, change the return at 0

In each execution the two fixed faulty participants imitate the middle toward the listed honest participants and supply a different history to 0 and 4.

| Execution | Faults | Honest participants repeating the middle | Five acknowledgments at 0 |
|---|---|---|---|
| X | 1, 5 | 2, 3, 6 | `01245` for *x*, including the early one from 2 |
| Y | 2, 3 | 1, 5, 6 | `01234` for *y*, including the ordinary one from 1 |

In each execution 0 and 4 can commit using direct votes from the five listed senders. Even requiring **1’s explicit matching vote at 0** permits both returns. In X a faulty 1 supplies *x* to 0 while reproducing the symbol and later *y* toward 2. In Y an honest 1 actually voted *y*. Participant 6 needed neither primary opening.

If 6’s observations can be replayed until its return, agreement in X forces *v = x* and agreement in Y forces *v = y*. This requires the [finite replay assumptions](wave-assumptions.md), including a supported fair middle continuation, compatible validations and ideal functionality outcomes, and the ability to delay additional deliveries. Requiring each acknowledgment to name the receiver’s exact group breaks this example. The existing rule excluding 0 already prevents step 3 at 2.

The [checker](COMMONS.md#file-tentative.json) tests the roles, early report labels and direct messages. There are ten all-positive groups containing 0 and 1, each with three possible early voters. The pattern fits 29 of those 30 choices with an early report at the observer. For the last choice, 6 on `01456`, let 2 instead vote for its own *y* before hearing 0. This covers the last placement if the opposing group accepts that unmarked vote. These are evidence checks. They do not establish reachability in Lean.

<a name="one-sided"></a>
## If only the early acknowledgment has to match

The group check in the exercise applies to **every** acknowledgment used for a return. Consider a weaker change. Require identical groups only when the receiver counts an early acknowledgment. Keep the original mixed-group rule for ordinary returns.

It is tempting to make 1 and 3 faulty in X so that all of `01234` can acknowledge *x*. That leaves 5 honest in X. If 5 saw *y* from 0 in the middle execution, it cannot see that advertisement again in X from an honest 0 who sent *x*.

Change one dependency in the middle. Give 1 its own proposal *y*, and let it see *y* first from 0. Keep *y* outside its hint dictionary. In the [packet selection code](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/submission/ConsensusCandidate/Specs/Das.lean#L4803-L4841), the symbol test uses the length of the ordinary value message even if the value equals 1’s proposal. Let 5 receive only 1’s advertisement before its own first hint returns. It can [choose 1 at that checkpoint](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/submission/ConsensusCandidate/Specs/Das.lean#L3706-L3720). Its vote for *y* is unmarked. It never needed 0 or 4.

Now X can preserve the histories of 2, 5 and 6. Faulty 1 and 3 repeat the middle toward them and supply *x* to 0 and 4. The early acknowledgment at 2 and the five counted at 0 can all name `01234`. Y keeps faults 2 and 3. Its ordinary return can still count the acknowledgment from 1 on `01456`. That acknowledgment can use an unmarked positive at 5.

This is a hand check of a second pattern, separate from the 30 placements above. It assumes that the altered early rule allows these positives, that the unmarked vote suffices in Y and that the shared prefixes extend through 6’s return. It leaves open what happens if every return requires identical supporting groups. [Test that stronger rule](leads.md#exact-ack-group).

<a name="timing"></a>
## Why consider the change?

An independent timing experiment keeps the ordinary acknowledgment rule. The control uses the seven-member [Triangle protocol](submissions.md#s-3cefc635). Participant 1 sends a one-byte symbol when 0 leads and its ordinary vote encoding exceeds 19 bytes, then restores the full vote three sends later. “All eligible” also covers short replies when 0 leads. The compact restore uses a hint reference when available. Reserving the empty payload for 1’s symbol moves its ordinary acknowledgment from zero to one byte.

| Empty symbol at 1 | Honest | Crash | Withhold | Split | Weighted change in ns |
|---|---:|---:|---:|---:|---:|
| Long replies only | 0 | 0 | +53.26 | 0 | +10.65 ±1.62 |
| All eligible replies, full restore | −160 | 0 | +2,322.03 | −4.68 | +399.47 ±46.48 |
| All eligible replies, compact restore when possible | −160 | 0 | +2,272.28 | −4.68 | +389.52 ±45.53 |

One byte less on each of the first upload and download saves 160 ns at 0. Under withholding a follower can instead have to wait for a restored value. In the full-restore experiment 1,692 suites improved and 809 slowed down. The losses were larger.

Each change is a paired mean over the same 2,600 synthetic suites, in nanoseconds. Each class contributes its worst of 21 trials, with [weights](model.md) of 2, 1, 1 and 1 divided by 5. Positive numbers cost time. The ± terms are approximate 95% sampling margins for the weighted means. They exclude model error from queueing, compression and callbacks. These simulations omit arbitrary recovery and give no official score.

<a name="reproduce"></a>
## Check the counts and arithmetic

Save [tentative.json](COMMONS.md#file-tentative.json) in a clean directory. Extract and inspect the program with Python 3.9 or later, then run it with assertions enabled.

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib, json
d = json.loads(Path("tentative.json").read_bytes())
source = d["source"].encode()
assert hashlib.sha256(source).hexdigest() == d["sha256"]
Path("check.py").write_bytes(source)
PY
cat check.py
python3 check.py
python3 check.py tentative.json
```

The second run verifies the first run’s role enumeration and recomputes the timing summaries from the recorded histograms and class totals. It does not regenerate traffic.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
