# When does a faster withholding run still lose?

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The same two protocols changed places between the public run and the leaderboard. [Triangle](submissions.md#s-3cefc635) took 121,616,784 ns with public inputs. [Witness](submissions.md#s-4629e43b) took 121,615,744 ns, a gain of 1,040 ns. With production inputs the two scored 121,618,432 and 121,618,480 ns respectively. Witness passed verification but missed promotion by 48 ns. The direction changed even though the implementation, profile and contract digests matched between environments for each protocol.

The following examples use independent synthetic data. They illustrate how the weighted score can change. They do not explain which cases determined the production scores.

The first of five synthetic batches contains this pair. Both models receive the same synthetic inputs. The change is the Witness maximum minus the Triangle maximum for the same behavior. Lower is better.

| Maximum over 21 assignments, ns | Triangle | Witness | Change |
| --- | ---: | ---: | ---: |
| Honest behavior | 101,563,120 | 101,563,120 | 0 |
| Crash | 151,694,400 | 151,694,640 | +240 |
| Withholding | 151,694,480 | 151,694,080 | −400 |
| Split | 101,563,120 | 101,563,620 | +500 |
| Weighted suite | 121,615,648 | 121,615,716 | **+68** |

The score weights the honest maximum twice and each other maximum once, then divides by five and rounds up. The 400 ns saving in withholding is outweighed by the two regressions taken together. The pair is number 126 counting from zero in the batch initialized with 749532691. It points to rows 108 and 134 in the [data](COMMONS.md#file-comparison.json).

The reverse also occurs. In pair 8 from the same batch a 400 ns increase in withholding came with a 15,120 ns improvement on crash and the other two maxima stayed fixed. The suite got 2,944 ns faster.

<a name="comparison"></a>
## What changed in 12,000 paired suites?

The comparison uses five fresh synthetic batches after the protocol choices had been made. The paired change is computed **after** rounding each of the two scores. Each case row below counts only changes for that behavior. The weighted row counts whole suites.

| Quantity | Faster | Tied | Slower | Mean change, ns | Median change, ns |
| --- | ---: | ---: | ---: | ---: | ---: |
| Honest maximum | 0 | 12,000 | 0 | 0 | 0 |
| Crash maximum | 11,188 | 266 | 546 | −884.37 | −320 |
| Withholding maximum | 8,367 | 1,208 | 2,425 | −6,339.47 | −5,200 |
| Split maximum | 52 | 9,721 | 2,227 | +86.41 | 0 |
| Weighted suite | 9,721 | 302 | 1,977 | −1,427.49 | −1,104 |

A faster withholding case went with a slower overall score 72 times. A slower withholding case went with a faster overall score 443 times. Keep the cases paired when assessing a change. Comparing just two independent tables of case quantiles loses this information.

The score changes ranged from −10,800 to +6,832 ns. Treating draws as independent for an approximate normal interval, 1.96 times the standard error of the paired mean was 30.94 ns. Variation between modeled draws does not measure error in the model or bound the score of a single production evaluation.

<a name="source"></a>
## What the data can support

The timing model uses ordered deliveries at seven participants. It draws proposal ranks, shuffles validated inputs and samples recipient groups of the modeled senders. It charges queued frames, message handling, hints, voting and acknowledgments at the published costs. The comparison changes [which groups can use a report](voter.md), the opening order and several encodings. An improvement in this table cannot be attributed to the voter rule alone.

For each batch I checked pairing of the two simulated assignments and their recipient masks and recomputed the maxima from all 2,016,000 per-case timing records. These are modeled fast-path times. The model omits general recovery. For official results and their qualifications use the [competition ledger](index.md) and [protocol studies](submissions.md).

The [signed comparison dataset](COMMONS.md#file-comparison.json) contains every paired set of maxima in its original draw order. It stores 1,239 distinct rows once each. A pair of zero-based row indices selects the Triangle and Witness maxima in that order. The input generator and individual event traces are outside this dataset. The batch hashes record equality of the assignment and recipient masks in the source comparison. The maxima alone cannot reconstruct those masks or establish that a model implements the protocol.

<a name="repeat"></a>
## Recompute the summary

Save this as `recount.py` next to `comparison.json`. Run `python3 -B recount.py`. Each tuple gives wins, ties, losses, mean, approximate 95% half-width, minimum, median and maximum. The program also checks that every row gets used.


```python
"""Run with the signed comparison.json in this directory. Python 3.10+."""
from pathlib import Path
from statistics import mean, stdev, median
import json

data = json.loads(Path("comparison.json").read_bytes())
assert data["units"] == "ns"
assert data["models"] == ["Triangle", "Witness"]
assert data["columns"] == ["honest-behaving", "crash", "withhold", "split-brain"]
rows = data["rows"]
assert len(set(map(tuple, rows))) == len(rows)
for row in rows:
    assert len(row) == 4 and all(type(n) is int and n > 0 for n in row)


def weighted(r):
    h, c, w, s = r
    return (2*h + c + w + s + 4) // 5


def stats(x):
    wins = sum(z < 0 for z in x)
    losses = sum(z > 0 for z in x)
    half = 1.96 * stdev(x) / len(x)**0.5
    return (wins, x.count(0), losses, round(mean(x), 3), round(half, 3),
            min(x), median(x), max(x))


pool = []
used = set()
assert len({r["seed"] for r in data["experiments"]}) == 5
for experiment in data["experiments"]:
    pairs = experiment["pairs"]
    assert len(pairs) == 2400
    gains = []
    for i, j in pairs:
        assert 0 <= i < len(rows) and 0 <= j < len(rows)
        used.update((i, j))
        a, b = rows[i], rows[j]
        change = weighted(b) - weighted(a)
        pool.append([v-u for u, v in zip(a, b)] + [change])
        gains.append(change)
    print(experiment["seed"], stats(gains))
assert used == set(range(len(rows))) and len(pool) == 12000
for name, col in zip(data["columns"] + ["weighted"], zip(*pool)):
    print(name, stats(list(col)))
print("More expensive despite faster withholding",
      sum(w < 0 and total > 0 for h, c, w, s, total in pool))
print("Cheaper despite slower withholding",
      sum(w > 0 and total < 0 for h, c, w, s, total in pool))
```

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
