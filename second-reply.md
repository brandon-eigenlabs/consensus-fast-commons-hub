# When can the second empty reply help?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Change the evidence](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/031/#replay) · [Read the replay argument](replay.md) · [Download the tests and model](replay.json)

In the split case, the primary often gets the second copy of the shortest reply. Another small reply could start its queue sooner. The proposed sender must also name a vote unambiguously and leave enough short codes for other packets.

This study uses synthetic histories for a seven-member asynchronous protocol. Its primary is 0. Sender 1 can answer a leading primary advertisement with a symbol. That symbol says the sender has cast its vote for a primary value different from its own advertisement. As the originator, 0 can resolve a genuine answer from its own unique advertisement. A follower can use a separate shortcut with explicit primary endorsements from every other follower. The sender later restores its actual vote. Here the main model uses a checked short restoration after three callbacks and spaces certain short reserve votes at 3 and 4 by one short upload.

<a name="which"></a>
## Which reply starts the queue?

In split delivery two senders each run two copies. A receiver gets traffic from one copy of each sender. Both copies share the sender's upload link. In every sampled suite above the first cost in the table, participant 0 received the second copy of 1’s answer. The fast symbol existed, but the first copy was already using the link. Every sampled split maximum ended at 0.

| Split maximum, ns | First 1,600 suites | Independent 4,400 suites |
| ---: | ---: | ---: |
| 101,562,960 | 45 | 133 |
| 101,563,120 | 1,508 | 4,128 |
| 101,565,680 | 33 | 102 |
| 101,573,200 | 14 | 36 |
| 101,573,360 | 0 | 1 |

The average weighted excess over 101,562,960 ns was 59.30 ns and 59.86 ns. The common 160 ns increase accounts for about 30 ns of it. A few long first replies account for most of the rest.

**Worked queue calculation.** Each trace holds the synthetic votes fixed and changes which copy reaches 0. The designated pair is 1 and 2. In `first.log` the first group includes 0. The symbol from 1 starts its first upload at 51,301,600 ns. In `second.log` the first group excludes 0. The first received answer is instead an 88-byte reference from 5. In both cases the next five votes arrive soon enough for six consecutive handlers. With 50 ms propagation and 10 μs initialization, the finish is

`51,301,600 + 50,000,000 + 2 × 80 × wireBytes + 6 × 40,000 + 10,000`.

The two wire sizes give 101,562,960 and 101,565,680 ns. The latter includes 2,720 extra ns. The low-level traces subtract the common propagation terms from queue times. The first modeled packet from 0 is a separate vote with no first-response transmission, so the sender summary has unused fields for 0. V7 denotes the symbol.

The [worked example](replay.md#delete) asks what the same evidence would mean if the primary were at fault. A value partition can still admit two rival values in one part. To quantify what a partition might achieve, the next test studies the chance of a unique answer.

<a name="price"></a>
## Coverage and cost

`sets.cpp` samples 85,000 openings and 65,000 more with new randomness. Sender 1 covers 20 of 31 new validations. Assign an additional role by a value residue among d consecutive roles starting at 2. The role's corresponding coverage is 21, 22, 23, 26 or 23. Counting the partial entries at 5 as recoverable candidates gives an optimistic estimate. The table shows the fraction of all draws in each category.

| Additional roles | Both cover x | Unique x after partition | Unique x on fresh draws | Local exact choice, whole entries |
| --- | ---: | ---: | ---: | ---: |
| 2 | 43.90% | 4.26% | 4.33% | 3.25% |
| 2 through 6 | 48.04% | 32.41% | 32.38% | 15.63% |

The senders have not received each other's whole hint stream at the first decision. A receiver-side test therefore needs another way to finish failed checks. `verify.py` checks the counts against a separate calculation. Conditional on both sets containing x, there are four competing shared proposals. For k specified rivals to appear in both sets and share x's residue, the probability is the product of two without-replacement sampling probabilities divided by d to the power k. Inclusion and exclusion over the four rivals gives 4.29% and 32.28% overall in the two cases, under distinct synthetic values and independent residue labels. In the logs, `uniqueFiltered` is the unsafe deletion experiment, `available` checks uniqueness within the selected sender's own bucket, and `picked` selects the smallest entry in that bucket. `fullAvailable` and `pickedFull` restrict selection to whole entries.

A simpler price experiment gives the empty packet to the smallest whole entry assigned to a sender in its own hints. Only a marked vote exactly matching that entry can save a byte. With all five additional roles and no charge to displace old codes, the 4,400 split suites improve by 0.844 ± 0.152 weighted ns, with 116 wins and 4,284 ties. In 1,320 fresh all-behavior suites, charging one-byte replacement tags to the acknowledgments and empty rows costs 203.06 ± 6.84 weighted ns. The main loss comes from the critical first acknowledgment in crash delivery. The free version is an optimistic pricing exercise. Neither experiment establishes a codec or a verified protocol.

The tradeoff also appears in [Two Rosters](submissions.md#s-1f095b44). Sender 1 trades one specific code for another. A new role would need a separate exchange and a proof of what the receiver can recover. See the [earlier code allocation](opcode-counts.md) before assuming there is an unused tag.

<a name="repeat"></a>
## Repeat the record and timing tests

Download [replay.json](replay.json) in a fresh directory. Extract the tests and the report with Python 3.10 or newer. Inspect the files before executing them.

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib,json
d=Path('replay')
d.mkdir()
a=json.loads(Path('replay.json').read_bytes())
for name,v in a['sources'].items():
    assert Path(name).name==name and name not in ('.','..','')
    data=v['text'].encode()
    assert hashlib.sha256(data).hexdigest()==v['sha256']
    with (d/name).open('xb') as f:
        f.write(data)
for name,value in a['facts'].items():
    assert name in ('fixture','report')
    (d/(name+'.json')).write_text(json.dumps(value,sort_keys=True))
PY
```

First, recompute the small example. The final command changes which three senders use symbols and asks for the unfiltered intersection.

```sh
cd replay
python3 -B exercise.py --check
python3 -B exercise.py > rows.json
python3 -B falsify.py
python3 - <<'PY'
import json
from pathlib import Path
read=lambda name:json.loads(Path(name+'.json').read_bytes())
assert read('rows')==read('fixture')
assert read('falsifications')==read('report')
PY
python3 -B exercise.py --symbols 2,4,5 --rule raw --pretty
```

Read `exercise.py` for the assumptions about advertisements and the index of each private distractor. Its unit is a displayed example. In `falsify.py` the counts for two to five symbolic senders collapse variations in what a faulty symbol sender displays. Both enumerate records. Neither simulation proves that an early answer is reachable.

## Limits of the timing comparison

Run `sh run.sh` from the extracted directory with Python 3.10 or newer and a C++17 compiler called `c++`. The script regenerates the opening tables and checks their digests, then compares fresh output to every log. Reference runs used Apple clang and libc++ on arm64 macOS. Another standard library can give different shuffles. The two trace groups are explicit comparison inputs, independent of any secret evaluation data.

Each suite uses 21 designated pairs per simulated behavior. Full runs use twice the honest maximum plus the crash, withhold and split maxima divided by five. Split-only runs charge the split delta divided by five. Negative differences mean faster completion. Intervals use 1.96 paired standard errors. The model uses rank surrogates for distinct random values, approximate compressed sizes, serialized queues and a bounded fast path. It omits full recovery, and cannot establish safety, liveness or an official score.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
