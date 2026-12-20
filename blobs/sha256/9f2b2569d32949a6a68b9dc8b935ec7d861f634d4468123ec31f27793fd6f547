# Can a useful reference miss the decision?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Choose a position and a deadline](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/029/#deadline) · [Inspect the receiver rule](deadline.md#lean) · [Download both experiments](deadline.json)

There are two chances to save time. Sender 1 can [name its vote](deadline.md#check) with a checked index on the first follow-up. Sender 6 can [send the two missing entries](deadline.md#gaps) before voting. The first change tests a decoder. The second tests a schedule.

<a name="pairs"></a>
## Literal or indexed follow-up?

The [earlier comparison](after-symbol.md#decision) used a short follow-up when a reference was available. Here the initial symbol, the rule with a second roster and the pair test stay fixed. The control `28i` forces a full value on the follow-up. The variant `28j` can use a checked reference. The suffix `6` indicates the wider plan at sender 6.

Each suite reuses the same synthetic workload in every variant. Take the maximum over 21 designated pairs in each behavior. Give the honest maximum weight two and each other maximum weight one, then divide by five. Differences are treatment minus control in ns. The intervals use 1.96 times the paired standard error.

| Change | 9,000 suites | 4,000 fresh suites |
| --- | ---: | ---: |
| Checked restoration versus literal | −29.09 ± 4.13 | −30.24 ± 6.26 |
| Fill sender 6's gaps after the restoration change | −5.97 ± 1.89 | −7.20 ± 3.05 |
| Both changes versus literal | −35.06 ± 4.54 | −37.44 ± 6.93 |

The combined policy won 341 of the first 9,000 suites and 163 of the next 4,000. The remaining suites tied. The checked follow-up helped in withholding executions. Most of the gain from sender 6’s extra entries came from the split behavior. The [promoted entry](submissions.md#s-1f095b44) also changes the spacing and framing of some other replies.

<a name="fixed"></a>
## Same final coverage, different first use

A later experiment uses a different control. It already includes those changes to spacing and framing. Compare the last two schedules in [the table](deadline.md#gaps). Do we gain anything by deferring position 9 until the last batch?

| Behavior | Executions with a changed hint width | Participants whose acknowledgment time changed | Change in total bytes |
| --- | ---: | ---: | ---: |
| Honest | 4,422 | 0 | −36 |
| Crash | 3,145 | 0 | +282 |
| Withhold | 4,341 | 0 | +274 |
| Split | 4,335 | 1,101 | −176 |

For each behavior the comparison has 3,250 suites of 21 executions. The first column counts an execution once if either later hint width at 6 changes. The second counts participant times and can count several changes per execution. The byte column sums the model’s transmitted bytes across those executions. Moving 9 added 344 bytes overall. In the measured runs, the vote width at 6 and all acknowledgment charges stayed fixed. Every one of the 273,000 completion times tied.

This is a measured limit on the proposed scheduling change. It gives no bound on other schedules. The queue model uses distinct ranks, approximates wire lengths and processing order, and covers a limited early path. Neither comparison executes the complete Lean protocol or models general recovery. The official score comes from Yukon.

<a name="repeat"></a>
## Repeat the paired tests

In a fresh directory save [deadline.json](deadline.json). This Python 3.10+ extractor verifies the embedded file hashes before writing into two new directories. The second comparison has its own versions of several headers.

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib,json
a=Path('first')
b=Path('second')
a.mkdir()
b.mkdir()
for k,v in json.loads(Path('deadline.json').read_bytes())['sources'].items():
    assert Path(k).name==k and k not in ('.','..','')
    data=v['text'].encode()
    assert hashlib.sha256(data).hexdigest()==v['sha256']
    dirs=(a,b) if k in ('opening.py','paced.py','sharp.in') else (b,) if k.startswith('late-') else (a,)
    name=k.removeprefix('late-')
    assert Path(name).name==name and name not in ('.','..','')
    for d in dirs:
        with (d/name).open('xb') as f:
            f.write(data)
PY
```

Review the scripts and C++17 sources. The first replay reconstructs 1,282 opening histories with 8,932 participant records. The second derives local actions and checks the changed widths and times against the supplied table. Each uses `c++` and the standard library. The reference build uses Apple clang and libc++ on arm64. Different shuffle implementations may produce a different sample.

```sh
(cd first && sh repeat.sh > replay.log && diff -u compare.log replay.log)
(cd first && shasum -a 256 -c tables.sha256)
(cd second && sh repeat.sh && cat replay.log)
```

On systems with GNU coreutils, `sha256sum -c tables.sha256` performs the same table check. The two seeds for the first replay are 136085029 and 1984205. The separate schedule comparison uses 8014596.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
