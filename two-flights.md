# Can one receiver finish in two flights when two peers are silent?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A participant can hear four replies from peers who each saw **all seven** proposals. What if the four replies agree on the proposal of a sender the participant never heard from? Can the participant safely return before anyone answers those replies?

There is a conditional obstruction even when only this participant must return quickly. Under a first-flight replay assumption, the fast answer must already be determined by the initial histories of five other participants. We can leave **any proposed source of the answer** outside those five. This makes a two-flight return very restrictive on fresh, independently varying inputs.

The [earlier argument](two-waves.md) compares two runs of one five-member clique. Here the other four honest participants can hear both withholding senders and pass on whatever they observed. They need never return quickly themselves. The extension uses the receiver who heard no reply from the withholding pair. Such a receiver exists in every withheld target set in the [profile](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/performance-evaluation.md#required-scenarios).

<a name="example"></a>
## A worked example

In two reference histories P and Q, senders 0 and 1 withhold from 6 alone. The other four participants see both openings. Suppose 0 proposes x in P and y in Q. Participant 6 validates x in P and y in Q. It receives replies from 2, 3, 4 and 5. These can include reports of everything the sender learned from 0 and 1, as well as local validation data, hashes and conditional endorsements. Suppose 6 could return x in P and y in Q using those two flights.

Hold the independent initial histories of 1 through 5 fixed. They know only their own proposals and local setup at this point. Their later validation lists may differ. Construct the following three executions.

| Execution | Fixed Byzantine pair | What the honest participants see |
| --- | --- | --- |
| M | 0 and 6 | Give 2 and 3 their P openings and later local inputs through their required replies. Give 4 and 5 the corresponding Q history. Honest 1 can supply its initial opening to both groups. Deliver nothing from 0 or 6 to 1. |
| X | 4 and 5 | Give honest 6 its P history. Actual 2 and 3 supply their P replies. Faulty 4 and 5 supply P replies to 6 but replay M to 1, 2 and 3. |
| Y | 2 and 3 | Give honest 6 its Q history. Actual 4 and 5 supply their Q replies. Faulty 2 and 3 supply Q replies to 6 but replay M to 1, 4 and 5. |

In M, faulty 0 and 6 supply the desired opening to each group and stop. Continue fairly among the five honest participants, including the required validation propagation. Choose a finite supported prefix in which 1 returns v. The liveness premise below is precisely what supplies this prefix.

In X, 0 and 6 are both honest. Their initial messages are consistent with what 2 and 3 saw in M. Delay later messages from 0 and 6 into the replayed group through 1’s chosen return. Delay all traffic from 0 and 1 to 6 until 6 has its P return. This is possible because nobody needed a reply from 1 to supply a reply to 6. Honest 1 still returns v, forcing x = v. In Y the same argument gives y = v. Thus x = y.

The change of faults occurs **between** executions. The agreement test in X or Y always compares two honest participants under one fixed fault assignment. The middle value can be unrelated to anyone’s first input. It matters only that the history determining 1’s return is reproducible.

<a name="condition"></a>
## The general condition

Let k be the fast receiver. Choose a peer z whose contribution through k’s return consists only of its independent initial actions. No later act from z can be needed, even indirectly. Choose any other peer h. Compare two successful histories with the same initial behavior at the five participants outside {k, h}, including z. Subject to the replay conditions below, **k’s two answers must agree**.

1. Set the middle faults to {k, h}. Split the four identities outside {k, h, z} into two pairs A and B.
2. Let A supply first-history replies in the middle, and B supply second-history replies. Only the openings of k and h may differ. No responder needs a reply from any other responder to supply its own reply. The witness z can send its common initial messages before hearing either opening. If a participant was absent entirely, its extra deliveries can be delayed.
3. Continue to a supported honest return at z after the two middle faults stop. In the first comparison execution make B faulty. Replay the middle to A and z. In the second make A faulty and replay the middle to B and z. The genuine k and h can use their own reference histories. Any reply h must supply can depend on all first-flight packets but cannot require someone else’s reply. The two agreements force equal answers.

The construction works for `n = 3f + 1` and `f ≥ 2` under the same replay conditions. Put k and h in a set of f middle faults that excludes z. Split the other 2f participants outside the faults and z into two teams of f. The corresponding comparison faults are the opposite team.

<a name="panel"></a>
## Which value could still work?

Call j the owner of a candidate proposal. Whenever two peers are silent to k, choose z to be a silent peer different from j. For j different from k take h = j. For j = k choose any h different from k and z. Now the five fixed initials exclude the candidate owner. This works even when j is itself silent. If a candidate is instead one of k’s private validations, its assignment can also change while the same five initials stay fixed.

Here is a finite way to quantify the restriction.

* Pick one candidate position. Compare r possible assignments of distinct values to this position, varying the associated later validations as needed. Hold the five common opening scripts fixed. Require the replay conditions for each pair of successful assignments. At most **one** assignment can let k return in two flights **and** return the value in that position.
* For an input model where each position admits such a panel and the observed index is uniform conditional on the whole panel, the probability of such a return for that position is at most `1/r`. One can generate a separate exchangeable panel for each position, with the same marginal law for the observed execution. No independence between the success events is needed.
* If the seven proposals and k’s 25 private values are all it validates early, a union bound gives `32/r` for a two-flight return by that receiver. If all honest participants must also finish before private validations spread and the private values are disjoint, only seven common values are possible. The bound becomes `7/r`. For r = 65,536 this last fraction is below 0.011%. One may fix any hidden receiver before sampling the values.

The panel is a mathematical assumption. It is neither an estimate from a fixed workload nor an assumption needed for the equality argument. The equality still permits unusually correlated openings, or a fixed candidate which happens to be validated. A successful shortcut is not impossible on every input.

<a name="boundary"></a>
## The boundary with one missing peer

If z is the only peer that provides no second flight, changing z’s own initial proposal breaks the comparison. The witness must be honest with the same initial state in both executions. Thus the one untested source is precisely **z’s own proposal**. Every other proposal source is covered.

There is a concrete reason to preserve this exception. A designated origin may cast an irrevocable validated vote for its own value in its opening. Everyone else can respond with a positive vote after validating that opening. An observer with its own vote, the origin’s initial vote and all five remaining votes has ordinary seven-member unanimity. It never needed a second transmission from the origin. This uses a binding initial vote and the original unanimity recovery rule. It says nothing about a bare advertisement, a missing origin whose opening was never received, or the case with two missing peers.

<a name="scope"></a>
## Replay assumptions and limits

* A first-flight action depends only on the sender’s independent initial history. Every reply needed at k can use that sender’s later local inputs and any first-flight messages. It cannot depend on another participant’s reply. Count all required contributions, including hints and relayed evidence. A report sent after receiving new validations is not automatically an independent opening.
* Under the profile’s 50 ms propagation and 50.0216 ms additional input batch, a communication chain reaching a return strictly before 150 ms has at most two transfers. The earlier transfer of any two-transfer chain was sent before 50 ms. In particular a validation hint sent after the batch cannot be relayed onward by a peer before that cutoff. This is a timing observation about the published model, separate from the agreement comparison.
* The relevant opening bytes and supported local choices must be reproducible. A designated withholder’s early messages must be producible by an honest sender with suitably delayed deliveries. This is the case contemplated by the example, where it follows the protocol and the network suppresses delivery to 6. Authentication binds the sender of a message. It gives no transferable proof that an earlier message reached another recipient. Broadcast deliveries can be delayed independently for a finite safety prefix. Faulty participants imitate only themselves. If a protocol forces incompatible certified first-wave facts, the comparison needs a new argument.
* The [model checks](wave-assumptions.md) discuss oracle compatibility, finite digest assignments, validation propagation, independent schedules and fair continuation. Each comparison needs compatible assignments only on its own finite requests, subject to the oracle limits. No global injective hash on arbitrary strings is assumed. No secret-sharing delivery or revealed secret is needed in the two flights. A replay with a fresh oracle observation would require a separate check.
* A supported middle prefix must admit an extension satisfying the formal fairness and validation conditions. With error below one, probabilistic termination then supplies some finite supported return at z. The later disclosures, acknowledgments and recovery behavior can be arbitrary. Only their finite replay at the indicated honest overlap is required. No particular deadline for the middle return is used.
* The proof is conditional. It does not establish a simulator refinement, construct a Lean segmented trace, or prove an exact number of final acknowledgments. The same reasoning leaves a receiver that actually gets all six peer responses free to finish early, even in a run where someone else is a withholding target.

<a name="repeat"></a>
## Reproduction and implications

Run `python3 -B two_flights.py` and compare its output with [the recorded output](COMMONS.md#file-two-flights.json). For seven participants the script checks all 21 crash pairs and 630 nonempty proper withholding audiences over those pairs. It considers each hidden receiver, both choices of a silent witness, each distinct partner and all six ordered splits of the four remaining identities. This yields 100,800 first- and second-flight dependency checks. It also enumerates the boundary by missing count, including the exceptional case where the missing sender owns the proposal. These are finite combinatorial checks. They never generate a benchmark run.

The operational distinction appears in [early-vote candidates](index.md#s-b94e35c4). A fully informed receiver can finish while a target waits. [Group decisions](index.md#s-82c90169) add the third exchange. [Symbol](index.md#s-505094bd), [Strict](index.md#s-36d15460), [Triangle](index.md#s-3cefc635) and [Witness](index.md#s-4629e43b) change what a response can encode or how it contributes to a group. None of those changes alone removes a missing sender’s causal role. For a common improvement with two silent peers, a more promising target is [which third-flight dependencies can be shortened](experiments-recovery.md#part-relay-floor) or how quickly they reach the last required participant.

Compare this test with [recovery from five reports](counts.md#absent). That test asks which earlier votes are still possible. This one asks which histories different honest participants could see. Neither calculation constructs a full execution by itself.

### Enumerate the partitions

Save the following code as `two_flights.py`.


~~~python
"""Enumerate the roles and check first- and second-flight dependencies.

Run python3 -B two_flights.py with assertions enabled. The outputs are
finite structural checks, not simulated executions or a liveness proof.
"""
from collections import Counter
from itertools import combinations
from math import comb
import json

N = frozenset(range(7))


def subsets(S, n):
    return (frozenset(t) for t in combinations(sorted(S), n))


def roles(k, z, h):
    """k returns early, z never owes k a reply, h may change with k."""
    if len({k, z, h}) != 3:
        return
    D = frozenset({k, h})
    R = N - D - {z}
    for A in subsets(R, 2):
        B = R - A
        yield D, A, B


def reference(side, F, hidden, k, D):
    """Include all permitted opening dependencies even for a withholding origin.

    An initial action exists locally even if its delivery is postponed.
    In the crash case no response needs a crashed origin's opening.
    """
    initial = {i: (i, side if i in D else 'common') for i in N}
    opening = {i: tuple(initial[j] for j in sorted(N-F if i in hidden else N)) for i in N}
    # Distinct later histories on the two sides make overlap errors visible.
    reply = {i: (i, opening[i], side + ' late input') for i in N}
    needed = N - F - {k}
    return initial, opening, reply, needed


def check_case(k, z, D, A, B, P, Q):
    assert (len(D), len(A), len(B)) == (2, 2, 2)
    assert D | A | B | {z} == N and k in D
    assert z not in P[3] | Q[3] and len(P[3]) == len(Q[3]) == 4
    middle = N - D
    # M's honest senders use compatible initial scripts. z sees neither
    # hidden opening. z needs no second-flight script before the continuation.
    assert all(P[0][i] == Q[0][i] for i in middle)
    common = {i:P[0][i] for i in middle}
    second = {}
    for team, ref in ((A, P), (B, Q)):
        for i in team & ref[3]:
            # M's faults in D supply the branch's first flight in their names.
            assert all(tag[0] in D or common[tag[0]] == tag for tag in ref[1][i])
            second[i] = ref[2][i]
    for ref, team, faults in ((P, A, B), (Q, B, A)):
        first, opening, reply, needed = ref
        honest = N - faults
        assert D <= honest and honest & middle == team | {z}
        # All deliveries from D to the honest overlap through its prescribed
        # prefix are branch-compatible. No required opening from D goes to z.
        for i in team & needed:
            assert second[i] == reply[i]
            for tag in second[i][1]:
                if tag[0] in D:
                    assert first[tag[0]] == tag
        # Genuine responders in D may need every initial script to produce
        # their second flight. They never need a second flight to do so.
        for i in (D & needed) | {k}:
            for tag in opening[i]:
                j = tag[0]
                if j not in faults:
                    assert (first[j] if j in D else common[j]) == tag
        # k's entire response set has a sender. Only a Byzantine sender may
        # present a different second flight to k and the overlap.
        for i in needed:
            if i in faults or i in D:
                continue
            assert i != z and second[i] == reply[i]
    # No check of post-prefix behavior is implicit here. A supported fair
    # extension, delayed additional sends and compatible oracles are premises.


def main():
    counts = Counter()
    for F in subsets(N, 2):
        active = N - F
        for size in range(1, 6):
            kind = 'crash' if size == 5 else 'withhold'
            for hidden in subsets(active, size):
                counts[kind + '_audiences'] += 1
                for k in hidden:
                    counts[kind + '_observer_choices'] += 1
                    owners = set()
                    for z in F:
                        for h in N - {k, z}:
                            D = frozenset({k, h})
                            P = reference('P', F, hidden, k, D)
                            Q = reference('Q', F, hidden, k, D)
                            counts['observer_partner_witness_choices'] += 1
                            for D, A, B in roles(k, z, h):
                                check_case(k, z, D, A, B, P, Q)
                                counts['checked_splits'] += 1
                                if h in F:
                                    counts['splits_partner_in_silent_pair'] += 1
                                owners.update(D)
                    assert owners == N
                    counts['observer_and_proposal_owner_choices'] += len(owners)
    assert counts["checked_splits"] == 100800
    assert counts['observer_and_proposal_owner_choices'] == 11760
    assert counts['splits_partner_in_silent_pair'] == 20160
    # Find a role assignment for every observer, missing set and proposal
    # owner. The missing set names peers providing no post-opening data.
    shape = []
    for q in range(7):
        yes = total = 0
        for k in N:
            for missing in subsets(N-{k}, q):
                for owner in N:
                    total += 1
                    covered = any(owner in D for z in missing for h in N-{k}
                                  for D,A,B in roles(k,z,h))
                    assert covered == bool(missing - {owner})
                    yes += covered
        assert total == 49*comb(6,q)
        shape.append(dict(missing=q, covered=yes, total=total))
    # Negative control. Requiring z's response on both sides would make
    # that honest process owe two different post-opening scripts in M.
    p = reference('P', frozenset(), frozenset(), 6, {0,6})
    q = reference('Q', frozenset(), frozenset(), 6, {0,6})
    assert 1 in p[3] & q[3] and p[2][1] != q[2][1]
    assert not list(roles(6, 1, 1))
    return dict(counts=dict(sorted(counts.items())), by_missing_count=shape,
                negative_controls=['different observer replies', 'partner equals witness'])


if __name__ == '__main__':
    print(json.dumps(main(), indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
