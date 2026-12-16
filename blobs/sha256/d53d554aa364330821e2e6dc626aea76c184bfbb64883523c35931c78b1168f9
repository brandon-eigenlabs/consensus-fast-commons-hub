# Can a hint replace a reply?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Before the opening messages arrive, each participant can already share the values it has validated. Can one of those messages tell the eventual winner enough to skip a later reply?

There is a useful limit for one family of shortcuts. Assume the eventual leader has the lowest random priority among a fixed set of eligible participants. Assume also that the [same leader cannot skip the same peer for two different proposals](#premise) while that peer sees the same independent inputs. Under the [sampling assumptions](#sampling) below, the **expected saving in the weighted honest-behaving contribution is under 400 ns** from a reference of 101,563,120 ns. Even this gives full credit for a favorable guess, whether or not a safe protocol could use it.

This is an estimate for a distribution. It does not bound the score of any fixed suite, the other scenarios or protocols that use different evidence.

1. [Try two possible hidden proposals](#try) and change the number of leaders.
2. [Count the necessary replies](#queue) and [bound the chance of skipping one in all 21 runs](#suite). The basic argument gives an expected saving below 571 ns.
3. [Compare two ways to guess](experiments-latency.md#part-predict--orders). The hit count can stay fixed while coverage changes.
4. [Tighten the estimate](experiments-latency.md#part-clipped) by considering how often the six misses overlap. [Check the arithmetic](#replay) using just Python.

<a name="try"></a>
## Try two hidden assignments

Open [Can a hint replace a reply?](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/021/#priority) and switch the winner’s proposal from A to B. Peer 6 sees the same 31 items in the same order. Even if it knows which five slots belong to proposals 1 through 5, there are 26 places for 0’s proposal. In the example both A and B beat the other eligible leaders. A packet that justifies a skip for A cannot also justify a skip for B **if the replay premise holds**. A correct guess is only a necessary condition for a shortcut.

The exercise counts the chance of missing every guess for one run and the chance of allowing a skip at every required winner over several runs. With all seven leaders and 25 private values, the clipped estimate gives **at least 23.658%** for the first and **at most 2.050%** for the second over 21 independent runs. Switch off independence between peers to keep only the average-hit estimate. Switch off independence between runs to see why the calculation then uses just one run. Without replay, the argument gives neither percentage.

The [finite estimates](COMMONS.md#file-priority.json) store each lower bound rounded down to billionths. For `K` eligible leaders and `b` private values, the average-hit calculation gives `max(0, 1 − 6/(b+1))^K`. The logarithm calculation uses 256 left endpoints and an upper estimate for six times the log integral. It sums through 20 terms, adds `1/(20b)` before multiplying by six, then rounds up to a multiple of 0.001. It retains the stronger of this calculation and the average-hit bound.

The clipped calculation uses 64 bins and 128 terms. Replace the exponent 25 in the one-hit calculation with `b`. For `K ≥ 2` the runner-up density is `K(K−1)m(1−m)^(K−2)`. After factoring out `m`, a bin `[1−x, 1−y]` has weight `w = K(x^(K−1) − y^(K−1))` and mean `m = 1 − (K−1)(x^K − y^K)/w`. For `K = 1` take `m = 1`. Set `z = mb/25` and take `a = mz²/(6z² + z + 1/2 + 1/(4000z³))` rounded down to a multiple of 10⁻¹⁵. For `b = 25` this is the original choice of `a`.

For a lower estimate `p` of missing all six, the upper estimate over `N` independent runs is `(1 − 5p/7)^N`. This gives full credit whenever the winner is exempt. It assumes an independent, uniformly chosen exempt pair for each run, or a balanced collection of pairs with the same distribution of winners and predictions across pairs. For dependent runs satisfying the same marginal assumptions, success everywhere is at most the mean of the single-run probabilities. The mean gives the same expression with exponent 1.

All private counts except 25 are hypothetical. Even without independence across peers, each peer still needs an exchangeable hidden slot among its own independent private values. The exercise illustrates this sampling model. It gives no forecast for a particular workload, no timing bound for a different failure pattern, and no test of whether a proposed protocol meets the replay premise.

<a name="queue"></a>
## The queue

The [profile](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/docs/performance-evaluation.md#workload-and-fault-model) places the 31 additional validations into the ordinary queue at 50,021,600 ns. The [event model](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/simulator/model.md#node-steps-and-the-interface) processes one ordinary input per 40,000 ns. Even an empty first frame must pay 5,680 ns on both links before entering the recipient’s queue. The earliest proposal-dependent opening therefore arrives at 50,051,360 ns. Even a hypothetical first bare poll at time zero would finish delivery at 50,031,360 ns. Both times fall after the validation batch entered the queue.

There can be real communication during the burst. Its contents can depend on the local proposal and any processed prefix of validations. In the absence of a new source of information it cannot yet depend on any ordinary opening from another participant. Priority hash callbacks report local evaluations. A sharing completion needs network rounds. The profile gives no remotely informed callback that can jump ahead of this batch in the first hop.

The earliest reply to an opening in this schedule is released at 51,301,600 ns, after the 31 validations and one more handler. If the returning leader needs replies from r distinct peers, where 1 ≤ r ≤ 6, its return including initialization is at least

```text
51,301,600 + 50,000,000 + 2 × 5,680 + r × 40,000 + 10,000 ns.
```

A packed datagram can share a header only if two earlier packets are still waiting on the same connection. Their remaining queued uploads cover the two minimum link charges in this lower estimate. Extra queued work can only raise the estimate. With six replies the expression gives 101,562,960 ns. A one-byte first reply costs 160 ns more.

<a name="premise"></a>
## What is a skipped response?

Fix a prospective leader k and a different participant j. A successful optimistic return at k skips j if no action from j depending on remote openings is needed by k through its return. The protocol may have received all of j’s independent validation reports. This is a causal condition. Relaying a dependent act through another node counts as using it.

Use the following same-leader replay premise.

* Hold all proposals except k’s fixed. Hold j’s independent behavior fixed, including its shuffled validations. Two successful histories that let k return its own value while skipping j must have the same value at k.
* This must remain true when the other participants’ later private validations, orders and local choices differ between the two histories. Any common pre-opening setup or oracle choices used in the argument must be mutually realizable. Conditional on the other proposals and common setup, j’s own private stream suffices to describe its part of this premise. A different peer’s private stream is never needed to narrow j’s possible target.

The [six-response argument](six-response.md) motivates this premise. If two such returns differ, consider a middle execution with k and one additional participant faulty. They give two peers the first opening, another two peers the second, and j neither. Take a finite supported return at j after both faults go silent. Now change the fixed faults to the opposite pair in each of two separate executions. Reproduce the middle transcript to j and the relevant honest pair. Supply k its corresponding replies and delay other distinguishing messages. The two returns at k would both have to equal the middle return at j. The argument requires compatible openings, realizable deliveries and a fair continuation, as in the [model checks](wave-assumptions.md). A protocol that forces incompatible first-wave information needs a new analysis.

The key weakening relative to guessing across multiple leaders is that **each peer may have a different prediction function for each leader**. It can even know the other six proposals. Only two assignments of the same leader’s proposal are compared.

<a name="sampling"></a>
## Sampling model

Choose a fixed set of one through seven leaders. Assign independent continuous uniform priorities to all proposals and private validations. Smaller priorities win. Any independent random permutation of a proposal distribution with distinct ranks works under the same exchangeability and independence conditions. Assume the optimistic output is the winning leader’s own proposal. A failure to achieve the target latency does not count as a successful shortcut.

Fix the winner k and the other six proposals. Let m be the lowest priority among the other eligible leaders, or 1 if k alone is eligible. The winning priority x is uniform on [0,m]. Treat priorities as the values themselves or condition on independent marks attached to every candidate. Each peer j receives a uniformly shuffled list containing k’s proposal, the other five remote proposals and 25 independent private values. The private lists and local choices are independent across peers, conditional on the proposals and any shared setup already fixed. These are analytic assumptions. The competition’s fixed inputs and seeds are not probability samples for this calculation.

Grant j’s predictor the identities and locations of the five known remote proposals. Of the remaining 26 slots, one contains x. The replay premise allows at most one slot to support a skip for k. This selector can be a mathematical certificate of possibility even if no participant could implement it. For example, select a slot if there exists any compatible history granting the skip. The premise forbids two different selections from the same list.

## Bounds for one execution

Let pⱼ(x) be the probability that j’s selector picks x, over that peer’s private list and ordering. For any measurable A in [0,m] of length a,

```text
∫ over A of pⱼ(x) dx ≤ (1 − (1 − a)²⁶) / 26 = ∫ from 0 to a of (1 − u)²⁵ du.
```

To see this, sample 26 independent uniform priorities on [0,1], and hide which one is the true target by an independent uniform choice of slot. The event on the left is that this slot is in A and the selector picked it. A slot in A must exist. At most one can be picked. This also works for selectors that recognize the winner must have priority below m. They can decline all slots above m.

In particular, the expected number of correctly predicted slots, given m, is at most 6/(26m). The probability of **fewer** than t eligible skips is at least max(0, 1 − 6/(26mt)).

For at least one skip we can improve this estimate. Define g(u) = (1 − u)²⁵. For any threshold z in [0,1], apply the inequality above to the subset where pⱼ exceeds z. Subtract z times its length. This yields

```text
∫ from 0 to m of max(pⱼ(x) − z, 0) dx ≤ ∫ from 0 to m of max(g(u) − z, 0) du.
```

Integrating these inequalities against r(r−1)z^(r−2) proves the same ordering for the rth powers for every integer r ≥ 2. The case r = 1 already follows from A = [0,m]. Sum the powers weighted by 1/r, using nonnegativity, and extend the upper integral to 1.

```text
∫ from 0 to m of −log(1 − pⱼ(x)) dx ≤ ∑ over r ≥ 1 of 1/[r(25r + 1)] < 8/125.
```

The last inequality follows by summing through 20 and bounding the tail by 1/500. Conditional on x and the other proposals, the six selectors fail independently. The probability of no skip is bounded below by the probability that all six selectors miss. The arithmetic mean of the product ∏(1 − pⱼ(x)) over x in [0,m] is at least its geometric mean. Thus the lower bound on a miss at all six peers is at least

```text
max(1 − 6/(26m), exp(−48/(125m))).
```

Both expressions increase with m. The worst runner-up priority comes from seven eligible leaders, because adding another candidate cannot increase the second-smallest rank. Its survival function is (1 − m)⁶(1 + 6m), from the cases with zero or one sample below m. Its density is 42m(1 − m)⁵. Integrating the first bound for general t gives (1 − 6/(26t))⁷. For t = 1, the checker includes the exponential bound using lower rectangles on 256 intervals. It rounds down and replaces exp(−a) by max(0, 1 − a/256)²⁵⁶. This certifies a per-run miss probability above **21.36%**.

<a name="suite"></a>
## From one run to the maximum of 21

Assume independent runs with the same distribution of winners and responses, regardless of which pair is exempt from measurement. Let bᵢ be the probability the winning leader is i and fewer than t replies can be skipped at that leader. If pair F is exempt, credit the shortcut whenever the winner belongs to F. The success probability is then at most 1 − ∑ over i outside F of bᵢ. Every identity is required in 15 of the 21 pairs. The product is bounded by the 21st power of their arithmetic mean.

| Replies skipped at each measured winner | Upper bound on suite success |
| --- | ---: |
| At least one | 0.030914 |
| At least two | 0.000514 |
| At least three | 0.00001662 |
| At least four | 0.00000155 |
| At least five | 0.000000273 |
| All six | 0.000000073 |

Give the strategy 160 ns for free and an additional 40,000 ns for every one of the first five rows that succeeds. In the last row allow even a return at time zero. That yields an upper estimate on the **expected positive saving** from a fixed 101,563,120 ns reference of 1,425.20 ns before weighting and 570.08 ns at 40% weight. We allow every other participant to return as early as needed. The estimate ignores losses to slower schedules.

## Scope and reproduction

The [first calculation](COMMONS.md#file-race.json) is reproduced below. The program checks the finite arithmetic with exact fractions. It does not synthesize a protocol or verify a replay in Lean.

This estimate leaves open a value selected using several participants’ private evidence, a response that requires incompatible first-wave histories, and other sources of binding information. A split execution gives two different copies to two audiences. The independence and replay premises need a fresh argument there. The bound gives no direct estimate for withholding or crash behavior. A legitimate redesign might improve those cases without beating the validation queue at all.

<a name="replay"></a>
## Reproduce both estimates

These are independent calculations in Python 3.10 or newer. Save each block under its stated name and compare its standard output with the linked file. The exact calculations use rational arithmetic. The floating-point entries in the summaries are for display.

| Script | Output | Question |
| --- | --- | --- |
| `race.py` | [First bound](COMMONS.md#file-race.json) | How much can one gain by omitting replies if every successful guess saves a full handler? |
| [`orders.py`](experiments-latency.md#part-predict--repeat) | [Order comparison](COMMONS.md#file-orders.json) | How much do simultaneous guesses overlap? |
| [`clipped.py`](experiments-latency.md#part-clipped--repeat) | [Tighter bound](COMMONS.md#file-clipped.json) | What changes when a peer can guess almost surely at a few ranks? |
| `priority.py` | [Reader data](COMMONS.md#file-priority.json) | How do these estimates vary with the number of competing proposals? |

### First bound

Run `python3 -B race.py`.

~~~python
"""Finite arithmetic for the conditional pre-opening response estimate.

Python 3.10+, no inputs, no network and no simulator. All internal probability
bounds use fractions. The printed decimal probabilities are rounded for display.
"""
from fractions import Fraction as F
from math import prod
import json

D=50_000_000
STEP=40_000
U=71*80
INIT=10_000
BATCH=D+21_600
LAMBDA=BATCH+32*STEP
REFERENCE=101_563_120
MESH=256


def occupancy_lower(t):
    """At least t lucky peers have conditional probability at most 6/(26mt)."""
    return (1-F(6,26*t))**7


def survival(m):
    """Second-smallest of seven iid uniform priorities."""
    return (1-m)**6*(1+6*m)


def all_miss():
    # I = sum_{r>=1} 1/(r*(25r+1)) < 8/125 by an integral tail bound.
    upper=sum(F(1,r*(25*r+1)) for r in range(1,21))+F(1,25*20)
    assert upper<F(8,125)
    total=F()
    for i in range(1,MESH):
        m=F(i,MESH)
        mass=survival(m)-survival(m+F(1,MESH))
        # exp(-48/(125*m)) >= max(0,1-48/(125*m*N))^N.
        ell=max(F(),1-F(48,125*MESH)/m)**MESH
        # Rounding down contains the denominator size without weakening rigor.
        ell=F((ell*10**12).__floor__(),10**12)
        total+=mass*max(ell,1-F(6,26)/m)
    return total


def estimate():
    assert 40_000+D+U*2==50_051_360>BATCH
    assert 20_000+D+U*2==50_031_360>BATCH
    six=LAMBDA+D+U*2+6*STEP+INIT
    assert LAMBDA==51_301_600 and six==101_562_960 and REFERENCE-six==160
    misses=[all_miss()]+[occupancy_lower(t) for t in range(2,7)]
    suite=[(1-F(5,7)*p)**21 for p in misses]
    assert misses[0]>F(2136,10000)
    assert suite[0]<F(31,1000) and suite[1]<F(514,10**6)
    # At t=6 no response is required, so allow the entire remaining span.
    expected=F(REFERENCE-six)+STEP*sum(suite[:5])+(six-5*STEP)*suite[5]
    assert F(2,5)*expected<572
    return dict(batch_ns=BATCH,after_batch_ns=BATCH+31*STEP,
                first_response_ns=LAMBDA,six_response_ns=six,
                diagnostics=[dict(minimum_skipped=t,per_run_miss_lower=float(p),
                                  all_required_winners_skip_upper=float(q))
                             for t,(p,q) in enumerate(zip(misses,suite),1)],
                reference_ns=REFERENCE,expected_positive_gain_upper_ns=float(expected),
                weighted_H_positive_gain_upper_ns=float(F(2,5)*expected))


if __name__=='__main__':
    print(json.dumps(estimate(),indent=2))
~~~

### Data for the reader

Run `python3 -B priority.py`. The reader computes percentages from the integer lower estimates in this fixture, rounding the displayed bounds outwards.

~~~python
"""Generate the finite lower estimates for the independent-response exercise.

Python 3.10 or newer with no external packages. Run python3 -B priority.py
and compare standard output with priority.json. The functions bound the
chance of no eligible skip, with the assumptions of the companion note.
"""
from fractions import Fraction as F
from math import ceil, floor
import json

MESH = 256
UNIT = 10**9


SCALE = 10**15
BINS = 64
TERMS = 128


def down(x):
    return F(floor(x*SCALE), SCALE)


def clipped_integral(m,b):
    """A lower estimate on the integral over [0,m] for six peers."""
    w=m*b/25
    a=down(m*w*w/(6*w*w+w+F(1,2)+1/(4000*w**3)))
    rem=m-6*a
    if rem*(b*(TERMS+1)+1) < 6*(1-a):
        return F()
    u=(1-a)**b
    v=(1-m)**b
    total=rem
    lo=hi=last=F(1)
    for r in range(1,TERMS+1):
        lo=down(lo*u)
        hi=-down(-hi*u)
        last=down(last*v)
        c=rem-6*(1-a)/(b*r+1)
        total+=down((c*(hi if c<0 else lo)+6*(1-m)*last/(b*r+1))/r)
    return max(F(),down((1-u)*total+6*(a-(1-(1-a)**(b+1))/(b+1))))


def clipped(L,b):
    if L==1:
        return floor(UNIT*clipped_integral(F(1),b))
    total=F()
    for j in range(BINS):
        x,y=1-F(j,BINS),1-F(j+1,BINS)
        weight=L*(x**(L-1)-y**(L-1))
        m=1-(L-1)*(x**L-y**L)/weight
        total+=weight*clipped_integral(m,b)
    return floor(UNIT*total)


def table(b):
    # Upper bound on six times the log integral, rounded up to 0.001.
    integral = sum(F(1, r*(b*r+1)) for r in range(1, 21)) + F(1, b*20)
    milli = ceil(6000*integral)
    simple = [floor(UNIT * max(F(), 1-F(6, b+1))**L) for L in range(1, 8)]

    def lower(m):
        if not m:
            return F()
        exponent = F(milli, 1000*MESH)/m
        geometric = max(F(), 1-exponent)**MESH
        return max(1-F(6, b+1)/m, F(floor(10**12*geometric), 10**12))

    grid = [F(i, MESH) for i in range(MESH+1)]
    values = [lower(m) for m in grid]
    independent = [floor(UNIT * values[-1])]
    for L in range(2, 8):
        # Probability the second-smallest priority is at least m.
        tail = [(1-m)**(L-1)*(1+(L-1)*m) for m in grid]
        area = sum(values[i]*(tail[i]-tail[i+1]) for i in range(MESH))
        independent.append(floor(UNIT * area))
    independent = [max(u,v) for u,v in zip(simple, independent)]
    sharper = [clipped(L,b) for L in range(1,8)]
    return dict(private=b, log_milli=milli, simple=simple, baseline=independent, clipped=sharper)


def build():
    return dict(version=2, unit=UNIT, mesh=MESH, bins=BINS, terms=TERMS, runs=[1,7,21,42],
                cases=[table(b) for b in (8,12,25,50)])


if __name__ == '__main__':
    print(json.dumps(build(), separators=(',', ':')))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
