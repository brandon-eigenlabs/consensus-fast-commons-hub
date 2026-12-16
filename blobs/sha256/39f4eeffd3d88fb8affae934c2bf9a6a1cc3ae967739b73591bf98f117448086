# The same average can hide different delays

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Library](README.md) · [The timing calculation](phase.md) · [The paired counts](COMMONS.md#file-schedules.json) · [Public versus production](symbol.md)

Two ways of spacing the first messages differ by **0.06 ns** in the average score of 9,000 paired suites. Look at individual decisions and the choice matters. In the split-brain runs, the first adjustment makes 593 executions slower than the reference. The spaced version makes none slower. In the withholding runs the first adjustment has no regressions and the spaced version has 128.

## What changed?

1. [Stagger](submissions.md#s-b5dd9db7) separates the senders’ early traffic and lets some reports serve several groups.
2. [Symbol](submissions.md#s-505094bd) lets one participant signal support for the primary before sending a value-bearing vote.
3. **Strict** requires the voters for a value to belong to the group being counted. It combines a stricter test for ordinary certificates with a different rule for unmarked votes and [a small set of permitted uses of each report](strict.md). It also changes the order of some outgoing messages. This comparison bundles several changes.
4. **Reference** changes a single local choice at 5. When it has heard from 2 and reaches its first local checkpoint, it can send a report for the group 23456.
5. **First adjustment** and **Spaced** each change the reference launch times. The spaced schedule also makes two ordinary advertisements two bytes longer. [Follow a single checkpoint](phase.md) to see why a larger packet can help.

## Count scores and decisions separately

For a suite, take the maximum time to the last honest decision over 21 designated pairs for each fault behavior. Double the honest-behaving maximum, add the other three, divide by five and round up. Apply this calculation to each design on the same suite. Negative changes favor the first design.

| Comparison | Mean change in ns | Faster | Tied | Slower | Largest loss in ns |
|---|---:|---:|---:|---:|---:|
| Symbol vs Stagger | −1,173.6 | 4,441 | 2,694 | 1,865 | 7,984 |
| Strict vs Symbol | −984.1 | 5,231 | 11 | 3,758 | 8,080 |
| Reference vs Strict | −72.6 | 441 | 8,559 | 0 | 0 |
| First adjustment vs Reference | −258.4 | 793 | 8,207 | 0 | 0 |
| Spaced vs Reference | −258.3 | 793 | 8,205 | 2 | 352 |
| Spaced vs First adjustment | +0.06 | 0 | 8,998 | 2 | 352 |
| Spaced vs Stagger | −2,488.5 | 6,776 | 42 | 2,182 | 7,664 |

When switching from First adjustment to Spaced, **3,797 individual split-brain executions improve** and none slow down. All 9,000 split-brain maxima stay the same. In withholding runs, another 1,000 individual executions improve, 128 slow down, and two maxima increase. A maximum can stay fixed through thousands of improvements to other cases. It takes only one newly slow case to move it.

A choice depends on what must stay stable. First adjustment protects every observed suite score relative to the reference. Spaced keeps a larger margin for [eleven timing comparisons](phase.md), 750 ns against 140 ns under independent shifts. Neither set of observations establishes a bound for the asynchronous protocol.

## Check the arithmetic

The [data](COMMONS.md#file-schedules.json) include the histogram of paired changes for each comparison. Download the file alongside this snippet to recompute each mean, count the regressions and estimate the sampling error with Python 3.

```python
import json
from math import sqrt
from pathlib import Path

study = json.loads(Path("schedules.json").read_text())
n = study["suites"]
for r in study["contrasts"]:
    h = r["weighted_histogram"]
    assert sum(c for x, c in h) == n
    average = sum(x*c for x, c in h) / n
    losses = sum(c for x, c in h if x > 0)
    variance = sum(c*(x - average)**2 for x, c in h) / (n - 1)
    assert round(average, 4) == r["change"]["mean"]
    assert losses == r["slower"]
    print(r["candidate"], r["comparator"], average, losses, 1.96*sqrt(variance/n))
```

The file contains summaries of a local timing model with synthetic validation orders, generator seed 1487391551 and fixed network costs. The model approximates ranks and traffic. The histogram supports an arithmetic check of the comparison. It contains neither protocol traces nor a complete simulator. The error estimate describes variability across modeled pairs. It omits model error and selection effects. Several versions were chosen after exploring related simulations.

The [separate Symbol comparison](symbol.md) used a different sample. Its public, model and official results illustrate why the sign of a measured change can differ from a prediction.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
