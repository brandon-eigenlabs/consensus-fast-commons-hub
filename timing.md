# Which opening schedule leaves more room for delay?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

In the replay, **sharp** gives a local checkpoint more room to move than **retime**. Change one sender’s advertisement width and sharp misses the model’s time horizon more often. Change one release time and the ranking reverses. A design choice depends on what can drift and which outcome matters.

[Try the timing experiment](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/027/#timing) · [Download the replay](timing.json) · [Read five papers](timing-reading.md)

All three schedules use the same checkpoint rule at participant 4. They differ in the paced release of advertisements, padding and hint coverage. The names 26a, retime and sharp in the program refer to the first version, a revision, and the schedule in Spacing.

<a name="crossing"></a>
## What a checkpoint can change

H marks a local hint checkpoint. Digits name senders of usable advertisements. In one crash opening with 0 and 1 stopped, receiver 4 processes the prefix 2,H. The table shows the local queue times in nanoseconds relative to propagation.

| Schedule | Sender 2 | H | Sender 3 | Gap from H to 3 |
| --- | ---: | ---: | ---: | ---: |
| 26a | 288,400 | 301,600 | 301,840 | 240 |
| retime | 289,400 | 301,600 | 303,240 | 1,640 |
| sharp | 291,300 | 301,600 | 305,780 | 4,180 |

In 26a delay H by 120 ns and advance 3 by 120 ns. The times tie. Opposing shifts of 121 ns reverse their order. A common shift by the same amount preserves the gap. The same opposing-shift calculation for the sharp example reaches a tie at 2,090 ns. This arithmetic holds the rest of the queue fixed.

Across all modeled openings, the nearest sharp checkpoint crossing that changes the number of callbacks or the selected action is only 1,120 ns away. At 4 the prefix 13 becomes 1H3. The vote stays the same and the number of callbacks rises from two to three. The nearest change to the actual vote or roster is 1,900 ns away at participant 6. A crossing distance is the distance to the event boundary. The replay moves the checkpoint just beyond it to test the other side.

In [the replay](timing.json), see `replay.log` lines 69, 76 and 83. The boundary cases are on lines 98–99, 107–108 and 116–117. The experiment in `margins.py` moves one local checkpoint, keeping advertisement times fixed.

<a name="weights"></a>\n## Ranking by the chosen perturbation

[Davis and Burns, §5.2](https://www-users.york.ac.uk/~rd17/papers/Davis-R-RobustPriority.pdf#page=7) give a two-task example in which changing how often interference can arrive changes the best priority order. Here we can ask a narrower question using a fixed finite test set.

For each of 1,282 opening histories, use both signs and change one input. A width step changes one of seven ordinary advertisements by one byte. A pacing step changes one of thirteen release controls by 500 ns. Some controls move an initial release and its floor together. The model counts an opening as changed if some local choice or callback count changes. A miss in these rows means the last modeled decision reaches or exceeds 154 ms. There were no unsupported openings here.

| Perturbation | Trials | Changed, retime | Changed, sharp | Misses, retime | Misses, sharp |
| --- | ---: | ---: | ---: | ---: | ---: |
| Width | 17,948 | 386 | 571 | 104 | 119 |
| Release | 33,332 | 1,032 | 986 | 349 | 330 |

Give width tests a weight p and release tests a weight 1 − p. Within each family weight every trial equally. For horizon misses, the difference in fractions between sharp and retime is

`15p / 17948 − 19(1 − p) / 33332`.

It crosses zero at **p = 133/328**, about 40.55%. Equal weight on all twenty controls gives p = 7/20. Sharp incurs 449 misses and retime 453 across the 51,280 trials. Equal weight on the two families gives p = 1/2. The resulting fractions are about 0.827% for sharp and 0.813% for retime.

For changed openings the same calculation uses 185 and 46 in place of 15 and 19. The crossover is **322/2727**, about 11.81%. Between these two crossovers, sharp has more changed openings and fewer misses. For example, at p = 7/20 the changes increase by 139 while the misses fall by four. This is a way to check a preference under hypothetical weights. The trial counts give no estimate of how frequently real timing errors occur.

See `stress.cpp` lines 43, 59–67 and 82–93 and `replay.log` lines 44–59. Simultaneous changes require a separate experiment.

<a name="together"></a>\n## Keep changes that only help together

In [HULL, §§4.3–4.4](https://www.usenix.org/system/files/conference/nsdi12/nsdi12-final187.pdf#page=7), a change that reduces waiting at a switch can add waiting at the sender. [The DCTCP measurement in Figure 8](https://people.csail.mit.edu/alizadeh/papers/dctcp-sigcomm10.pdf#page=4) also shows how staggered requests can have different effects at different parts of a latency distribution. Those experiments suggest measuring more than one queue and keeping different kinds of completion times separate.

The shuffled 8,000-suite replay tests two changes around 26a. One restores coverage in the last two hint batches at 4. The other changes the release times and advertisement widths. The entries below are mean changes in nanoseconds from the same [Packed](submissions/42bb3623.md) control (ss25d in the code). Negative values indicate shorter times.

| Coverage | Releases and widths | Withholding maximum | Split maximum | Weighted score |
| --- | --- | ---: | ---: | ---: |
| Original | Original | −893.97 | +35.16 | −173.89 |
| Restored | Original | −1,100.86 | +337.02 | −154.90 |
| Original | Adjusted | −893.97 | +35.16 | −173.89 |
| Restored | Adjusted | −1,100.86 | 0.00 | −222.30 |

Restoring coverage alone costs 18.99 ns relative to 26a. Changing the opening alone leaves the displayed means unchanged. Together they save 48.41 ns relative to 26a. The interaction is −67.40 ns, accounted for by the split interaction of −337.02 ns divided by five within rounding. A search that discards every change without an individual gain would miss the combination. Recheck the four cells on fresh workloads before generalizing beyond this sample.

See `pairs.cpp` lines 78–87 and `replay.log` lines 5–13. These means alone do not identify the specific packet that moved first.

<a name="repeat"></a>
## Repeat the experiment

The [source bundle](timing.json) contains the five tables behind the exercise and fourteen text files with digests. To inspect it offline, save the JSON as `timing.json` and run these commands in an empty directory. Use Python 3.10 or later and a C++17 compiler called `c++`. Review the extracted files before running the replay.

```sh
python3 - <<'PY'
from pathlib import Path
import json,hashlib
obj=json.loads(Path("timing.json").read_bytes())
folder=Path("replay")
folder.mkdir()
for name, rec in obj["sources"].items():
    assert name==Path(name).name and name not in ("",".","..")
    data=rec["text"].encode()
    assert hashlib.sha256(data).hexdigest()==rec["sha256"]
    with (folder/name).open("xb") as f:
        f.write(data)
PY
cd replay
cat README.md repeat.sh
```

After review, run `sh repeat.sh >check.log` and compare `diff -u replay.log check.log`. Run `shasum -a 256 -c tables.sha256` or `sha256sum -c tables.sha256` to check the four opening tables. The reference run used Apple clang and libc++ on macOS arm64. Shuffling can differ between standard libraries.

The suite generator considers all 21 potential faulty pairs in each of four behaviors. It weights the honest maximum twice and each other maximum once, then divides by five and rounds up. The 14,000 paired suites consist of 8,000 shuffled orders and two additional sets of 3,000 each with validation of peers biased earlier or later. Sharp removes 720, 294 and 262 split losses respectively relative to retime. Each of those reductions is 120 ns before weighting. The other three maxima agree in all 14,000 comparisons.

The timing perturbations use a separate panel of 1,282 opening histories. One ordinary opening, 21 crash pairs, 630 withholding patterns and 630 split patterns yield 8,932 active participant rows. The replayed vote, group and callback counts match between 26a, retime and sharp on this panel before perturbation. The model uses approximate header sizes, omits general recovery and can deliberately step outside the competition’s timing assumptions. It neither proves progress nor predicts which workload a future official evaluation will use.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
