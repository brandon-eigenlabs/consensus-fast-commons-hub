# Why one or two relays do not suffice here

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Consider a hidden participant 2 that receives four marked votes for x from 3, 4, 5 and 6. It casts a different, unmarked positive locally and then switches to x. Could it return after only one or two of the four also confirm x? Suppose those confirmations can carry every observation that the sender made, including claimed votes from 0 and 1. They do not carry independently verifiable signatures from those parties.

A counterexample uses the ordinary return on a different roster. It is conditional on the early roles below, compatible initial histories, and the same [oracle and continuation assumptions](wave-assumptions.md) as the two-flight comparison. No specific terminal-recovery algorithm is assumed.

<a name="example"></a>
## A concrete example

Let 3 and 4 be the confirming pair. The primary 0 advertises x and participant 1 initially advertises a different value y. Use the ordinary group S = {1, 2, 3, 4, 6} that can decide y when 0 and 5 are absent. The ordinary role at 6 may be a row for that group. The reference return uses five genuine group acknowledgments or indistinguishable copies supplied in the sender’s own name.

1. **Middle.** Faults are 2 and 6. Give honest 0 and 5 their histories through their x votes. Give honest 1, 3 and 4 the ordinary backup history through their y reports. Keep 0 and 5’s traffic away from this latter group until the necessary sends. The two faults supply the initial packets required by both sides. They supply their second-flight reports for S to 3 and 4 alone. Thus 3 and 4 can each commit and acknowledge y. Participant 1 need only issue its second-flight report. Stop the faults and continue fairly through a supported honest return v at 5.
2. **Switch.** Faults are 3 and 4. They reproduce the middle at 0, 1 and 5. Toward 2 they send marked x votes and the two proposed confirmations, including any claims about the other voters required by that rule. Real 5 and 6 get 0’s advertisement and mark x. Give 2 its unmarked initial choice with 0 and 1 delayed. Participant 2 now has all four marked positives, can switch to x, and could return x under the proposed rule. Additional packets from 2 or 6 to the replayed participants wait through the middle prefix. Participant 5 again returns v. Hence x = v.
3. **Ordinary.** Faults are 0 and 1. Toward 3, 4 and 5 they replay the middle. Toward 2 and 6 they reproduce the ordinary backup path, including 1’s vote and acknowledgment. Honest 2 and 6 supply the actual second-flight reports that 3 and 4 already saw in the middle. The five acknowledgments for S can reach 2, which returns y. Additional traffic from 2 and 6 to the replayed participants waits until after 5’s return. Hence y = v.

This is impossible for x different from y. In the switch execution 1 really reports y and need never confirm x. The two required relays are both faulty there, so any additional claim by either alone is insufficient. The backup side needs no special new branch. The comparison also works for a single relay by giving an unused role to the second faulty identity.

The accelerated return does not need to occur in the ordinary history. The observed initial packets of 2 and 6 must be compatible between the histories. In the switch execution the later vote of 6 can be x. In the ordinary execution the later report of 6 can instead be a backup row. Sender 6 is faulty in the middle, and the incompatible later packets are delivered only to 3 and 4 there. They are faulty in the switch execution.

<a name="third"></a>
## Permutations and the third relay

For any requested pair of relays, call those senders r and a. Name the two remaining voters b and c. Substitute r, a, b and c for 3, 4, 5 and 6 in the example. The ordinary roster omits 0 and b. The argument applies if this roster admits the indicated backup phases and all fixed opening histories can be matched. For one or two relays, b can always be chosen from {3, 4, 5} so that 6 remains in the backup roster.

Suppose instead that the shortcut requires three ordinary confirmations and b is the omitted fourth voter. Now c must supply one genuine confirmation in the switch execution. If the confirmation can be based on the ordinary positive roster {0, 3, 4, 5, 6}, the same conflict remains. The genuine votes of 0, b and c and the two imitating votes of r and a suffice. It does not matter that 1 supplies a different report. For b = 6, the ordinary roster excluding 0 and 6 may use 1’s admissible row with 1’s advertisement instead of a direct y vote. It still must allow y with 1’s genuine initial report.

The extra check on 1 in [the three-relay design](three-relays.md) excludes this history. The genuine relay c now needs evidence from 1 that is incompatible with the latter’s backup role in this example. More generally, the three-relay proof uses an authentic commitment and the unique primary advertisement in the only case where conflicting recovery could be attempted.

<a name="stale"></a>
## A separate stale-vote check

Let 3 and 4 be faulty. Let 2 and 6 genuinely commit x and let 0, 1 and 5 be uncommitted. A receiver can collect five state reports from 0, 1, 3, 4 and 5. The faulty pair can report commitments to y while the other three report no commitment. These five reports can exclude x. They need not exclude y.

If 2’s original positive was y, that stale vote plus two forged y votes is a weak quorum for y. The faulty pair can also supply two compatible terminal reports. This is a counterexample to the evidence implication alone. It is not a complete trace construction. Requiring 2’s full no-commit state before counting its old ballot removes this support. The real commitment to x precludes a genuine no-commit disclosure by 2.

<a name="repeat"></a>
## Checks

Run `python3 -B relay_check.py` and compare with [the checked cases](relay-check.json). The finite test lists all one-, two- and three-relay label patterns and their comparison roles. It also checks the 60 pairs of a three-member relay set and a two-member fault set excluding the genuine receiver. Among the 1,260 possible five-state sets, only 12 avoid all the known genuine committers. Every such set forces 0 and 1 honest. This enumerates possible evidence requirements. Reachability, timing and the full Lean proof are separate obligations.

~~~python
"""Finite tests for the three-relay argument. Python 3, no packages.
These are checks of roles and evidence, not a protocol verifier.
"""
from collections import Counter
from itertools import combinations
from math import comb
import json

N = frozenset(range(7))
R = frozenset(range(3,7))


def choose(s,n):
    for t in combinations(sorted(s),n):
        yield frozenset(t)


def replay():
    cases = []
    for n in (1,2,3):
        for required in choose(R,n):
            # b's report is required but no third flight from b is required.
            b = min(R - required)
            c = min(required) if n==3 else min(R-{b}-required)
            fake = R - {b,c}
            middle = {2,c}
            opposite = {0,1}
            assert len(fake)==len(middle)==len(opposite)==2
            assert (N-fake-middle-opposite)=={b}
            # The middle path gives 0,b genuine x votes. Real 1 and the
            # fake-X pair supply their original backup reports on S.
            sx = frozenset({0}) | R
            sy = N-{0,b}
            assert sy == {1,2,c} | fake and len(sy)==len(sx)==5
            assert required <= fake|{c}
            assert (required<=fake)==(n<=2)
            # The X pair can supply all arbitrary confirmations in the
            # first two cases. In the third c uses the ordinary group sx.
            assert (sx - fake) == {0,b,c}
            assert 1 not in sx and 2 not in sx
            # In Y the honest 2,c and the two other active voters, plus
            # the Byzantine 1 imitating a fifth member, supply all ACKs.
            assert (sy - opposite) == (middle | fake)
            cases.append(dict(relays=sorted(required),M=sorted(middle),X=sorted(fake),
                              Y=sorted(opposite),witness=b,backup=sorted(sy),
                              genuine_x_relay=c if n==3 else None))
    return cases


def dead_tests():
    counts=Counter()
    for C in choose(R,3):
        for F in choose(N-{2},2):
            H=N-F
            known_commits=({2}|C)-F
            assert len(C-F)>=1
            counts['relay_and_fault_pairs']+=1
            for D in choose(N,5):
                counts['possible_state_quorums']+=1
                if D & known_commits:
                    continue
                counts['quorums_not_excluded_by_known_commits']+=1
                # A genuine noncommitter exists in D intersect either
                # proof quorum. No genuine member of C or 2 qualifies.
                for i in (0,1):
                    S={2,i}|C
                    assert len(S)==5
                    assert (D & S & H) == {i}
                assert 0 in H and 1 in H and F<=C
                for label in ('positive','marked','symbol'):
                    # Any truthful relayer certifies positive 0 and this
                    # form of 1's evidence. With honest 0 and a genuine
                    # mark in R this fixes 1's vote to x in all three.
                    assert (C&H) and R&H
                    admitted=[]
                    for origin in ('x','y'):
                        if any(origin!='x' for _ in R&H):
                            continue
                        for vote1 in ('x','y',None):
                            if label=='positive' and vote1!='x':
                                continue
                            if label!='positive' and vote1!=origin:
                                continue
                            admitted.append((origin,vote1))
                    assert admitted==[('x','x')]
                    fixed=({0,1}|R) & H
                    assert fixed==H-{2}
                    counts['tested_evidence_modes']+=1
                    for T in choose(N,3):
                        # A contrary open candidate gets neither the raw
                        # vote of 2 nor an honest matching state.
                        assert T & fixed or 2 in T
                        counts['contrary_weak_quorums_ruled_out']+=1
                        if not T & {0,1}:
                            # A contrary correction cannot count honest
                            # 2's neutral mark. A triple excluding 2 has
                            # an honest explicit voter in R.
                            assert 2 in T or T & (R&H)
                            counts['correction_triples_checked']+=1
                        if T <= F|{2}:
                            assert T==F|{2}
                            counts['stale_raw_counterexamples_without_guard']+=1
    assert counts['relay_and_fault_pairs']==comb(4,3)*comb(6,2)
    assert counts['quorums_not_excluded_by_known_commits']==12
    assert counts['stale_raw_counterexamples_without_guard']==36
    return dict(sorted(counts.items()))


if __name__=='__main__':
    print(json.dumps(dict(replay=replay(),dead=dead_tests()),indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
