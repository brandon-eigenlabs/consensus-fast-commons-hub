# A stronger bound on predicting the winning value

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Keep the [sampling assumptions](priority.md#sampling) of the early reply calculation, including its same-leader replay premise, its independent sampling model and its timing allowances. Define a hit as choosing the true slot. Skipping a peer requires a hit, and a hit alone need never suffice. The result bounds potential savings in the weighted honest-behaving scenario. Neither the replay premise nor any experimental score follows from this calculation.

## Control the cost of nearly certain hits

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

## Average over the runner-up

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

## Exact arithmetic

At each μ use m = μ and choose any a in (0,m/6). The script chooses a = m³/(6m² + m + 1/2 + 1/(4000m³)), rounded down to a multiple of 10⁻¹⁵. Set u = (1−a)²⁵, v = (1−m)²⁵, θ = 1−u and b = m−6a. On [0,a], W(g) is linear in g. On [a,m], expand the negative logarithm in powers of g and integrate term by term. This gives

```text
H(m,θ) =
    6(a − [1−(1−a)²⁶]/26)
  + θ { b + ∑ᵣ≥₁ [(b−6(1−a)/(25r+1))uʳ + 6(1−m)vʳ/(25r+1)]/r }.
```

Whenever b(25(R+1)+1) ≥ 6(1−a), every term after R is nonnegative. Otherwise the script credits the bin with zero. For the retained terms it rounds powers down if their coefficients are positive and up if negative, then rounds each summand down. The lower bounds propagate through the same product and timing allowances as the original calculation. The resulting decimal output is for display. All comparisons use fractions.

**Result.** With 64 bins and R = 128, the per-run probability of missing all six predictions exceeds 23.658%. Applying the 21 independent runs and the seven-participant omission weights gives a suite probability under 2.05% for skipping at least one reply at every required winner. The expected positive saving is under 1,000 ns, hence under 400 ns at 40% weight. These are upper estimates under the stated model.

<a name="repeat"></a>
## Reproduce the estimate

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
