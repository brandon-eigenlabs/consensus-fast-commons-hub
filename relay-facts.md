# What if different relays checked different facts?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

An honest receiver 2 has committed to x after voting for y. It has compact acknowledgments from 3, 4 and 5. Suppose a slower receiver could still produce five state disclosures that rule out a quorum of commitments to x. Which acknowledger can the proof rely on?

This is a counting exercise. It uses only the following facts from the seven-participant example.

* There are at most two Byzantine participants. Participant 2 is honest.
* Every honest acknowledger among 3, 4 and 5 has committed to x. This follows from the authenticated acknowledgments and agreement on the value of honest commitments.
* An honest participant committed to x cannot supply a disclosure against x. The disclosures are full states from distinct senders.

<a name="three"></a>
## Three possible witnesses

Write D for the five senders of the contrary disclosures. Participant 2 and every honest acknowledger lie outside D. With just two slots outside D, exactly one acknowledger is honest. The other two are the entire fault set.

| Faults | D | Honest acknowledger |
| --- | --- | --- |
| 3, 4 | 0, 1, 3, 4, 6 | 5 |
| 3, 5 | 0, 1, 3, 5, 6 | 4 |
| 4, 5 | 0, 1, 4, 5, 6 | 3 |

Participants 0 and 1 are honest **under this hypothesis**. Seeing three acknowledgments alone leaves their honesty open. A proof can use a different honest acknowledger in each row. The fast receiver may never see D.

<a name="both"></a>
## Two observations

In the switch rule a qualifying honest acknowledger has received both of the following.

* **A** is an explicit positive vote for x from 0.
* **B** is a mark or a deferred endorsement from 1.

The explicit votes and marks used to qualify the acknowledgers are a separate requirement. Relating B to x also uses the primary’s advertisement and the rules binding honest marks to that advertisement.

Give each acknowledger one of four obligations. It must check neither fact, only A, only B, or both before confirming. Assume no other source establishes either fact. An honest confirmer establishes each fact it was required to check. A faulty one can confirm without checking anything.

There are 64 assignments. To guarantee a genuine observation of **each fact** in every row, all three acknowledgers must check both. For example, requiring only A from participant 3 fails to guarantee B in the last row. If one particular D were given in advance, the sole honest acknowledger in that row could check both. That leaves 16 choices for the other two. This explains how relying on another receiver’s later information can make an early test look cheaper than it is.

<a name="different"></a>
## When two honest witnesses may differ

Now vary only the counting assumptions. Use 3f + 1 participants, at most f faults, one honest committer and 2f − 1 other confirmers. Take f ≥ 2. Suppose 2f + 1 distinct senders disclose states against x. There are f places outside that set. The committer needs one place and at least f − 1 confirmers are honest. Thus exactly f − 1 confirmers are honest and all f faults are among the confirmers. Every choice of those f faults is consistent with these counts.

An obligation must be assigned to at least f + 1 confirmers to guarantee some honest checker. With f or fewer, the fault set can contain everyone assigned that obligation. For **one honest source with both facts**, at least f + 1 confirmers must each check both.

| Fault limit | Confirmers | Assignments | Each fact has an honest witness | One honest witness has both |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 3 | 64 | 1 | 1 |
| 3 | 5 | 1,024 | 36 | 16 |
| 4 | 7 | 16,384 | 841 | 211 |

For f = 3, let 3, 4, 5 and 6 check A. Let 3, 4, 5 and 7 check B. If 3, 4 and 5 are faulty, honest 6 supplies A and honest 7 supplies B. No honest participant is required to check both. Combining evidence from those two participants would need a proof that the facts agree on all shared parameters, including the proposal.

The counts measure only what the listed obligations imply in this model. Extra evidence could exclude a row of the table. The calculation neither establishes that these histories occur in a protocol nor extends the seven-participant return rule to other committee sizes.

## Try the relay exercise

[Change who replies and what each sender must check](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/023/#relay). Participant 2 has already switched from its vote for y to a commitment to x. Keep the four marked x votes fixed. Only the compact acknowledgments and the conditions for sending them change.

1. **Two replies.** Participants 3 and 4 could both be faulty. A rule requiring both checks at each sender still gives 2 no honest witness.
2. **Reset.** Now 5 also replies. At least one of the three is honest. Imagine a slower participant collecting five state reports without a commitment to x. The reports must omit 2 and that honest responder. Check which responder is missing from each set of five reports.
3. **Skip a check.** Let 3 reply without checking 1’s signal. When 4 and 5 are faulty, only 3 is an honest responder. Both checks still apply at 4 and 5, but neither sender has to obey them.
4. **Four replies.** At least two responders are honest. Together with 2 they occupy three places, so the five reports cannot exist. Now drop the check on 0 at sender 3 and the check on 1 at sender 6. Each message still has an honest witness, yet a single honest witness for both is no longer guaranteed. If 4 and 5 are faulty, 3 must check 1’s signal and 6 must check 0’s vote. Neither has to check both.

The switcher need never learn which responder was honest. In the three-reply example the proof can choose a different witness in each row.

<a name="repeat"></a>
## Reproduce the counts

Run `python3 -B relay_facts.py` with Python 3.10 or later. Compare the output with [the enumerated cases](relay-facts.json). For each fault limit the script enumerates possible honest sets and tests all assignments against each set. It also checks the counts independently using binomial coefficients.

Save the following block as `relay_facts.py`.

~~~python
"""Count ways to guarantee two observations across unknown honest relays.
Only the evidence assumptions in relay-facts.md are modeled. Python 3.10+.
"""
from itertools import combinations
from math import comb
import json

def subsets(s, n):
    return (frozenset(t) for t in combinations(sorted(s), n))

def survivor_sets(f):
    # k already committed to x. All honest relays committed to x.
    # A contrary disclosure set omits these honest committers.
    members = frozenset(range(3*f+1))
    k = 2
    relays = frozenset(range(3, 3 + 2*f-1))
    assert len(relays) == 2*f-1 and relays <= members - {k, 0, 1}
    results = []
    for r in range(f+1):
        for faults in subsets(members - {k}, r):
            honest = relays - faults
            eligible = members - {k} - honest
            for disclosures in subsets(eligible, 2*f+1):
                assert len(faults) == f and faults <= relays
                assert len(honest) == f-1
                assert (disclosures & relays) == faults
                assert relays - disclosures == honest
                results.append((faults, disclosures, honest))
    assert len(results) == comb(2*f-1, f)
    assert len({d for _, d, _ in results}) == len(results)
    assert {h for _, _, h in results} == set(subsets(relays, f-1))
    return relays, results

def check(f):
    relays, possibilities = survivor_sets(f)
    c = len(relays)
    words = list(range(1 << c))
    def bits(ids):
        return sum(1 << i for i, member in enumerate(sorted(relays)) if member in ids)
    survivors = [bits(h) for _, _, h in possibilities]
    assert all(any((1 << i) & h == 0 for h in survivors) for i in range(c))
    hits = [all(mask & h for h in survivors) for mask in words]
    assert all(hits[mask] == (mask.bit_count() > f) for mask in words)
    separate = joint = given_disclosures = 0
    for a in words:
        for b in words:
            # a and b mark relays required to check observation A and B.
            each = all((a & h) and (b & h) for h in survivors)
            both = all((a & b & h) for h in survivors)
            assert each == (hits[a] and hits[b]) and both == hits[a & b]
            separate += each
            joint += both
            given_disclosures += bool(a & survivors[0] & b)
    assert separate == sum(comb(c,t) for t in range(f+1,c+1))**2
    assert joint == sum(comb(c,t) * 3**(c-t) for t in range(f+1,c+1))
    assert given_disclosures == (4**(f-1) - 3**(f-1))*4**f
    return dict(fault_limit=f, members=3*f+1, relays=c,
                possible_honest_sets=len(survivors), assignments=4**c,
                each_fact=separate, one_source=joint,
                one_source_given_one_fixed_disclosure_set=given_disclosures)

if __name__ == '__main__':
    relays, cases = survivor_sets(2)
    seven = [dict(faults=sorted(faults), disclosures=sorted(d), honest=sorted(h))
             for faults, d, h in cases]
    assert len(seven) == 3
    # At f=3, one truthful witness can be left for each fact, yet none for both.
    a, b = {3,4,5,6}, {3,4,5,7}
    relays, cases = survivor_sets(3)
    assert all(h & a and h & b for _, _, h in cases)
    assert any(not h & a & b for _, _, h in cases)
    print(json.dumps(dict(seven=seven, counts=[check(f) for f in (2,3,4)]), indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
