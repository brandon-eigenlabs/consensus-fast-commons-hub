# Which vote would you make one byte shorter?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Try the comparison](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/026/#tolerance) · [Read four papers with this trace](queue-reading.md) · [Download inputs and replay code](tolerance.json)

Two encodings carry the same vote. In 8,000 paired trials, shortening the reference at every backup beat shortening it at just three senders **431 times**. Choosing the three senders won **83 times**. Which policy saved more time in total?

The answer depends on the size of the losses. Start with one vote from participant 3. A receiver needs the votes of 2 and 5, and the vote from 3 can take a place ahead of 5. A change of one byte is enough to reorder the queue.

<a name="trace"></a>
## One vote, two orders

The example is trial 6,437, numbered from zero. It comes from an independent queue model of the competition’s seven-participant protocol. Designated participants 3 and 4 withhold their broadcasts from participants 1 and 6. For this history the primary, 0, can use the roster {0,1,2,5,6}. Its last required vote comes from 5.

The model counts 80 ns per byte on each serial link. The senders transmit to 0 first. The following times are sender uplink completions in nanoseconds on the model’s second-hop timeline. For a tie, the queue model orders the smaller sender number first.

| Transmission to 0 | Selective | Uniform |
| --- | ---: | ---: |
| 2, 4 and 5, each 72 bytes | 51,387,360 | 51,387,360 |
| 3, with a two-byte or one-byte vote | 51,387,440 | 51,387,360 |
| Arrival order of the four frames | 2, 4, **5**, 3 | 2, 3, 4, **5** |
| Callback finishing 5’s vote at 0 | 51,513,120 | 51,553,120 |
| Release of 0’s acknowledgment | 101,513,120 | 101,553,120 |

One byte removes an 80 ns gap. It also puts an extra 40,000 ns callback ahead of 5. Nothing about the evidence needed at 0 has changed. If the tie rule put 3 behind 5, this particular reason for preferring a longer frame would disappear.

The next receiver matters too. Participant 1 needs four remote acknowledgments in addition to its own. The order from senders 0,6,2,5 becomes 6,0,2,5. The new first frame from 6 finishes at 101,553,440 on its uplink. Previously 0 finished first at 101,518,800. Their transmissions are 72 and 71 bytes, so the receiver finishes its first callback 34,720 ns later. Each of its three following callbacks still costs 40,000 ns. Its last return sets the withholding maximum in both runs.

| Worst return in the trial, ns | Selective | Uniform |
| --- | ---: | ---: |
| Honest behavior | 101,563,120 | 101,563,120 |
| Crash | 151,694,080 | 151,694,080 |
| Withholding | 151,694,480 | 151,729,200 |
| Split | 101,563,120 | 101,563,120 |
| Weighted score | **121,615,584** | **121,622,528** |

Weight the first row twice and the next three once, then divide by five and round up. Here 34,720 ÷ 5 gives **6,944 ns**. The largest Uniform loss in the sample is 62 times the largest Selective loss. The experiment cannot establish a bound on future losses.

<a name="count"></a>
## Count close finishes

Let an acceptable result finish at most a chosen number of nanoseconds after the better of the two scores on each trial. Count an exact tie once for each policy. With 7,486 ties, both policies often qualify.

| Allowed gap in ns | Selective within gap | Uniform within gap |
| ---: | ---: | ---: |
| 0 | 7,569 | 7,917 |
| 64 | 7,837 | 7,917 |
| 96 | 7,861 | 7,919 |
| 112 | 8,000 | 7,919 |
| 6,944 | 8,000 | 8,000 |

The ordering reverses at 112 ns. At zero tolerance Uniform wins more often. At 112 ns Selective covers every trial while Uniform misses 81. If all delays carry their actual cost, Selective saved 205,328 ns on the 83 trials where it was faster. Uniform saved 33,648 ns on its 431 wins. Dividing the net 171,680 ns by 8,000 gives a **21.46 ns** average advantage for Selective.

The count and the mean answer different questions. A decision maker with a strict time budget would also need the absolute return times. The two policies can tie above the budget.

<a name="methods"></a>
## What changed in the model?

[Relay](submissions.md#s-01d52cd0) is the common starting point. [Packed](submissions.md#s-42bb3623) combines two changes. The [earlier backup encoding](submissions.md#s-cec3ed03) motivated the second. This comparison measures a model of the alternatives, with a fresh sequence of inputs.

- **Close hints** keeps Relay’s encoding. When a proposal awaits validation, send the last hint three validations later than the old second checkpoint and omit a later batch.
- **Pack votes** keeps the original hint schedule. Exchange short backup codes with displaced message forms, restore a symbolic vote with its mark and shorten exact references at 2, 4 and 5.
- **Selective** combines both changes.
- **Uniform** applies the combined policy and also shortens those references at 1, 3 and 6.

A trial contains 84 executions, one for every pair of designated participants in each of four behaviors. At each participant the model mixes six peer proposals with 25 other validation events after the first local proposal. It also varies the ranks and the subsets receiving selective deliveries. It constructs a whole trial before testing any of the five policies. Every policy receives the same trial. A comparison uses the four maxima from that one trial.

| Compared with Relay | Faster | Tied | Slower | Mean change in ns |
| --- | ---: | ---: | ---: | ---: |
| Close hints | 0 | 8,000 | 0 | 0 |
| Pack votes | 2,615 | 5,382 | 3 | −26.29 ± 1.51 |
| Selective | 2,615 | 5,382 | 3 | −26.29 ± 1.51 |
| Uniform | 2,960 | 4,954 | 86 | −4.83 ± 6.84 |

Close hints alone improved 3,605 individual split executions and saved an average of about 1,403 transmitted bytes per split execution. None of those changes lowered the weighted score in this sample. A different execution can still determine the maximum. Selective and Pack votes tied on every score despite transmitting different numbers of packets.

The ± figures are 1.96 times the standard error of the paired mean. For Selective against Uniform that half-width is 6.70 ns. The model approximates rank lengths, schedules and some message sizes. It stops after the fast decisions, and it does not bound the time needed to recover under other inputs or schedules. These results establish neither a production improvement nor protocol correctness. The [score ledger](index.md) keeps official results separate.

<a name="repeat"></a>
## Reproduce the comparison

The [experiment file](tolerance.json) contains seven plain-text source files, a compact histogram and the two logs. It also records byte counts and SHA-256 digests for the generated outputs. Use Python 3.10 or later, a C++20 compiler, a POSIX shell and a new directory containing only `tolerance.json`. The first command extracts source files for inspection. Read the source before running the shell script.

~~~sh
python3 - <<'PY'
from pathlib import Path
import hashlib, json
d = json.loads(Path('tolerance.json').read_bytes())
for p in ['opening.py', 'paired.cpp', 'service.h', 'report.py',
          'profile.py', 'explain.cpp', 'repeat.sh']:
    r = d['sources'][p]
    b = r['text'].encode()
    assert len(b) == r['size'] and hashlib.sha256(b).hexdigest() == r['sha256']
    with open(p, 'xb') as f:
        f.write(b)
PY
~~~

After review, run the replay. The compiler name defaults to `c++`. Set `CXX` to choose another compiler.

~~~sh
sh repeat.sh
python3 - <<'PY'
from pathlib import Path
import hashlib, json
d = json.loads(Path('tolerance.json').read_bytes())
for p in ['events.dat', 'paired.csv', 'report.txt', 'explain.txt', 'profile.json']:
    b = Path(p).read_bytes()
    assert hashlib.sha256(b).hexdigest() == d['products'][p]['sha256'], p
    print(p, len(b))
assert json.loads(Path('profile.json').read_bytes()) == d['profile']
PY
~~~

The seed is 417329087. `opening.py` builds 8,932 participant records over 1,282 opening histories. `paired.cpp` writes 40,000 trial-policy rows. `profile.py` groups their signed differences. In `explain.txt`, look for hop 2 at node 0, then hop 3 at node 1. A frame marked `3v73` is a vote-sized message from 3 carrying 73 charged bytes. The two numbers after the at-sign are the uplink completion and the receiver’s callback completion. The asterisk indicates the callback that allowed the acknowledgment. The trace records the hypothetical remaining queue even after that point. Scores use the protocol model’s stopping rule.

The sampler fixes the shuffle’s integer draws explicitly. The reference build used Apple clang 21 with ordinary floating-point settings. If another implementation yields different bytes, compare the opening table first, then the earliest differing trial and its policy. A file hash verifies a particular output. It cannot establish that a model predicts another system.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
