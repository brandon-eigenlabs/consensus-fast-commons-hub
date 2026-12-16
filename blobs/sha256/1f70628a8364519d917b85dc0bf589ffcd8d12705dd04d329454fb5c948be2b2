# Can a peer predict enough to save a reply?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

When could a guess [save a reply](priority.md)? First, hold a peer’s outgoing messages fixed and ask which hidden proposals could permit an early return. Then estimate how often at least one peer can identify the winning value. The first step links a successful guess to the reply the leader could skip. Without that link, a probability of guessing correctly tells us little about latency.

## What the replay must establish

For a fixed leader and peer, hold the other proposals, common setup and the peer’s private list and actions fixed. The same-leader replay premise says at most one assignment of the hidden proposal can let this leader return its own value without a response depending on remote openings from that peer. A response that reaches the leader through a relay still counts. The premise must cover changes to other peers’ private streams. If a different peer’s private information is needed to narrow the possible target, one selector per peer may be unjustified.

Compare [Banyan, definition 7.6 and addition 4](https://tik-old.ee.ethz.ch/file/2630cf3a7b5f0eafb2d7f4b36c3cb0e7/banyan.pdf#page=7). With seven replicas, two possible faults and p = 1, the proposer’s vote and five peer votes can meet its fast threshold. Under a shared rank assignment the top-ranked proposer sends an explicit fast vote. Other replicas can verify evidence that bears on competing proposals. For [Calm](submissions.md#s-28602efb) and [Triangle](submissions.md#s-3cefc635), identify which of those facts an observer could establish from the early report itself. Counting votes alone leaves the model difference unresolved.

## Where the threshold enters

[Cohen and Kaplan, §5](https://www.vldb.org/pvldb/vol1/1453884.pdf#page=5) condition on the threshold among competing ranks. For a predetermined set of eligible leaders, remove one prospective winner and let m denote the minimum among the rest. If the prospective winner has an independent uniform rank, its winning probability conditional on the rest equals m. Conditional on winning, that rank is uniform on [0,m]. The threshold for the actual winner is the second-smallest rank. With seven eligible leaders, the probability the runner-up exceeds m equals the chance that zero or one rank lies below m. This gives (1−m)⁶(1+6m) and density 42m(1−m)⁵. With just one eligible leader, m = 1.

An ordering can be entirely exchangeable while a numerical threshold has a different law from this one. For an arbitrary common continuous distribution, use its quantile scale. For a finite permutation sampled without replacement the conditional slot counts require a discrete calculation. A cutoff chosen after seeing local validations also needs a separate argument.

## Why 26 slots lead to an integral bound

The peer receives 31 slots. Grant it the five other remote proposals and their locations. In an auxiliary experiment replace the remaining 26 values by independent uniform ranks and hide one slot uniformly as the true target. Conditional on x in that slot, the other 25 are independent private alternatives. A selector may use all 26 positions, their order and local randomness. Draw an extra random permutation of their indices, run the selector, and undo the permutation on its chosen index. Conditional on the hidden rank x, this symmetrization preserves the probability of choosing the hidden slot. The uniform original hidden index is essential.

In [Border, Proposition 3.1](https://kylewoodward.com/blog-data/pdfs/references/border-econometrica-journal-of-the-econometric-society-1991A.pdf#page=4), the single item corresponds to permission to select at most one slot. If A has length a, the probability of a correct pick in A cannot exceed the probability that A contains a candidate divided by 26. For p(x) the chance of a hit given target x, integrate p over A to get the bound [1−(1−a)²⁶]/26. Only after this step should one condition the target on winning by restricting to [0,m] and dividing by m.

[Kleiner, Moldovanu and Strack, Theorem 3](https://www.econometricsociety.org/publications/econometrica/2021/07/01/extreme-points-and-majorization-economic-applications/file/ecta200309.pdf#page=9) give the comparison curve s²⁵ for one valuable item among 26 bidders. Reverse the rank axis, s = 1−x. For an arbitrary selector, apply Border’s set inequality to the ranks with the largest hit probabilities. This yields the same comparison to (1−x)²⁵ without assuming the selector is monotone. This step concerns one peer at a time. A product of six reordered functions can differ from the product in the original coordinates.

<a name="orders"></a>
## Shared versus opposite priority orders

[Bavarian and coauthors, Lemma 2.2](https://people.csail.mit.edu/rivest/pubs/BGHKX20.pdf#page=4) use the other player’s output probabilities to choose a best response when both want to agree. Here, conditional on the target x and the setup, independent peers obtain private lists. The chance of at least one hit can benefit from their successful guesses covering different ranks.

For one eligible leader, after the five known proposals have been removed, let a low-order peer select the minimum in its list of 26. Given a true rank x it hits with probability (1−x)²⁵. A high-order peer picks the maximum, succeeding with probability x²⁵. Both have overall probability 1/26. Two low-order peers hit together with probability 1/51. With opposite orders the joint probability is 1 divided by 51 times the binomial coefficient C(50,25), with the whole product in the denominator. This explains the large change in coverage in `orders.py`.

| Low-order peers | High-order peers | Expected hits | Probability of at least one hit |
| ---: | ---: | ---: | ---: |
| 2 | 0 | 2/26 | 5.73% |
| 1 | 1 | 2/26 | 7.69% |
| 6 | 0 | 6/26 | 9.23% |
| 3 | 3 | 6/26 | 13.94% |

These are exact-model examples of prediction coverage. The extra proposal identities the selector receives might be unavailable at decision time. None of these hits authorizes a protocol return by itself.

## What the sharper estimate adds

The [conditional calculation](clipped.md) combines the integral bound with a convex function equal to a scaled negative logarithm below a chosen threshold and linear above it. It compares the product of six miss probabilities before applying the integral comparison separately to each peer. For all six required hits, the geometric mean inequality gives a separate sixth-power estimate. The resulting upper bound on expected positive savings in the weighted honest-behaving contribution is **under 400 ns** using the original timing allowance. The bound is conditional on the replay and independence premises, including independent runs with a common distribution across exempt pairs. The earlier fixed-suite scores and other scenario classes remain outside this calculation.

<a name="repeat"></a>
## Reproduce the comparison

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
