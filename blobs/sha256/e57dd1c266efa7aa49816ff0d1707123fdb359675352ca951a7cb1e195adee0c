# Why three replies suffice after a switch

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose participant 2 voted for y and then committed to x on the group 23456. The other four group members have sent explicit positive votes for x and corresponding marks. They have to be distinct, and each vote and mark must have the same immediate sender. Three of those four, say 3, 4 and 5, have also sent the compact acknowledgment. Can 2 safely return x before 6 acknowledges?

**Yes, with two additional checks at every eligible marked sender and a restriction on how recovery treats the old vote.** The returning participant still needs the vote and mark from 6. For comparison, [remove one acknowledgment](relay-conflict.md#example) or [let a single sender skip one check](relay-facts.md#three).

<a name="groups"></a>
## Add the primary and the symbolic voter separately

The [sender rule](relay-reading.md#sender) tells us what a genuine acknowledgment means in the presence of the vote and mark. It certifies an actual positive from 0 and a mark or symbol from 1. A symbol alone hides the value. These observations become decisive under a conditional assumption about a later recovery.

Suppose an honest receiver is about to adopt a different lock candidate. If it obtained the candidate from a genuine commitment, commitment agreement excludes the conflict. For the other possibilities to survive, recovery must have ruled out a commitment to x on every group of five. Consider two of those groups.

| Group | Who must already have committed x if honest? | Who can supply the honest exception? |
| --- | --- | --- |
| 02345 | 2, 3, 4 and 5 | Only 0 |
| 12345 | 2, 3, 4 and 5 | Only 1 |

Ruling out a group requires an honest member without the x commitment. This forces both 0 and 1 to be honest under the stated assumption. Among 3, 4 and 5 at least one is also honest. That participant's marked vote for x ties x to 0’s unique advertisement. It directly saw 0 vote x. The mark or symbol from 1 now ties 1’s vote to the same advertisement. All other honest voters besides 2 are covered by the four explicit positives.

Participant 2 is the one whose old vote could mislead recovery. Treat a raw vote or neutral report as support only after receiving that sender's full authenticated disclosure of no commitment. A full matching commitment can support x in its own right. The old y at 2 can no longer supply support. [Try the stale-vote example](relay-conflict.md#stale).

A weak quorum of three backers contains an honest member. A genuine supporter who committed supports x. A genuine supporter with no commitment has to be someone other than 2 and voted x. The rule for a correction requiring three marks also has an honest source. It cannot be the unmarked switcher. This is the contradiction in each of those cases. The possibility of the switching participant choosing its own contrary lock candidate is excluded separately by its fixed state.

The receiver need never name an honest relayer. The [finite exercise](relay-facts.md) shows why the choice of a witness can depend on the execution.

<a name="general"></a>
## What if a different participant switches?

Let `k` denote any participant outside {0, 1}. Let `R` contain the other four followers. Require the same locally committed switch with dissenting old positive, the marks and actual x votes of all four in `R`, and a set `C` of at least three distinct compact acknowledgments from `R`. Marked followers can supply those acknowledgments only when they have received 0’s actual positive for x and either a mark or a symbolic endorsement from 1. All other sender cases remain as in the example above.

The implementation need not trust a receiver-supplied identity. A committed local roster omitting both anchors and a different original positive force a switch. An honest switcher belongs to that roster. If it were one of the four senders in `R`, its genuine vote would equal x, contradicting its old vote. The remaining identity is exactly `k`. This reasoning applies only to the actual receiver, never to an unauthenticated assertion of who switched.

The two proof quorums are `C ∪ {0, k}` and `C ∪ {1, k}`. The open-state support rule can be made uniform. A raw vote or row from any sender counts only if the receiver also has its authenticated full state with no commitment. A full matching commitment still supplies support on its own. Missing state is never evidence of absence.

## Why the same argument works

All genuine acknowledgers in `C` and the receiver have committed x. Any candidate for a conflicting value requires the x commitment to be dead. Intersecting the state witnesses with each of the two proof quorums forces 0 and 1 honest. One genuine acknowledger then certifies 0’s actual x vote and 1’s mark or symbol. Genuine marked followers saw 0 advertise x, so an honest 1’s vote is x too. In the remaining recovery cases, a neutral receiver can neither support its stale vote after committing nor belong to a genuine marked correction triple. The original proof handles its own local candidate separately.

For progress, consider an honest witness for an open value supported by the original quorum argument. By the full-state availability premise, the recipient gets the witness’s state. If committed, that commitment has the open value, by uniqueness of genuine commitments. If uncommitted, the witness cannot have needed the special local-committer exception. Its existing positive or row remains usable along with that full no-commit disclosure. Thus every member of the old honest weak quorum still contributes after full disclosures. This argument also applies to the uniform support rule outside the seven-member branch if the same availability, commitment uniqueness and support lemmas hold there.

<a name="repeat"></a>
## Check

Run `python3 -B any_switch.py` and compare the result with [the counts](any-switch.json). The script checks 550 choices of receiver, relay set and zero through two faults, with an honest receiver. Among their 11,550 five-state sets, only 60 avoid the known genuine commitments. Every such case forces both anchors honest and both faults in a three-member relay set.

A separate progress check covers 28,728 local witness patterns over seven participants. It assumes that at most one honest member of the old supporting quorum needs an actual commitment in place of a raw report. It verifies the support inequality after every honest full state arrives. This is a finite check of the argument’s premises and deductions. It does not model the network, prove those premises for a protocol, or predict latency.

~~~python
"""Check the permutation extension and the uniform support rule.
No packages or data files required. This checks roles and evidence only.
"""
from collections import Counter
from itertools import combinations
import json

N = frozenset(range(7))
FOLLOWERS = N - {0, 1}

def subsets(ids, sizes):
    for n in sizes:
        for xs in combinations(sorted(ids), n):
            yield frozenset(xs)

def safety():
    counts = Counter()
    weak = list(subsets(N, [3]))
    for k in sorted(FOLLOWERS):
        R = FOLLOWERS - {k}
        for C in subsets(R, [3, 4]):
            for F in subsets(N - {k}, range(3)):
                H = N - F
                known = (C | {k}) & H
                assert k in known and C & H
                counts["admissible_choices"] += 1
                for D in subsets(N, [5]):
                    counts["state_sets"] += 1
                    if D & known:
                        continue
                    counts["possible_dead_witnesses"] += 1
                    assert len(C) == 3 and len(F) == 2 and F <= C
                    for a in (0, 1):
                        S = C | {a, k}
                        assert D & S & H == {a}
                    # With both anchors honest, 0 explicitly votes x and
                    # every other honest positive besides k votes x.
                    fixed = ((R | {0, 1}) & H)
                    assert fixed == H - {k}
                    for T in weak:
                        # A conflicting candidate cannot count a fixed
                        # vote or k, which committed x and disclosed no
                        # authenticated null state.
                        assert T & fixed or k in T
                        counts["alternative_support_checks"] += 1
                        if T <= FOLLOWERS:
                            # A correction needs three marked senders.
                            # k is neutral. All others include an honest R.
                            assert k in T or T & (R & H)
                            counts["correction_checks"] += 1
    assert counts["admissible_choices"] == 5 * 5 * 22
    assert counts["possible_dead_witnesses"] == 5 * 12
    return dict(sorted(counts.items()))

def progress():
    counts = Counter()
    for F in subsets(N, range(3)):
        H = N - F
        for Q in subsets(N, [5]):
            W = Q & H
            assert len(W) >= 3
            # In the old support theorem, each genuine witness has an
            # actual x vote or a row, or is the original x committer.
            # The last exception need not be identified by name here.
            for raw in subsets(W, range(len(W) + 1)):
                if len(W - raw) > 1:
                    continue
                for committed in subsets(W, range(len(W) + 1)):
                    if not W - raw <= committed:
                        continue
                    # Full states from all honest witnesses are available.
                    # A real commitment necessarily has the candidate value.
                    null = W - committed
                    current = (raw & null) | committed
                    assert current == W
                    counts["witness_patterns"] += 1
                    if W - raw:
                        counts["patterns_needing_commit_instead_of_raw"] += 1
    return dict(sorted(counts.items()))

if __name__ == "__main__":
    print(json.dumps({"safety": safety(), "progress": progress()}, indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
