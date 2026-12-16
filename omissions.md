# What can a silent peer change?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose 2 heard marked votes from 3, 4 and 5, but 6 is silent. Can 2 stop waiting? It matters whether 2 is missing an acknowledgment, a vote needed to make its own commitment, or the value behind 1’s symbol.

Use seven fixed identities, at most two Byzantine faults and authenticated immediate senders. Honest participants have one immutable initial vote or a mutually exclusive report called a row. A marked positive for x requires seeing 0 advertise x. An honest 0 advertises one value. Sender 1’s symbol means it voted for the primary value it saw. The symbol alone hides that value. Write `345` for the set containing 3, 4 and 5.

<a name="coverage"></a>
## A missing acknowledgment

Assume honest k already committed x. It has three acknowledgers C, each distinct from k. Every honest acknowledger is irrevocably committed and honest commitments agree. Could five terminal disclosures exclude every known honest commitment to x?

There are just two places outside the five disclosures. One must hold k. At least one acknowledger is honest and needs the other place. **Both faults must therefore be in C**, and every participant outside C and k is honest under this hypothesis.

For each of those three outsiders it suffices that k saw its actual x vote or all three acknowledgers attest to seeing it. This works for any omitted identities. In the second case the sole honest acknowledger supplies the fact. If k is 2 and C is `345`, the outsiders are `016`. Let 3 and 4 be faulty. They could both claim 6 voted x when 6 actually voted y. The five disclosures `01346` can omit 2 and 5. A genuine raw y vote at 6 plus the two faults could now meet a threshold of three.

This is a gap in the evidence. To exclude conflicting raw support even with full coverage, count an old vote or row only alongside a full no-commit disclosure. Otherwise k’s own earlier y could leak into recovery after its switch. The ordinary commitment, validation and correction arguments remain necessary.

<a name="marks"></a>
## A missing marked vote

Now 2 has an unmarked positive for the y it advertised. Three others in `3456` mark x, with x different from y. Can 2 switch immediately?

With faulty 3 and 4, let `345` show x to 2 while `12346` supply five positives for y to another observer. Genuine 5 can have marked x after 0 advertised x. This evidence admits two commitments if the ordinary group can count 2’s old positive.

One possible repair applies whenever an ordinary five-member group contains 1 and counts a positive from 2. Require a mark at 2 or an authenticated advertisement from 2 different from the candidate. This blocks 2’s old y.

* An ordinary group containing an honest 0 must match its advertisement. At least one of the three marks is honest, fixing x.
* Otherwise a rival group containing both 1 and 2 fails the new check. Honest 2 cannot supply a row.
* If 0 is honest but absent, any remaining rival contains all three marks. If 0 is faulty, it contains at least two. Either way an honest shared marked voter excludes the rival.

With only two marks both could be faulty. Group `23456` could still supply y, avoiding the check at 1. The repair above compares the new switch with ordinary groups only. Returning still requires independent acknowledgment and recovery evidence.

<a name="group"></a>
## A missing value behind the symbol

There is a narrow way to avoid the [mixed-group counterexample](tentative.md). Require **every** acknowledgment counted toward a return to use the exact five signers as its supporting set. An early group S uses 0’s advertisement and vote for x, 1’s symbol and three marked positives for x. The receiver still checks 1’s explicit x. A rival group R for a different value must conflict on every common source except possibly 1. This requires matching advertisements for 0 and forbids reusing a marked vote as a row or unmarked exception.

Take five terminal histories T that fit together as honest histories. Every observation of a member of T must agree with that member’s frozen record. Consider two explanations with different values and possibly different fault sets F and G. Each explanation requires every surviving signer in T to disclose its acknowledgment and witnesses. Write X = (S ∩ T) ∖ F and Y = (R ∩ T) ∖ G. Both are nonempty and disjoint.

The two groups share at least three sources. Thus at least two incompatible sources must be outside T. They exhaust those two places, 1 is shared inside T and S ∪ R covers everyone. If any Y signer is honest under F, it and an X signer expose both hidden faults. Then X has at least three members, one honest under G. The reverse argument forces the same two faults under G, putting 1 in both X and Y. Otherwise Y ⊆ F and by symmetry X ⊆ G. That puts all of T in F ∪ G, which has room for only four.

This excludes conflicting explanations under the exact-group condition. A protocol allowing mixed groups needs additional evidence.

<a name="timing"></a>
## Is the saved wait visible?

In a local model with fixed opening queues, each synthetic suite compared weighted maxima over four scenarios and all 21 fault pairs. Negative changes mean faster completion.

| Change | Suites | Mean change from the stated control |
| --- | ---: | ---: |
| Three commitment relays at a switch | 1,200 | −35.31 ns from five acknowledgments |
| Arbitrary outsider coverage with free metadata | Same 1,200 | −36.35 ns from five acknowledgments |
| Allow 2 to switch after three marks | 600 | 0 ns from the relay model |

The second estimate assumes the receiver has processed all directly delivered positives by the decision test. The last driver counted 24 activations across its synthetic and public inputs. No suite maximum changed. These are exploratory estimates from a fast-path model. They do not price full recovery or establish a score improvement. The exact-group proposal has no timing result here.

<a name="repeat"></a>
## Reproduce the counts

Run `python3 -B omissions.py` with Python 3.10 or later and compare with [the counts](omissions.json). The standalone checker below examines 64,680 disclosure cases, 1,848 ordinary-group comparisons and 50,460 pairs of possible fault assignments after eliminating incompatible sources inside T. It checks the set arguments only. Protocol reachability, validation, safety and liveness need separate proofs.

~~~python
"""Reproduce the role counts for 'What can a silent peer change?'.

Use Python 3.10 or later with assertions enabled. No network or inputs.
The checks enumerate sets under stated evidence assumptions. They do
not model packet delivery, Byzantine strategies or state transitions.
"""
from collections import Counter
from itertools import combinations, product
import json


def choose(pool, n):
    return tuple(frozenset(c) for c in combinations(sorted(pool), n))


IDS = frozenset(range(7))
GROUPS = choose(IDS, 5)
FAULTS = tuple(f for size in range(3) for f in choose(IDS, size))


def outside_votes():
    """A contrary disclosure set excludes all known honest commitments."""
    counts = Counter()
    for k in sorted(IDS):
        for c, f, d in product(choose(IDS - {k}, 3), FAULTS, GROUPS):
            if k in f:
                continue
            counts["disclosure_cases"] += 1
            if d & ((c | {k}) - f):
                continue
            counts["possible_contrary_sets"] += 1
            e = IDS - c - {k}
            assert f <= c and len(f) == 2
            assert e <= d - f
            # Any missing direct observation can be supplied by the
            # sole genuine relay if all three were required to see it.
            for size in range(4):
                for direct in choose(e, size):
                    reported = e - direct if c - f else frozenset()
                    assert direct | reported == e
                    counts["direct_or_relayed_patterns"] += 1
    assert counts["possible_contrary_sets"] == 7 * 20 * 3
    return dict(sorted(counts.items()))


def three_marks():
    """An opposing ordinary certificate either binds x or is blocked."""
    counts = Counter()
    for a, f, r in product(choose(IDS - {0, 1, 2}, 3), FAULTS, GROUPS):
        if 2 in f:
            continue
        counts["ordinary_comparisons"] += 1
        assert a - f
        if 0 in r - f:
            counts["honest_primary_binds"] += 1
        elif {1, 2} <= r:
            counts["new_guard_applies"] += 1
        else:
            assert (a & r) - f
            counts["shared_honest_mark"] += 1
    # Remove the new guard and an opposing group has no honest
    # overlap with the three marks. Remove a mark and even a group
    # omitting 1 can have no honest overlap with the two remaining.
    f = frozenset({3, 4})
    for a, r in (({3, 4, 5}, {1, 2, 3, 4, 6}), ({3, 4}, {2, 3, 4, 5, 6})):
        assert 0 not in r and not (a & r) - f
        if len(a) == 2:
            assert 1 not in r
    return dict(sorted(counts.items()))


def exact_groups():
    """One early group and one rival, each using its exact signers."""
    early = [s for s in GROUPS if {0, 1} <= s]
    counts = Counter(compatible_disagreements=0)
    for s, r, t in product(early, GROUPS, GROUPS):
        counts["support_and_cut_triples"] += 1
        hidden = IDS - t
        incompatible = (s & r) - {1}
        assert len(incompatible) >= 2
        if incompatible & t:
            continue
        assert incompatible == hidden and s | r == IDS
        for fx, fy in product(FAULTS, repeat=2):
            counts["paired_assignments"] += 1
            x, y = (s & t) - fx, (r & t) - fy
            assert x and y
            if x & y:
                continue  # A permanent record cannot contain both.
            if y - fx and not hidden <= fx:
                continue  # A genuine rival witness exposes both faults.
            if x - fy and not hidden <= fy:
                continue
            counts["compatible_disagreements"] += 1
    assert counts["paired_assignments"] == 60 * 29 * 29
    assert counts["compatible_disagreements"] == 0
    return dict(sorted(counts.items()))


if __name__ == "__main__":
    print(json.dumps({
        "outside_votes": outside_votes(),
        "three_marks": three_marks(),
        "exact_groups": exact_groups(),
    }, indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
