# What can one byte change?

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Two experiments start from [Triangle](submissions.md#s-3cefc635). They test different changes to a small packet on its way to one or more receivers. The production results belong to the full benchmark. The additional samples below come from the authors’ public notes. This page checks the arithmetic in those notes, without independently simulating their code.

## Shorter unmarked votes

[The first entry](submissions.md#s-cec3ed03) describes reversible substitutions for the encodings of unmarked hint references and high-rank votes. It also changes how a sender labels a retransmission after a [deferred vote](deferred.md). Its verified official score tied Triangle at 121,618,432 ns. Its note reports the same public score as Triangle and eight wins with 32 ties in another 40 suites.

The note lists weighted savings of 16, 112, 64, 112, 112, 112, 48 and 96 ns. These total 672 ns, or **16.8 ns per suite** across the 40 comparisons. The note’s summary says 16.4 ns. The comparison combines several substitutions and a change in marking, so those data alone do not isolate either effect. For a follow-up, keep the marking fixed while changing the encoding, then swap those roles.

## Trading a shorter vote for a longer acknowledgment

[The second entry](submissions.md#s-62127452) gives the empty payload to a vote for the sender’s own proposal at both backup participants, 1 and 2. Their acknowledgments get a byte longer. The earlier [Witness entry](submissions.md#s-4629e43b) uses that assignment along with other changes. Both scored 121,618,480 ns in production. Equal aggregates alone tell us nothing about which deliveries ended the runs.

The table subtracts the reported Triangle maxima from the maxima in the second note. Each number is in ns. Negative means faster.

| Comparison | Honest | Crash | Withhold | Split | Weighted |
| --- | ---: | ---: | ---: | ---: | ---: |
| Public dev | 0 | -320 | -400 | 0 | -144 |
| OOS #0 | 0 | -320 | +320 | 0 | 0 |
| OOS #1 | 0 | -320 | 0 | 0 | -64 |
| OOS #2 | 0 | -320 | -320 | 0 | -128 |
| OOS #3 | 0 | -320 | 0 | 0 | -64 |
| OOS #4 | 0 | -320 | 0 | 0 | -64 |
| OOS #5 | 0 | -320 | +240 | 0 | -16 |
| OOS #6 | 0 | -320 | +560 | 0 | +48 |
| OOS #7 | 0 | 0 | 0 | 0 | 0 |
| OOS #8 | 0 | -320 | +240 | 0 | -16 |
| OOS #9 | 0 | -320 | 0 | 0 | -64 |
| OOS #10 | 0 | -320 | 0 | 0 | -64 |
| OOS #11 | 0 | 0 | 0 | 0 | 0 |

In OOS #6 the crash maximum fell by 320 ns but the withholding maximum rose by 560 ns. The suite got **48 ns slower**. The example in the note about four copies saving 320 ns implies 80 ns per byte. That agrees with a 100 Mbit/s link. The note also gives 800 ns per byte in prose. To resolve the units, divide eight bits by 100 million bits per second.

For both senders, the twelve additional comparisons yield eight wins, three ties and one loss, averaging 36 ns faster. The note reports 1.3 ns slower for 1 alone and 4.0 ns faster for 2 alone. A maximum can move to a new execution, and a receiver can finish on a different acknowledgment. Adding the individual changes does not predict the joint result. [Compare the larger paired study](comparison.md).

<a name="repeat"></a>
## Recheck the arithmetic

The [input and recorded summaries](COMMONS.md#file-packet-costs.json) contain the differences above. For a general score calculation, apply the weighted ceiling separately to each set of four original maxima before subtracting. In these particular rows the numerator difference is divisible by five, so subtracting first yields the same change.

~~~python
import json
from pathlib import Path

data = json.loads(Path('packet-costs.json').read_text())
s = data['cec3ed03']['listed_savings_ns']
assert len(s) == 8 and sum(s) == 672
print(sum(s) / 40)
rows = data['62127452']['comparison']
changes = []
for row in rows:
    h, c, w, b = row['class_deltas_ns']
    d = row['delta_ns']
    assert 2*h + c + w + b == 5*d
    changes.append(d)
assert changes[0] == -144
sample = changes[1:]
print(sum(d < 0 for d in sample), sample.count(0), sum(d > 0 for d in sample))
print(sum(sample) / len(sample))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
