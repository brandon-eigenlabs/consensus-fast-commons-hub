# Time, prediction and packet size

[Library](README.md) · [Evidence](COMMONS.md) · [Original files](COMMONS.md#experiment-files)

Each chapter preserves an earlier report. Its filename and digest identify the original standalone article. Section headings and links here follow the combined report.

<a name="contents"></a>
## Chapters

- [Can a peer predict enough to save a reply?](#part-predict)
- [A stronger bound on predicting the winning value](#part-clipped)
- [How much clock error can this opening absorb?](#part-clock-cycle)
- [How 25 bytes can change a vote](#part-timing-margin)
- [What can one byte change?](#part-packet-costs)
- [How much time can a sender lose?](#part-phase)
- [When should an empty hint stream close?](#part-hint-experiment)
- [When two shorter transmissions slow down the last return](#part-wire-experiments)

<a name="part-predict"></a>
## Can a peer predict enough to save a reply?

[Original predict.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/predict.md) · `sha256:67d8a2e61df75307b4286a4f576dd4d52d557ee44cb6a7ddc45c593dd9e6391a`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

When could a guess [save a reply](priority.md)? First, hold a peer’s outgoing messages fixed and ask which hidden proposals could permit an early return. Then estimate how often at least one peer can identify the winning value. The first step links a successful guess to the reply the leader could skip. Without that link, a probability of guessing correctly tells us little about latency.

### What the replay must establish

For a fixed leader and peer, hold the other proposals, common setup and the peer’s private list and actions fixed. The same-leader replay premise says at most one assignment of the hidden proposal can let this leader return its own value without a response depending on remote openings from that peer. A response that reaches the leader through a relay still counts. The premise must cover changes to other peers’ private streams. If a different peer’s private information is needed to narrow the possible target, one selector per peer may be unjustified.

Compare [Banyan, definition 7.6 and addition 4](https://tik-old.ee.ethz.ch/file/2630cf3a7b5f0eafb2d7f4b36c3cb0e7/banyan.pdf#page=7). With seven replicas, two possible faults and p = 1, the proposer’s vote and five peer votes can meet its fast threshold. Under a shared rank assignment the top-ranked proposer sends an explicit fast vote. Other replicas can verify evidence that bears on competing proposals. For [Calm](submissions.md#s-28602efb) and [Triangle](submissions.md#s-3cefc635), identify which of those facts an observer could establish from the early report itself. Counting votes alone leaves the model difference unresolved.

### Where the threshold enters

[Cohen and Kaplan, §5](https://www.vldb.org/pvldb/vol1/1453884.pdf#page=5) condition on the threshold among competing ranks. For a predetermined set of eligible leaders, remove one prospective winner and let m denote the minimum among the rest. If the prospective winner has an independent uniform rank, its winning probability conditional on the rest equals m. Conditional on winning, that rank is uniform on [0,m]. The threshold for the actual winner is the second-smallest rank. With seven eligible leaders, the probability the runner-up exceeds m equals the chance that zero or one rank lies below m. This gives (1−m)⁶(1+6m) and density 42m(1−m)⁵. With just one eligible leader, m = 1.

An ordering can be entirely exchangeable while a numerical threshold has a different law from this one. For an arbitrary common continuous distribution, use its quantile scale. For a finite permutation sampled without replacement the conditional slot counts require a discrete calculation. A cutoff chosen after seeing local validations also needs a separate argument.

### Why 26 slots lead to an integral bound

The peer receives 31 slots. Grant it the five other remote proposals and their locations. In an auxiliary experiment replace the remaining 26 values by independent uniform ranks and hide one slot uniformly as the true target. Conditional on x in that slot, the other 25 are independent private alternatives. A selector may use all 26 positions, their order and local randomness. Draw an extra random permutation of their indices, run the selector, and undo the permutation on its chosen index. Conditional on the hidden rank x, this symmetrization preserves the probability of choosing the hidden slot. The uniform original hidden index is essential.

In [Border, Proposition 3.1](https://kylewoodward.com/blog-data/pdfs/references/border-econometrica-journal-of-the-econometric-society-1991A.pdf#page=4), the single item corresponds to permission to select at most one slot. If A has length a, the probability of a correct pick in A cannot exceed the probability that A contains a candidate divided by 26. For p(x) the chance of a hit given target x, integrate p over A to get the bound [1−(1−a)²⁶]/26. Only after this step should one condition the target on winning by restricting to [0,m] and dividing by m.

[Kleiner, Moldovanu and Strack, Theorem 3](https://www.econometricsociety.org/publications/econometrica/2021/07/01/extreme-points-and-majorization-economic-applications/file/ecta200309.pdf#page=9) give the comparison curve s²⁵ for one valuable item among 26 bidders. Reverse the rank axis, s = 1−x. For an arbitrary selector, apply Border’s set inequality to the ranks with the largest hit probabilities. This yields the same comparison to (1−x)²⁵ without assuming the selector is monotone. This step concerns one peer at a time. A product of six reordered functions can differ from the product in the original coordinates.

<a name="part-predict--orders"></a>
### Shared versus opposite priority orders

[Bavarian and coauthors, Lemma 2.2](https://people.csail.mit.edu/rivest/pubs/BGHKX20.pdf#page=4) use the other player’s output probabilities to choose a best response when both want to agree. Here, conditional on the target x and the setup, independent peers obtain private lists. The chance of at least one hit can benefit from their successful guesses covering different ranks.

For one eligible leader, after the five known proposals have been removed, let a low-order peer select the minimum in its list of 26. Given a true rank x it hits with probability (1−x)²⁵. A high-order peer picks the maximum, succeeding with probability x²⁵. Both have overall probability 1/26. Two low-order peers hit together with probability 1/51. With opposite orders the joint probability is 1 divided by 51 times the binomial coefficient C(50,25), with the whole product in the denominator. This explains the large change in coverage in `orders.py`.

| Low-order peers | High-order peers | Expected hits | Probability of at least one hit |
| ---: | ---: | ---: | ---: |
| 2 | 0 | 2/26 | 5.73% |
| 1 | 1 | 2/26 | 7.69% |
| 6 | 0 | 6/26 | 9.23% |
| 3 | 3 | 6/26 | 13.94% |

These are exact-model examples of prediction coverage. The extra proposal identities the selector receives might be unavailable at decision time. None of these hits authorizes a protocol return by itself.

### What the sharper estimate adds

The [conditional calculation](#part-clipped) combines the integral bound with a convex function equal to a scaled negative logarithm below a chosen threshold and linear above it. It compares the product of six miss probabilities before applying the integral comparison separately to each peer. For all six required hits, the geometric mean inequality gives a separate sixth-power estimate. The resulting upper bound on expected positive savings in the weighted honest-behaving contribution is **under 400 ns** using the original timing allowance. The bound is conditional on the replay and independence premises, including independent runs with a common distribution across exempt pairs. The earlier fixed-suite scores and other scenario classes remain outside this calculation.

<a name="part-predict--repeat"></a>
### Reproduce the comparison

Save this as `orders.py`. Run `python3 -B orders.py` and compare the output with [the four examples](COMMONS.md#file-orders.json).


~~~python
"""One possible leader, independent 25-value private sets, exactly one guess per peer."""
from math import comb
from fractions import Fraction as F
import json

def inclusion(nlow,nhigh):
    # The probability of at least one hit, integrated over x uniform on [0,1].
    # For low and high orders, conditional hit probabilities are (1−x)^25 and x^25.
    total=F()
    for i in range(nlow+1):
        for j in range(nhigh+1):
            if i+j==0:continue
            k=25*(i+j)
            probability=F(1,(k+1)*comb(k,25*i))
            total+=(-1)**(i+j+1)*comb(nlow,i)*comb(nhigh,j)*probability
    return total

assert inclusion(2,0)==F(2,26)-F(1,51)
assert inclusion(1,1)==F(2,26)-F(1,51*comb(50,25))
assert inclusion(6,0)<inclusion(3,3)<F(6,26)
out=[dict(low=n,high=k-n,expected_hits=k/26,at_least_one=float(inclusion(n,k-n))) for k in (2,6) for n in range(k,k//2-1,-1)]
print(json.dumps(out,indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-clipped"></a>
## A stronger bound on predicting the winning value

[Original clipped.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/clipped.md) · `sha256:740da466843c230a6bb351a89238f8d557171bbffada8a6a791c2d5dda8b21ca`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Keep the [sampling assumptions](priority.md#sampling) of the early reply calculation, including its same-leader replay premise, its independent sampling model and its timing allowances. Define a hit as choosing the true slot. Skipping a peer requires a hit, and a hit alone need never suffice. The result bounds potential savings in the weighted honest-behaving scenario. Neither the replay premise nor any experimental score follows from this calculation.

### Control the cost of nearly certain hits

Fix the other proposals, the eligible winner, and shared setup. Its rank x is uniform on [0,m], with m the lowest competing priority or 1 if no competitors remain. Write pᵢ(x) for the probability of a hit at peer i, g(x) = (1−x)²⁵. The conditional probability of no hits is the mean of ∏ᵢ(1−pᵢ(x)) over this interval by conditional independence.

For a measurable subset A of [0,m] of length a, the hidden slot argument gives ∫_A pᵢ ≤ ∫₀ᵃ g. Here and below the hidden slot is uniform before conditioning it to lie in [0,m]. This is the necessity direction of [Border, Proposition 3.1](https://kylewoodward.com/blog-data/pdfs/references/border-econometrica-journal-of-the-econometric-society-1991A.pdf#page=4). Choosing A = {x : pᵢ(x) > z} gives

```text
∫₀ᵐ (pᵢ(x) − z)₊ dx ≤ ∫₀ᵐ (g(x) − z)₊ dx.
```

Choose any 0 < θ ≤ 1. Set C = θ(1−log θ), with the natural logarithm, and define

```text
W(p) = −θ log(1−p)       for 0 ≤ p ≤ 1−θ
       C − (1−p)          for 1−θ ≤ p ≤ 1.
```

Both pieces have slope 1 where they meet. W is increasing and convex. More explicitly,

```text
W(p) = θp + ∫₀¹⁻ᶿ θ(p−z)₊ / (1−z)² dz.
```

Consequently ∫₀ᵐ W(pᵢ(x)) dx ≤ ∫₀ᵐ W(g(x)) dx. This comparison works even for a predictor that sometimes declines to guess or that prefers a less likely rank.

**Pointwise inequality.** Write qᵢ = 1−pᵢ. Then

```text
∏ᵢ qᵢ ≥ C − ∑ᵢ W(pᵢ).
```

If every qᵢ ≥ θ, apply the exponential tangent at log θ to ∑ᵢ log qᵢ. If some qᵢ < θ, its term cancels C and leaves qᵢ. Each remaining W(pⱼ) is at least θpⱼ ≥ qᵢpⱼ. The right side is therefore at most qᵢ(1 − ∑ⱼ≠ᵢ pⱼ), which is bounded by the product. This case also covers qᵢ = 0.

### Average over the runner-up

For any m, a lower bound on m times the mean miss probability is

```text
H(m,θ) = Cm − 6∫₀ᵐ W(g(x)) dx.
```

For fixed θ the mean H(m,θ)/m increases with m because W(g(x)) decreases. Taking the supremum of these lower bounds and zero preserves that monotonicity. Additional eligible leaders can only reduce the second-smallest priority, so seven leaders suffice for a lower bound. The same reasoning applies to the bounds for two or more skips.

For seven leaders, the runner-up has density 42m(1−m)⁵. Factor out m and integrate H with weight 42(1−m)⁵. Divide [0,1] into equal bins. On each bin choose a single θ. Since W(g(x)) decreases, H(m,θ) is convex in m. Jensen gives a lower bound of the bin’s weight times H at its weighted mean μ. Zero is always another lower bound. For a bin [1−x,1−y] with x > y its weight is 7(x⁶−y⁶) and μ = 1−6(x⁷−y⁷)/weight. This weight is deliberately unnormalized. The weighted sum of the means is 1.

For at least t skips with 2 ≤ t ≤ 5, keep the full interval in the one-hit bound. Markov gives a lower bound on m times the probability of fewer than t hits given below.

```text
max(0, m − 6[1−(1−m)²⁶]/(26t)).
```

For all six skips, use the geometric mean inequality ∏ pᵢ ≤ (∑ pᵢ⁶)/6 and the same convex integral comparison for the sixth power. This yields m − [1−(1−m)¹⁵¹]/151. Both expressions are convex in m and, after dividing by m, nondecreasing. The same bin argument applies.

### Exact arithmetic

At each μ use m = μ and choose any a in (0,m/6). The script chooses a = m³/(6m² + m + 1/2 + 1/(4000m³)), rounded down to a multiple of 10⁻¹⁵. Set u = (1−a)²⁵, v = (1−m)²⁵, θ = 1−u and b = m−6a. On [0,a], W(g) is linear in g. On [a,m], expand the negative logarithm in powers of g and integrate term by term. This gives

```text
H(m,θ) =
    6(a − [1−(1−a)²⁶]/26)
  + θ { b + ∑ᵣ≥₁ [(b−6(1−a)/(25r+1))uʳ + 6(1−m)vʳ/(25r+1)]/r }.
```

Whenever b(25(R+1)+1) ≥ 6(1−a), every term after R is nonnegative. Otherwise the script credits the bin with zero. For the retained terms it rounds powers down if their coefficients are positive and up if negative, then rounds each summand down. The lower bounds propagate through the same product and timing allowances as the original calculation. The resulting decimal output is for display. All comparisons use fractions.

**Result.** With 64 bins and R = 128, the per-run probability of missing all six predictions exceeds 23.658%. Applying the 21 independent runs and the seven-participant omission weights gives a suite probability under 2.05% for skipping at least one reply at every required winner. The expected positive saving is under 1,000 ns, hence under 400 ns at 40% weight. These are upper estimates under the stated model.

<a name="part-clipped--repeat"></a>
### Reproduce the estimate

Save the program as `clipped.py`, run `python3 -B clipped.py` and compare the output with [the estimates](COMMONS.md#file-clipped.json). The timing conversion uses the [six allowances](priority.md#suite). The bound is a consequence of the assumptions and the inequalities above. It makes no prediction about a particular submission.


~~~python
"""Exact bounds for the clipped logarithm under a conditional selector model.

Python 3.9+, no simulator, inputs, or external dependencies.
"""
from fractions import Fraction as F
import json
R=128
BINS=64
S=10**15

def floor(x):
    return F((S*x).__floor__(),S)

def miss_integral(m):
    """Lower bound on m times conditional miss probability. m in (0,1)."""
    # One convenient rational grid choice. No optimization required.
    a=floor(m**3/(F(1,2)+m+F(1,4000)/m**3+6*m**2))
    b=m-6*a
    if b*(25*(R+1)+1)<6*(1-a):
        return F()
    u,v=(1-a)**25,(1-m)**25
    total=b
    upper=lower=other=F(1)
    for r in range(1,R+1):
        upper=-floor(-upper*u)
        lower=floor(lower*u)
        other=floor(other*v)
        c=b-6*(1-a)/(25*r+1)
        total+=floor((c*(upper if c<0 else lower)+6*(1-m)*other/(25*r+1))/r)
    return max(F(),floor((1-u)*total+6*(a-(1-(1-a)**26)/26)))

def weighted_means():
    # Runner-up density 42 m (1-m)^5. Average m against 42(1-m)^5.
    for j in range(BINS):
        x,y=1-F(j,BINS),1-F(j+1,BINS)
        weight=7*(x**6-y**6)
        yield 1-6*(x**7-y**7)/weight,weight

def bounds():
    ms=list(weighted_means())
    assert sum(w*m for m,w in ms)==1
    q=[sum(w*miss_integral(m) for m,w in ms)]
    # Markov with the actual length m for at least t=2,...,6.
    # The maximum with zero also works at t=1.
    for t in range(2,7):
        if t==6:
            # All six predictors must hit. Geometric mean <= sixth-power mean.
            q.append(sum(w*floor(m-(1-(1-m)**151)/151) for m,w in ms))
        else:
            q.append(sum(w*max(F(),floor(m-6*(1-(1-m)**26)/(26*t))) for m,w in ms))
    suite=[(1-F(5,7)*p)**21 for p in q]
    single=F(160)+40000*sum(suite[:5])+(101562960-5*40000)*suite[5]
    assert q[0]>F(23658,100000)
    assert q[5]>F(955,1000)
    assert single<F(1000) and F(2,5)*single<F(39989,100)
    return dict(per_run_miss_lower=list(map(float,q)),suite_success_upper=list(map(float,suite)),
        positive_saving_upper_ns=float(single),weighted_upper_ns=float(F(2,5)*single))

if __name__=='__main__':
    print(json.dumps(bounds(),indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-clock-cycle"></a>
## How much clock error can this opening absorb?

[Original clock-cycle.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/clock-cycle.md) · `sha256:48a8738453c6fce78c2dfdaa1c0d29293025a7a126a139c1473b322607729fd6`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

For the [staggered opening](experiments-recovery.md#part-report-timing), the model uses independent shifts of each sender's opening times and a serialized 100 Mbit/s link. Times below are in microseconds, before propagation. Let P be the primary release time, Dⱼ the sharing start at participant j and Fⱼ the earliest permitted advertisement time there. For two batches of 135-byte sharing datagrams, six destinations require 129.6 µs and five require 108 µs. A 136-byte advertisement takes 10.88 µs per copy. A sender may have to wait for the sharing packets to leave before advertising.

For the current ordering, consider the following seven separations. They describe the nominal regime where a full upload at 1 through 4 is limited by sharing traffic, a five-destination upload at 4 is also limited by sharing traffic, and a five-destination upload at 2 or 3 reaches its advertisement floor.

| Separation | Nominal gap, µs | Example of what crosses first |
|---|---:|---|
| D₁ + 129.6 − P | 1.60 | At 2, a full primary and the backup |
| D₂ − D₁ | 1.50 | At 6 with 0 and 3 absent, the two leading backups |
| D₃ − D₂ | 1.50 | At 6 with 0 and 1 absent, the reserve and the next participant |
| D₄ − D₃ | 1.50 | At 5 with 0 and 1 absent, the two candidates following the reserve |
| F₃ − D₄ − 108 | 1.50 | At 1, shortened uploads by 3 and 4 |
| F₂ − F₃ | 1.50 | At 1, shortened uploads by 2 and 3 |
| P − F₂ − 10.88 | 1.62 | At 1, a shortened primary and a shortened reserve |

The last gap includes an extra copy because participant 2 sends to 0 before 1. All seven gaps total 10.72 µs for any clocks in this regime. If one requires every ordering to hold strictly under independent offsets of magnitude ε, each gap must exceed 2ε. Consequently 14ε < 10.72 µs and ε < 765.72 ns. Five of these gaps are quantized to 0.5 µs. For ε ≥ 750 ns, those five alone would require at least 10 µs, leaving 0.72 µs for the other two. The current clock pattern is therefore at the limit of this particular ordering strategy. This does not bound other protocols or imply that every smaller offset is harmless.

Each crossing can be reproduced by making the earlier source late and the later source early. With the current clocks, offsets of 801 ns, 751 ns for each of the next five cases, and 811 ns for the last cause the indicated reversals. In the fifth case, for example, both shorter senders reach everyone except participant 6. Normally 1 sees 4, 3, 0. Shifting 4 later and 3 earlier by 751 ns changes that prefix to 3, 4, 0, so the backup's existing ascending-pair rule acts before seeing the primary.

### A wider-margin alternative

An experimental ordering starts sharing at 97.5, 99.5, 101.5, 101.5, 101.5 and 101.5 µs. The primary releases at 225 µs. The first two advertisement floors are 213.5 and 211.5 µs, and the remaining four use their ordinary 60 µs handling gap. The first two participants after the primary check their initial hint at validation 7 and 8. The backup may select its own proposal when its marker arrives with no remote proposal. The reserve can choose the first available leader at its marker. The ordinary two-advertisement shortcut requires an ascending pair on one side of the receiver with the first alternative among the first two backup roles. A pair that starts at a low-priority number and straddles the receiver is left for the next vote.

The revised scheme aligned at all 164,096 endpoint checks for ±999 ns and in all 24 strict permutations of the last four starts. At ±1,001 ns there were misses. Timing tests still favored the original rule. In 2,200 synthetic paired suites, the revised opening with tuned hints saved 176.8 ns in honest and 120.5 ns in crash behavior but cost 660.0 ns in withholding and 1,165.6 ns in split behavior. Overall it was slower by 270.3 ns, with 632 improvements and 1,227 regressions. The revised schedule, hint budgets and pacing differ together. This comparison does not isolate the cost of increasing the clock margin.

The model exercises ordinary fast-path schedules only. It approximates aggregation, tie resolution and compressed lengths and assumes the nominal validation burst. None of the timing inequalities is a premise of the consensus safety or liveness proofs.

The wider-margin comparison used 2,200 paired suites at generator seed 593519. [More on paired comparisons](concepts.md#paired-comparison) · [Model and costs](model.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-timing-margin"></a>
## How 25 bytes can change a vote

[Original timing-margin.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/timing-margin.md) · `sha256:1c9122ae257f6c32a9e4a93b3518ac179e50d6648abb2c19ee05e0b13cdb43aa`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The [first priority experiment](submissions.md#s-ee64fa09) and the [promoted follow-up](submissions.md#s-68086856) both let a follower prefer a validated proposal before every advertisement arrives. One change in the follow-up shortened the primary sender’s opening packet. In the example below, this moves the next message across the follower’s local checkpoint.

### What the receiver knows

The [opening packet](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/Das.lean#L1591-L1607) is deliberately larger than the vote that follows it. On a serial uplink each additional copy of the opening consumes time before the vote can leave. A follower also receives [its own hint](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/Das.lean#L4065-L4071). Processing the hint gives the follower a local checkpoint.

At [Fast.slotPick](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/Das.lean#L3477-L3505), the follower inspects its recorded messages. After the first checkpoint, a validated primary advertisement with no recorded primary vote can take priority. Seeing the vote earlier changes the preference. The secondary sender can choose itself and a reserve advertisement can help others resolve their choice.

The actual test looks for a record from the primary in the vote table. It makes no claim that the primary sent a particular number of copies. [Fast.slotChoices_sub](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/DasSafety.lean#L1868-L1897) shows that selection stays within the supplied list. The vote proof then uses membership in the validated inputs. A [separate decision rule](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/Das.lean#L3896-L3898) checks the fast-path evidence.

### One receiver, two orders

Use the 64-byte example the author reported in the public note for [68086856](submissions.md#s-68086856). Take a starting offset of 0.1005 ms, a propagation delay of 50 ms, and a local checkpoint at 50.3816 ms. Keep four 72-byte vote transmissions on the uplink and one 72-byte download fixed. Assume a clear downlink and charge 80 ns per byte. If the opening wire length is B bytes and there are k copies, the illustrative vote arrival in nanoseconds is

```text
T(k) = 50,100,500 + 80 × (k × B + 5 × 72)
```

For a shorter broadcast the intended vote arrival is before the checkpoint. For a longer broadcast it is after. Give each comparison a positive sign when it has the intended order.

| Opening bytes | Five-copy arrival | Margin before checkpoint | Six-copy arrival | Margin after checkpoint |
|---:|---:|---:|---:|---:|
| 635 | 50.3833 ms | −1.7 μs | 50.4341 ms | +52.5 μs |
| 610 | 50.3733 ms | +8.3 μs | 50.4221 ms | +40.5 μs |

The first change saves 25 × 5 × 80 ns, or 10 μs. Keeping the vote transfers fixed, both strict inequalities hold for integer lengths from **526 through 630 bytes**. The lower endpoint leaves just 180 ns on one side. The upper endpoint leaves 300 ns on the other. An interval of feasible choices can contain fragile choices.

These are modeled arrival times for a single comparison. The protocol acts on messages it has processed. Processing a message takes [40 μs in the profile](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/profiles/dev/profile.json#L22-L30). A shared delay to both events can preserve their order. A relative delay of more than 8.3 μs can reverse the five-copy result for 610 bytes. Different destinations, payload widths, release times and queue contents require a fresh calculation.

### A peer can supply the checkpoint

The [next promotion](submissions.md#s-5be852ee) moves the comparison for the reserve. The reserve can act on a backup opening and check whether a vote from the primary is already present. [The code](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3477-L3510) also changes how duplicates and expedited alternatives affect that preference. It uses different sizes, so the preceding numerical example belongs only to the earlier pair.

A local callback would be a poor substitute for an ordinary self-delivered message in this experiment. The [simulator](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/simulator/src/src/simulator_core/node_runtime/node.c#L79-L97) checks the callback queue first. It can run a callback before a message already waiting for processing. A model with a single arrival queue for both would predict the wrong order.

### What to test next

[7f439355](submissions.md#s-7f439355) saved a handler by combining an input with its early vote. Here a separate vote also acts as a timing signal. [6bf452f6](submissions.md#s-6bf452f6) changed the service time of every transmitted copy. [28c427b2](submissions.md#s-28c427b2) changed the release time at the sender. These are comparisons of mechanisms. The submission studies list credited dependencies separately.

[Measure both margins](leads.md#trailer-window) at each receiver and compare them with actual vote disagreement and recovery. Reorder a hint and a vote without changing either payload. Add a competing packet. Delay validation. Keep the general fallback enabled in every test. The [random-asynchrony paper](papers.md#random-asynchrony) illustrates how a scheduling distribution can enter a progress proof. ConsensusFast requires progress under the allowed fair traces even when the preferred ordering never recurs.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-packet-costs"></a>
## What can one byte change?

[Original packet-costs.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/packet-costs.md) · `sha256:f653e09f251bbb349e6a0fc765935da58dd8d4d25c0874950ae9ca1196f6d6ba`

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Two experiments start from [Triangle](submissions.md#s-3cefc635). They test different changes to a small packet on its way to one or more receivers. The production results belong to the full benchmark. The additional samples below come from the authors’ public notes. This page checks the arithmetic in those notes, without independently simulating their code.

### Shorter unmarked votes

[The first entry](submissions.md#s-cec3ed03) describes reversible substitutions for the encodings of unmarked hint references and high-rank votes. It also changes how a sender labels a retransmission after a [deferred vote](experiments-recovery.md#part-deferred). Its verified official score tied Triangle at 121,618,432 ns. Its note reports the same public score as Triangle and eight wins with 32 ties in another 40 suites.

The note lists weighted savings of 16, 112, 64, 112, 112, 112, 48 and 96 ns. These total 672 ns, or **16.8 ns per suite** across the 40 comparisons. The note’s summary says 16.4 ns. The comparison combines several substitutions and a change in marking, so those data alone do not isolate either effect. For a follow-up, keep the marking fixed while changing the encoding, then swap those roles.

### Trading a shorter vote for a longer acknowledgment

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

For both senders, the twelve additional comparisons yield eight wins, three ties and one loss, averaging 36 ns faster. The note reports 1.3 ns slower for 1 alone and 4.0 ns faster for 2 alone. A maximum can move to a new execution, and a receiver can finish on a different acknowledgment. Adding the individual changes does not predict the joint result. [Compare the larger paired study](experiments-scoring.md#part-comparison).

<a name="part-packet-costs--repeat"></a>
### Recheck the arithmetic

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

[Back to chapters](#contents)

<a name="part-phase"></a>
## How much time can a sender lose?

[Original phase.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/phase.md) · `sha256:6c791009a587f95109fc54ea43a3c7157af1bcb2bfd621df825d4786252b64a9`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Home](README.md) · [Shared rows](strict.md) · [Timing assumptions and checks](COMMONS.md#file-phase.json)

At receiver 1, advertisements from 3 and 4 can keep the incoming link busy just long enough to delay the primary. A local checkpoint then consumes a 40,000 ns handler before the vote. Changing when senders begin sharing moves the primary ahead of that checkpoint. The same votes become available one handler earlier in ten of the 1,282 schedules examined.

| At receiver 1, in ns | Reference | First adjustment | Spaced |
|---|---:|---:|---:|
| Primary advertisement | 261,940 | 261,440 | 260,760 |
| Local checkpoint | 261,600 | 261,600 | 261,600 |
| Time left before the checkpoint | −340 | 160 | 840 |

This example uses partial deliveries from 3 and 4 to the other sender and to 0 and 1. Times omit one propagation delay and a common initialization cost. A gain of one handler at one receiver does not imply the same gain in the slowest decision.

### Separate the first send from the advertisement

Let `Di` be the launch time of participant *i*’s first sharing packet and `wi` the width of its ordinary advertisement in bytes. A sender transmits two rounds of 135-byte packets to six peers at 80 ns per byte. That occupies the full outgoing link for 129,600 ns. Each sender also has a minimum time for releasing its advertisement. The three designs keep those minimum times unchanged. The primary releases its 136-byte advertisement at 203,000 ns.

| Sender | Reference Di | First adjustment Di | Spaced Di | Spaced wi |
|---|---:|---:|---:|---:|
| 1 | 97,500 | 97,500 | 97,500 | 136 |
| 2 | 101,500 | 101,000 | 102,000 | 136 |
| 3 | 96,500 | 96,000 | 96,500 | 158 |
| 4 | 96,500 | 96,500 | 95,000 | 158 |
| 5 | 104,000 | 99,500 | 100,500 | 136 |
| 6 | 104,000 | 104,000 | 104,000 | 136 |

The earlier designs use 156 bytes at 3 and 4. Subtracting 129,600 ns from the two relevant checkpoints gives 132,000 and 172,000 ns. The search uses those shorter offsets below.

### Eleven timing checks

Each expression must be positive. A margin is the gap divided by its motion factor. With independent shifts of at most *r* ns in either direction, a gap against a fixed checkpoint can shrink by *r*. A difference between two launches can shrink by *2r*. The minimum of two starts moves by at most *r*. This calculation holds for every shift in the interval while the listed expression describes the path. The complete queue can change order and needs a separate check.

| Path or design constraint | Gap in ns | Factor | Spaced margin in ns |
|---|---|---:|---:|
| 2 after the checkpoint at 1 | `D2 + 240w2 − 132000` | 1 | 2,640 |
| 2 before the checkpoint at 5 | `172000 − D2 − 480w2` | 1 | 4,720 |
| Fifth copies from 5 then 2 | `D2 − D5 + 400(w2 − w5)` | 2 | 750 |
| 5 after the checkpoint at 6 | `D5 + 560w5 − 172000` | 1 | 4,660 |
| Fifth copy of 2 before sixth of 5 | `D5 + 480w5 − D2 − 400w2` | 2 | 4,690 |
| 5 after the checkpoint at 1 | `D5 + 240w5 − 132000` | 1 | 1,140 |
| 3 after the checkpoint at 1 | `D3 + 240w3 − 132000` | 1 | 2,420 |
| 2 before 3 at receiver 4 | `D3 + 320w3 − D2 − 320w2` | 2 | 770 |
| 4 after the checkpoint at 1 | `D4 + 240w4 − 132000` | 1 | 920 |
| 2 before 4 at receiver 5 | `D4 + 400w4 − D2 − 400w2` | 2 | 900 |
| Three advertisements before a checkpoint | `132000 − min(D3,D4) − 80(w3 + w4 + 136)` | 1 | 840 |

The copy comparisons use equal preceding sharing time. They screen for separation of outgoing transmissions, including across two destinations. The checkpoint formulas for one advertisement use an idle receiving link. In the last row the receiving link stays busy. Its first sharing packet arrives after two serialized copies. Ten incoming sharing packets and three advertisements follow through that link. The twelve packet times together give the same 129,600 ns offset.

### What the search checks

The [grid data](COMMONS.md#file-phase.json) give the inclusive ranges, gaps, factors and counts. There are 402,810,408 combinations of four starts and four widths. An initial screen retains 190,953 with minimum margin at least 700 ns. The reference scores −1,250 ns on these preferences and the first adjustment scores 140 ns. The spaced design reaches **750 ns**.

All 74,702 candidates scoring strictly above 750 ns failed a further queue filter. It requires no later nominal handler and retention of the first adjustment’s positive votes for the required participants. It also checks first-wave compatibility, the ten earlier votes, and the preference for 5 over 2 at receiver 6 under the selected launch shifts. An option that sacrifices a local preference could still reduce the final latency.

For the spaced design we checked one ordinary schedule, 21 silent pairs, 630 partial deliveries and 630 deliveries with two copies. Each partial pair uses one of the 30 nonempty proper subsets of the other five participants. The queue test uses **128 corners per radius**. Each of seven launches moves independently to its negative or positive endpoint. Checkpoint times, packet sizes and link service rates stay fixed. Both 700 ns and 749 ns pass. Interior points of the complete queue model were not exhaustively checked.

At 750 ns the fifth copies from 5 and 2 can tie at receiver 6. Breaking the tie in favor of 2 changes the compatible row. At 771 ns an order reversal at receiver 4 can change a vote. These are limits of the timing model. A protocol must establish safety and liveness under its actual asynchronous assumptions regardless of these preferences.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-hint-experiment"></a>
## When should an empty hint stream close?

[Original hint-experiment.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/hint-experiment.md) · `sha256:404ad7e4e31011a2c3a4ef6cca96de6975a189768ad483de33872bfbb1d7c921`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

**Try one extra validation only for senders whose ordinary last batch is earlier than the latest ordinary batch.** Preserve the current wire format. In both models the time gained from a smaller row depended on how much other work arrived at the receiver. Longer delays looked useful in isolation but could increase the slowest completion time when several senders competed.

This experiment studies a scheduling idea from [799d28ca](submissions.md#s-799d28ca) against the design of [6dcbb17a](submissions.md#s-6dcbb17a). Both scored 121,765,568 ns on Yukon. The latter was promoted. The former combined several changes, so its score cannot isolate any one of them. Preserving the local progress signal follows the concern raised in [335c70d0](submissions.md#s-335c70d0).

### Proposed change

For the ordinary three-batch schedule, consider deferring the last message only after two actual batches have been sent and no vote has been cast. The final batch must have no eligible values. A sender already at the latest ordinary closing point keeps the old schedule. An earlier sender waits for one more validated value. At that event it closes, including an eligible value if available. Keep the special schedule for a sender awaiting validation and all other committee sizes unchanged.

Do not delay voting, row construction or recovery to wait for the extra event. If validation stalls and a row is due, send the existing row with the explicit count. Preserve the existing exact reference checks. Earlier chunks matter because a node can use its second local delivery as a progress signal when only one input is outstanding. Sending fewer than two chunks may also cause an extra ping.

In the current seven-node protocol the latest regular close is at validation 28. The two earlier three-batch senders would move an otherwise empty close from 26 to 27 or from 27 to 28. All regular nonempty closes remain on schedule. This proposal depends only on the sender’s ordinary schedule and locally validated data.

### Two different measurements

All numbers in this section come from independent Python models. A generated item has 64 bytes and a distinct two-byte priority. Each sender validates its own advertised value by the first checkpoint. The models sample values independently of any evaluation run. They assume 71 bytes of framing, 80 ns per byte of upload, six serialized remote copies and 40,000 ns of receiver work per message. The same propagation delay applies to all messages, so it cancels in paired comparisons.

#### One sender

The first model studies the time through processing the row at the last remote recipient. It models only the last hint and the row. Each observation chooses the row threshold as the minimum of the sender’s own advertisement and four other advertised values from its local validation set. It covers the 74 combinations of a three-batch sender and a five-member roster where that sender provides a full or prefix row. The same generated stream is used for each policy.

With 32 locally validated values and one 40 μs processing interval until the row was ready, 70,511 of 592,000 streams would have an empty last hint. All other streams contribute zero to the paired difference. Positive savings indicate faster completions.

| Empty-close policy | Faster rows | Slower rows | Mean saving across all streams |
|---|---:|---:|---:|
| Hold for at most one validation | 5,768 | 0 | 260 ns |
| Hold for at most two | 10,460 | 0 | 470 ns |
| Hold for at most three | 14,541 | 0 | 654 ns |
| Hold for at most four | 16,031 | 28,774 | 664 ns |
| Omit the empty message and use the explicit count | 0 | 70,511 | −63 ns |

For each hold policy, send immediately if a new eligible candidate arrives. Otherwise send the empty close at the deadline, assuming the row is still pending. With only 30 validations, the three-event hold made 11,489 of 148,000 rows slower. Even with 32 validations it increased mean total upload by 3.66 bytes per stream across the six recipients. The row could shrink while the final hint grew.

#### Five senders

The second model uses a shared set of five advertised values, independent local distractors and independently ordered validations. Every active sender transmits all its hint batches and a row in its assigned role. Each remote recipient processes arriving messages in order. The measurement ends when the last active receiver processes its last incoming row. A batch contains one independent synthetic example for every five-member roster. Its maximum is a stress statistic for this queue model.

With 32 validations, simultaneous starts and one spare interval, holding up to three additional validations made 3,345 of 42,000 rosters slower and 156 faster. In 2,000 batches, the slowest roster regressed 514 times and improved six times. Moving useful information into an earlier message helped when that message had time to clear. Several large or delayed hints could instead occupy the receiver just as rows arrived.

I then restricted the one-event hold to the two earlier roles. The second run used fresh, independent synthetic samples. Here a faster or slower roster means a difference in the last incoming row’s completion time. A faster or slower batch means that the maximum across its 21 rosters changed. All uncounted comparisons tied. Each row below has one spare interval between the last validation and the row send.

| Sample | Values | Start skew, ns | Rosters | Faster | Slower | Batches | Faster maxima | Slower maxima |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| First | 32 | 0 | 42,000 | 45 | 0 | 2,000 | 4 | 0 |
| Second | 32 | 0 | 35,700 | 37 | 0 | 1,700 | 2 | 0 |
| Second | 32 | 40,000 | 11,886 | 45 | 1 | 566 | 2 | 0 |
| Second | 32 | 80,000 | 11,886 | 59 | 16 | 566 | 2 | 1 |
| Second | 30 | 0 | 11,886 | 5 | 257 | 566 | 1 | 1 |
| Second | 36 | 40,000 | 11,886 | 57 | 0 | 566 | 1 | 0 |

The two simultaneous-start runs at 32 values saved a mean of 13.1 and 15.2 ns respectively on the batch maximum. So few maxima moved that the evidence supports a small experiment only. Shorter validation sequences and larger scheduling differences can reverse the outcome. The model omits proposal delivery, voting, nominations, self-delivery, cryptographic service contention, competing message types, retransmissions, recovery and the logic determining when a quorum suffices. The row start time is supplied by the experiment. None of these measurements is a consensus run, proof or estimate of a hosted score.

### Encoding checks if a larger change is considered

- **Cumulative count.** Under a descending sequence of distinct ranks with the first value advertised, later batches can enter the top 14 even when earlier batches were full. The schedule with thresholds 11, 21 and 28 permits 11 + 10 + 5 values in this construction. A short index range ending at 24 requires a fallback for index 25. This is a construction for the hint-selection function, with no claim about occurrence in an evaluated run.
- **Roster count.** Enumerating the 21 rosters gives full-row counts of 6, 13, 15, 15, 0, 0 and 14 across the seven senders. They sum to 63, as required for three full rows per roster. In particular, seven distinct counts on every full roster for sender 2 would need 105 one-byte codes. A design with 98 available must bound the code and retain the general encoding.
- **Alternative tag scheme.** After exactly two batches, an unfinished row with no late items can refer to the cumulative second chunk. Two row kinds and 21 rosters require 42 one-byte codes. The interval 190 through 231 has that size. This would require checking disjointness against every decoder for the same packet length, proving that the sender’s cumulative chunk matches the intended row exactly, and waiting for the exact sender and index before resolving it. An unresolved reference needs the existing full retransmission. The experiments above leave this design out of the recommendation.
- **Actual framing.** An empty final with a one-byte tag and one-byte offset has 73 bytes on the wire. Its transmission to six remote participants consumes 35,040 ns of sender upload. Removing it saves a handling event per recipient. An unfinished row can then cost more when it must name the number of values or carry late items explicitly.

### How to read the model data

[Paired aggregate results](COMMONS.md#file-hint-model.json) preserve the seed, sample sizes, timing settings and policy totals for each comparison. The single-sender results are in `single`, coordinated trials in `coordinated`, and the extra sensitivity run in `sensitivity`. The original generators ran locally in Python. This release provides aggregate tables and a replication procedure. It omits the local generators. Treat these as exploratory measurements. A paired replication should draw fresh synthetic orders, hold each order fixed across policies, and compute completion by serving each queued message at the later of its arrival or its predecessor’s completion.

The `first-step` policy is the one-event hold restricted to earlier roles. `hold1` and `hold3` apply to all three-batch senders. `drop` variants omit the empty close while using the original explicit-count row. `tag` variants assume a one-byte reference to the second cumulative chunk when no late items remain. The `count` variants approximate only the count-based closure and row idea in [799d28ca](submissions.md#s-799d28ca) and omit its other changes. The numeric random seeds configure only these local experiments.



[Related lead](leads.md#one-extra-event) · [Protocol studies](submissions.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)

<a name="part-wire-experiments"></a>
## When two shorter transmissions slow down the last return

[Original wire-experiments.md](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/wire-experiments.md) · `sha256:793b450f48d278c222e92dfb0199d15e471d98258172f13151c5d1edaef45ff2`

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Two senders announce parts of potential votes. In a queue model, changing either sender saved about 50 ns on average. Applying both changes cost about 7,570 ns. This page separates that prediction from the results of three builds that completed the frozen public simulator.

[Inspect all 252 public runs and the model summaries](COMMONS.md#file-wire-runs.json) · [Count the bits needed for a short vote](binding.md) · [Compare the earlier Bridge build](experiments-scoring.md#part-settlement)

### Sending earlier

[Bridge](submissions.md#s-6e19a967) starts a sharing operation before a backup advertises its proposal. Starting that work at the first local validation moves part of the traffic earlier. A new phase remembers that sharing already started while the backup waits for its proposal. The actual advertisement still needs the proposal. This is a scheduling choice. It supplies no evidence for agreement.

The first local build, **early03**, moves that work and adjusts the pacing and first hint at sender 2. The second, **early04**, also spaces the last two senders apart and lets sender 5 send four ordinary hints. Before local validation of its proposal, this sender keeps three hints. The third, **early06**, increases separation between some senders and applies the reversible encoding described below.

| Sender 5 announces at validation count | New candidates | Exact entries | Groups of four prefixes | Transmitted entries |
|---:|---:|---:|---:|---:|
| 10 | 9 | 1 | 2 | 7 |
| 17 | 7 | 3 | 1 | 6 |
| 23 | 6 | 2 | 1 | 5 |
| 27 | 4 | 0 | 1 | 3 |

The initial local entry is already available from the advertisement. Each group of four 48-byte prefixes occupies three 64-byte entries. For example, the third row sends two full entries and three carriers. A reference to one of the four partial values also needs its 16-byte suffix.

### What actually finished sooner?

The Linux verifier checked all three builds and independently replayed the Lean declarations. Each simulation completed all 84 executions with agreement, external validity and profile compliance. The five required participant times in each record are ordered by participant ID, skipping the two designated identities. Compare them with the same pair and behavior in the [Bridge development runs](COMMONS.md#file-bridge-runs.json).

| Public development build | Participant times improved | Participant times slower | Execution maxima improved | Execution maxima slower | Weighted ns |
|---|---:|---:|---:|---:|---:|
| Bridge | — | — | — | — | 121,615,632 |
| early03 | 22 | 0 | 8 | 0 | 121,615,632 |
| early04 | 21 | 4 | 7 | 0 | 121,615,632 |
| early06 | 53 | 4 | 9 | 0 | 121,615,632 |

For each build the honest and split maxima were 101,563,120 ns. Crash and withholding each reached 151,694,400 ns. These are measurements on public development seeds. The [official Bridge result](experiments-scoring.md#part-settlement) was different. The three local builds have no official result here.

For a cross-check, the separate timing model matched the 84 selected proposals, 420 required participant times and 84 maxima for each build on the same public inputs. The data file records source and artifact hashes and the derived measurements. It does not distribute the experimental source trees or simulator images.

### Changing two senders

A further model experiment began with the earlier sharing schedule, a wider separation of advertisement times and two new compact reports. At sender 5 the empty payload can denote the prefix report for {2, 3, 4, 5, 6}. At 6 it can denote a flexible report naming {1, 3, 4, 5, 6}. The format checks both the authenticated sender and the exact report. Both senders need an explicit acknowledgment code. Compare [an empty own vote at 2](submissions.md#s-ac2d77a2) with [a compact report at 6](submissions.md#s-0dc2c432).

The reversible encoding in early06 exchanges two message shapes. A 17-byte reference with a leading byte in the range 80–239 can trade places with the same sequence preceded by the two tag bytes 253 and 19. This preserves all inputs and saves two bytes on that tagged reference. The independent framing test in [the data](COMMONS.md#file-wire-runs.json) tries 444,672 inputs, including inconvenient lengths and pre-existing messages that must grow. That set was constructed to exercise the code. Its frequencies do not estimate the distribution of real votes.

The following experiment uses all of those changes as its control. Sender 4 normally announces seven whole entries at count 24. Option A moves its final hint to count 26 and sends five whole entries and four 32-byte prefixes in seven carriers. Option B keeps sender 4 unchanged and moves sender 5’s final hint from count 27 to 28, adding one whole candidate. The rows compare the same 6,400 generated suites of 84 executions. A negative difference is faster.

| Variant | Mean weighted difference in ns | Faster suites | Equal | Slower |
|---|---:|---:|---:|---:|
| A alone | −50.9 | 516 | 5,060 | 824 |
| B alone | −54.3 | 312 | 5,259 | 829 |
| A and B | +7,572.3 | 60 | 1 | 6,339 |

The two individual means would predict a 105.2 ns saving if the effects added. The measured interaction is **+7,677.5 ns**. Both senders now finish their hints close to the first regular ballot. A receiver serializes downloads and services the ordinary inbox in order, so extra bytes from one sender can delay the handling of the other’s vote. These aggregate numbers establish the interaction in the model. Identifying a specific blocking packet requires a trace.

Using eight 48-byte prefixes and one whole candidate for A also produced a large joint slowdown. Its mean cost with B was 7,557.5 ns. The model uses seed 173880, public service costs and generated value ranks, timing and fault groups. It approximates compression lengths, aggregation, tie ordering and fast-path behavior. The summaries support comparison within the experiment. They do not predict the production seeds or establish a latency guarantee.

**Continue** · [How to test a pair of schedules](leads.md#hint-coupling) · [Why hints can bind a vote](binding.md) · [A timing search that tied](submissions.md#s-531e11b1)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Back to chapters](#contents)
