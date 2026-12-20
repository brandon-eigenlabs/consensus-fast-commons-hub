# Did the byte or the wait make the difference?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The [local queue exercise](crossover.md#overtake) shows that a change in a single callback can move the last completion by much less. Here we separate shortening a frame from spacing an upload. [Change the wait](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/030/#crossover) or [download the source and logs](crossover.json).

<a name="paired"></a>
## Keep the workload fixed

The control `29a` has the [checked index and wider hint schedule](when-needed.md#pairs), the [two possible rosters](hidden.md#maps) and existing short codes for unmarked whole references at 2, 4 and 5. The new code also shortens a whole reference at 3. The spacing test applies at 3 and 4 when [their own state](crossover.md#membership) permits it.

For each of 2,400 paired suites, evaluate all policies on all 21 designated pairs and all four behaviors. Take the maximum in each behavior, weight the honest maximum twice and the other three once, and divide by five. The table shows the change from the control in nanoseconds. Negative means faster. The margins are 1.96 paired standard errors.

| Change | Mean change | Wins | Ties | Losses | Largest loss |
| --- | ---: | ---: | ---: | ---: | ---: |
| Compress | +9.88 ± 10.56 | 145 | 2,224 | 31 | 3,872 |
| Space | −29.48 ± 12.94 | 57 | 2,297 | 46 | 1,100 |
| Both | −34.90 ± 12.93 | 188 | 2,168 | 44 | 1,100 |

Compression alone won more often than it lost. A few large losses outweighed many small gains in the point estimate. The interval also includes improvements. The combined point estimate differs from the sum of the separate effects by **−15.30 ns**. That arithmetic describes this sample. Estimating uncertainty for the interaction requires paired differences within each suite.

The crash maximum stayed fixed despite 379 individual crash executions improving. Of the individual withholding executions, 1,009 improved and 315 slowed. The mean change in the withholding maximum was −174.51 ns. Neither the split nor the honest behavior contributed to the observed score change. This comparison uses a synthetic queue model. The [production record](submissions.md#s-1f095b44) covers a complete entry that also changes the protocol.

<a name="screen"></a>
## Which ideas survived the earlier screen?

The note for [188b4c04](submissions.md#s-188b4c04) suggested both wire changes and trying the sender’s roster first. [The source count](opcode-counts.md) clarifies how much headroom was left. An older [backup and restoration note](submissions.md#s-cec3ed03) overlaps some of these suggestions.

- In a separate 1,300-suite wire study, moving back to the narrower 237-code range cost 0.07 ± 0.14 ns. Removing the exchange for high unmarked values cost 1.83 ± 0.57 ns. Removing the exchange for partial references cost 4.84 ± 1.04 ns.
- In a 9,000-suite test confined to crash and withhold, changing the priority of some rosters changed which groups participants acknowledged. All acknowledgment lengths and completion times tied.
- In the opening comparison, the 5,500 ns delay is bounded by local evidence. Delaying all short unmarked votes at 3 and 4 cost 275.58 ± 14.66 ns in that screen. Keeping the vote for 1 as the only prerequisite still cost 133.85 ± 12.97 ns. A separate 6,000 ns trial with the narrower conditions saved 40.11 ± 7.18 ns from its own control.

The two-behavior screens assume zero change for the other behaviors. Their uncertainty estimates have the same definition as above. The samples differ, so the two-queue example and these means do not identify a globally optimal delay. Another sample could change the ranking. The model approximates framing and ties, follows a limited fast path and omits arbitrary malicious behavior and general recovery.

<a name="repeat"></a>
## Repeat the two checks

Save [crossover.json](crossover.json) in a fresh directory. Extract the files with Python 3.10 or newer. This checks every embedded digest.

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib,json
a=Path('trace')
a.mkdir()
for name,v in json.loads(Path('crossover.json').read_bytes())['sources'].items():
    assert Path(name).name==name and name not in ('.','..','')
    data=v['text'].encode()
    assert hashlib.sha256(data).hexdigest()==v['sha256']
    with (a/name).open('xb') as f:
        f.write(data)
PY
```

The [local check](crossover.md#repeat) recomputes the two queues and the order counts in Python. For the larger comparison, review the scripts and C++17 sources. The commands below use a compiler named `c++`.

```sh
(cd trace && sh repeat.sh quick && cat allfour.replayed)
(cd trace && sh repeat.sh)
```

The shorter command checks the opening tables and the four-behavior summary with seed 11794702. The full run also checks the earlier screens, the two queue paths and the local state audit. See `paths.log` for examples 49 and 53 and `allfour.log` for the paired results. The reference runs used Apple clang and libc++ on arm64. Other implementations can shuffle the same seed differently. The logs `e1.log` and `y1.log` have additional public diagnostics whose rank inputs are outside this bundle. The synthetic comparison explicitly omits those lines.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
