# What does a deferred vote cost?

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Home](README.md) · [Symbol](submissions.md#s-505094bd) · [Stagger](submissions.md#s-b5dd9db7) · [Measurements](COMMONS.md#file-symbol.json) · [Shared rows](strict.md)

One public run got **25,040 ns faster**. The public score improved by **64 ns**. The same submission lost in production by **1,136 ns**. Those numbers answer different questions.

## A claim that two receivers hear differently

Participant 1 has already voted for the value it received from the primary, 0. The primary sees a short message from 1 saying that the vote matches its advertisement. An honest primary knows what it advertised. Can another participant resolve the same message using its local copy?

Suppose faulty 0 advertised *y* to 1 and *x* to everyone else. An honest 1 can send the symbol in good faith while holding *y*. The symbol can shorten the critical path at 0, but another receiver still needs a rule for handling this disagreement.

In Symbol, a follower using the shortcut needs to validate *x* locally. It needs 0’s advertisement and vote for *x*, the symbol from 1, and marked votes for *x* from **all five** remaining followers. A mark means that the voter saw the primary advertise that value. The explicit vote still has to resolve. A receiver cannot infer its value from an isolated mark. The ordinary value from 1 follows later.

### Three different observations

An honest 1 who disagrees with this shortcut knows a different value. For the proof, that disagreement implies that 0 is faulty. Only one of 2 through 6 can also be faulty. At least four honestly marked *x*. Consider a recovery test for *y* at 1.

| What has arrived from a follower? | Evidence compatible with *y* under this test? | Reason |
|---|---|---|
| A frozen unmarked report | Yes | Its sender has stated that it did not mark an original positive for the primary. |
| An endorsement of *y* | Yes | A sender committed to this classification cannot have marked *x* as well if honest. |
| An endorsement of *x* | No | The values differ. |
| Nothing | No | The sender may already have endorsed *x* elsewhere. |

Two compatible reports from 2 through 6 would require two more faults. With one faulty peer reporting *y* and one delayed honest peer, counting silence would get to two. This refutes the simplified counting rule. It does not establish reachability of two different final decisions.

When the group is closed, the symbolic voter still needs a way forward. Four actual reports with no triple of endorsements rule out this particular dissent case. Otherwise three endorsements for the same value can supply a correction. With the primary and 1 excluded, a triple contains at least one honest reporter. See the [recovery question](leads.md#neutral-versus-absent) and the [distinction between a vote and an acknowledgment](leads.md#switch-ack-binding).

## Why 25,040 becomes 64

The score uses the **maximum** of the 21 pair latencies for each behavior. Compare just the two largest withholding times under Stagger.

| Designated pair | Stagger, ns | Symbol, ns | Change, ns |
|---|---:|---:|---:|
| 1, 2 | 151,694,400 | 151,669,360 | −25,040 |
| 0, 1 | 151,694,080 | 151,694,080 | 0 |

The unchanged pair takes over the maximum. The saving at that maximum is 320 ns. Withholding has weight one fifth. The other three maxima are unchanged. Five crash cases became slower, one by 14,400 ns, without changing the worst crash case. All 168 public executions passed compliance, agreement and external validity.

| Comparison | Stagger | Symbol | Symbol minus Stagger |
|---|---:|---:|---:|
| Public simulator, ns | 121,615,568 | 121,615,504 | −64 |
| Production listing, ns | 121,621,280 | 121,622,416 | +1,136 |

The [two-domain design](submissions.md#s-e585fa7a) shows the same sensitivity in a different setting. Moving a compact report to a second sender can help one pair yet leave another responsible for the score. The author reports the same public score for that version and its immediate predecessor.

## Separate the smaller packet from the waiting policy

In a timing model we changed the early message and the pauses after certain competing advertisements, first separately and then together. Each comparison used the same 12,480 generated suites against Stagger. The table gives mean changes to maxima in nanoseconds. Each suite has its own worst pair in each behavior.

| Change | Honest | Crash | Withholding | Split | Weighted |
|---|---:|---:|---:|---:|---:|
| Symbol only | −1,201.5 | +3.7 | +222.2 | −2,487.0 | −932.8 |
| Pauses only | 0 | 0 | −1,152.3 | 0 | −230.5 |
| Both | −1,201.5 | +3.7 | −931.4 | −2,487.0 | −1,163.5 |

The combination was faster in 6,152 suites, slower in 2,474 and unchanged in 3,854. The approximate 95% sampling half-width computed as 1.96 times the standard error is 43.8 ns for the weighted change. That precision concerns the mean of this timing model. The model approximates queues, decoding and early decisions. It omits general recovery and the interval cannot predict the winner of a single run.

## Recompute the comparisons

[Download symbol.json](COMMONS.md#file-symbol.json). The first section contains public times for each pair. The three histograms in the second section give the weighted score differences and their multiplicities. They permit independent checks of the summary statistics without running a simulator. The production values are the scores in the dated [competition index](index.md).

```python
import json, math
from pathlib import Path

data = json.loads(Path("symbol.json").read_text())
for key in data["production"]:
    runs = [r for r in data["public"] if r["submission"] == key]
    worst = {}
    for name in ("honest-behaving", "crash", "withhold", "split-brain"):
        rows = [r for r in runs if r["behavior"] == name]
        assert len(rows) == len({tuple(r["pair"]) for r in rows}) == 21
        worst[name] = max(r["latency"] for r in rows)
    print(key, (sum(worst.values()) + worst["honest-behaving"] + 4) // 5)

hist = data["paired"]["together"]["histogram"]
n = sum(count for _, count in hist)
mean = sum(d * count for d, count in hist) / n
var = sum((d - mean)**2 * count for d, count in hist) / (n - 1)
print(n, round(mean, 1), round(1.96 * math.sqrt(var / n), 1))
```

**Read next** · [Change a report without changing the group](report-timing.md) · [When two groups share the same report](strict.md) · [Why a missing response can matter](six-response.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
