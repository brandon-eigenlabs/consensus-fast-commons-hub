# Can two positive votes stay unresolved on a fast return?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Use seven participants with at most two fixed faults. Participant 0 is primary. Write D for the two possible symbolic senders 1 and 2, E for the four ordinary followers 3 through 6. Distinguish a genuine **mark** for v, meaning an authenticated primary advertisement followed by the sender’s positive vote for v, from a genuine neutral disclosure. A neutral disclosure may come from a row sender or a vote without a primary mark. Silence is never a disclosure. Honest votes are immutable. A faulty identity may equivocate about every record.

Consider a shortcut for x requiring the primary advertisement and primary vote for x, marks and votes for x from E, and an explicit matching positive or a checked symbol from each sender in D. All seven identities are necessary for this shortcut. Ordinary commitments and recovery can still make progress with a quorum.

<a name="example"></a>
## The obstruction for unrestricted symbols

Keep the initial openings compatible and fix five middle participants 1 through 5. Let x and y be distinct valid values. The symbols from 1 and 2 on y must both be accepted in a shortcut for x for this example.

| Execution | Faults | What the five participants observe | Other honest return |
|---|---|---|---|
| M | 0, 6 | Primary sends y to 1, 2, 5 and x to 3, 4. They mark these values. The two symbolic senders initially omit y. | Omit further traffic from 0 and 6. |
| X | 0, 5 | Honest 1, 2, 3, 4 repeat M. Faulty 5 reproduces M toward these participants. | Honest 6 hears x from 0, gets matching explicit marks from 3, 4, 5 and its own vote, and both unresolved symbols. It can return x. |
| Y | 3, 4 | Honest 1, 2, 5 repeat M. Faulty 3, 4 reproduce M toward these participants. | Honest 0 advertises y. It can return y using the two symbols and matching explicit marks from 3, 4, 5, 6. |

Delay all additional messages from 0 and 6 to the five. If a finite decision of 1 in a supported fair continuation of M can be replayed in both X and Y, its value must agree with x and y. Restoring both explicit votes after the shortcut need not help. Those disclosures of y can already occur in the middle continuation.

This is a conditional replay argument. It needs compatible initial messages, validation events and ideal functionality outcomes, deliverable local traces through both shortcuts, a fair middle continuation with a finite decision, and enough scheduling freedom to delay new deliveries until that decision. No claim of trace reachability in Lean is made. In particular, the replay fails if 6 must verify a full matching vote from either 1 or 2 in X.

The accompanying finite check isolates just the disclosure problem. In a five-person cut of jointly genuine marked voters with 0 present, all disclosed values must be the same by primary uniqueness. Without 0, allow arbitrary binary marked values. For each candidate x, classify up to two identities as faulty, require genuine E votes to equal x, and if 0 is genuine require all genuine marked votes to equal x. These necessary tests leave **24 ambiguous cuts out of 222**. Every ambiguity omits 0 and one E sender. Both D senders are genuine in both explanations and agree on y. Of the three visible E senders, two mark x and one marks y. An alternative explanation for x must therefore accept both symbols from y.

<a name="repair"></a>
## Joint binding

[Change the two maps](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/024/#coordinates) and check whether any common vote other than x matches both labels.

Require only this extra property for the two-symbol shortcut. If both D senders are honest and both marked the same y, then any accepted shortcut for x has x = y. Dissent by one or even two honest senders remains possible when their marked values differ.

* A receiver at 0 gets this property from its own unique advertisement. A receiver in D can check its own vote is x.
* Every other receiver can insist on an explicit matching vote from at least one D sender. Both D senders may have transmitted symbols. Only one remains unresolved when E returns.
* To remove the wait at E, assign one sender a fixed prefix and the other a complementary suffix of the serialized value. Check both against x. A short reference to a previously authenticated fragment can work if each check unambiguously binds the advertised fragment of an honest sender. If only one sender uses a fragment, the other supplies a full matching vote. Serialization must be injective and the split must include any length information.

The conjunction excludes all 24 ambiguous cuts. This count tests the five-record views just described. In a complete protocol one must separately account for equivocation, missing records and votes on more than two possible values.

<a name="repeat"></a>
## Check the ambiguous views

With 0 present there are 15 choices of four other senders and two unanimous values. Without 0 there are six choices of five senders and 32 possible assignments. These give 30 + 192 = 222 views. For ambiguity the missing sender besides 0 is one of four ordinary followers. Both symbolic senders marked the same y, chosen in two ways. Of the three visible ordinary followers, choose which one agrees with them. That gives 4 × 2 × 3 = 24 views.

The program enumerates possible assignments of static faults in the two explanations independently. Compare its output with [the recorded counts](two-symbols.json). Eliminating ambiguity in this test leaves the protocol designer responsible for a recovery rule, progress, external validity and the effects of later messages. A [different test](coordinates.md#bound) applies when a recipient must establish an honest source of x.

~~~python
"""Exhaustive finite checks of terminal disclosures. No scheduling model is used."""
from collections import Counter
from itertools import combinations as choose, product
import json

assert __debug__
N = -1
V = (0, 1, 2, 3)
P = frozenset(range(7))
U = P - {0}
D = frozenset((1, 2))
E = U - D
faults = [frozenset(b) for k in range(3) for b in choose(P, k)]
counts = Counter()

def ambiguities():
    # The five records are jointly honest in a middle execution.
    # Other explanations can classify any two identities as faulty.
    for cut in choose(P, 5):
        for votes in product((0, 1), repeat=5):
            r = dict(zip(cut, votes))
            if 0 in r and len(set(votes)) > 1:
                continue
            counts["cuts"] += 1
            for joint in (False, True):
                possible = []
                for x in (0, 1):
                    witness = []
                    for b in faults:
                        h = r.keys() - b
                        if any(r[i] != x for i in (h if 0 not in b else h & E)):
                            continue
                        if joint and D <= h and r[1] == r[2] != x:
                            continue
                        witness.append(b)
                    possible.append(witness)
                if all(possible):
                    counts["joint_ambiguous" if joint else "unrestricted_ambiguous"] += 1
                    assert not joint
                    assert D <= r.keys() and 0 not in r and r[1] == r[2]
                    for b in possible[r[1]]:
                        assert 0 not in b and not b & D
                    for b in possible[1-r[1]]:
                        assert 0 in b and not b & D

ambiguities()
counts['joint_ambiguous'] += 0
print(json.dumps(counts, indent=2, sort_keys=True))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
