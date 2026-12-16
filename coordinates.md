# Which sender actually voted for x?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Anyone can combine a left half with a right half. To claim an honest sender held the resulting value x, ask what else each sender could have encoded. This exercise tests three inferences with the same two received labels.

<a name="tables"></a>
## Try four values

Each table entry gives the ordered pair of labels a receiver expects for a candidate x. Pick a row and a candidate. Look across the row for every occurrence of its first label in the first position. Those columns give the possible votes of an honest first sender. Repeat for the second position.

| Label rule | x = 00 | x = 01 | x = 10 | x = 11 |
| --- | --- | --- | --- | --- |
| Both send the first bit | 0,0 | 0,0 | 1,1 | 1,1 |
| First bit and last bit | 0,0 | 0,1 | 1,0 | 1,1 |
| Assign a different half of the domain to each sender | 0,2 | 1,2 | 2,0 | 2,1 |
| Each identifies the full value | 0,0 | 1,1 | 2,2 | 3,3 |

1. **Both honest senders voted alike.** Must their common vote be x? In the first row, two votes for `01` can pass the checks for `00`. In every other row the four label pairs differ. The pair identifies the common vote.
2. **Both senders are honest and their votes may differ.** Did at least one vote for x? In row two a vote for `01` at the first sender and `10` at the second pass both checks for `00`. In row three the first sender identifies `00` and `01` individually and the second identifies `10` and `11` individually. For each candidate at least one sender must have voted for it.
3. **Either sender might be faulty.** Can we still infer an honest vote for x? In row three let the first sender lie about `00`. Honest sender two could have voted for `01` and sent the expected label 2. Only the final row survives all such choices.

## Change one label at a time

[Try the two senders’ rules](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/024/#coordinates). Choose **Different bits** and keep x at `00`. Only `00` gives the pair of labels 0 and 0 if A and B voted alike. If they voted independently, A could have voted for `01` and B for `10`.

1. Change A’s label under `01` to 2. A’s 0 now fits only `00`. If A lies, honest B could still vote for `10`.
2. Change B’s label under `10` to 2. Either sender’s 0 now identifies `00`. Open **What if we test every candidate?** Which other candidates survive one lie?
3. Choose **Split values**. Each candidate has exactly one sender whose label identifies it. Switch x to `11` and watch which sender must be honest for the inference to hold. Choose **Full labels** to see both senders identify every candidate.

<a name="bound"></a>
## A test for any number of senders

Assume one authenticated label from each of r distinct senders. Every honest sender i uses a fixed deterministic map from possible votes to labels. A receiver checks all labels against the candidate x. The receiver knows the maps. The senders’ original votes may vary independently, and any set of at most t of these senders may lie, with t < r. There is no other evidence in this test.

For each x, count the senders for whom the label expected at x has **a single possible input**. An honest source for x is guaranteed exactly when this count exceeds t.

* If there are more than t, at least one such sender is honest. Only x could have produced its label.
* Otherwise let exactly those senders lie. At every remaining sender, choose some other vote giving the label for x. Every check succeeds with no honest vote for x. The alternative votes need not be the same.

This gives a size bound. Write N for the number of possible votes. If sender i uses Mᵢ different labels with Mᵢ < N, at least one label is repeated. At most Mᵢ − 1 values can have their own unique label there. If each sender has fewer than N labels, guaranteeing a source for **every** value requires

**Σᵢ (Mᵢ − 1) ≥ (t + 1)N.**

For particular maps, check each x. All senders might identify the same few values. If we may **design** the maps, however, the counting bound is attainable.

<a name="construction"></a>
## Build a map at the bound

With m labels available per sender, the smallest feasible m is **min(N, 1 + ⌈(t + 1)N/r⌉)**. Here ⌈ ⌉ means rounding up.

If m = N, have everyone identify the full value. Otherwise, write the N values repeatedly in a circle. Give each sender in turn the next m − 1 positions. A sender assigns a different label to each of its positions and the last label to all remaining values. It never gets the same value twice. Together the r senders cover at least t + 1 full trips around the circle. Every x is therefore individually identified at t + 1 or more distinct senders.

For four values, four senders and one possible fault, the minimum is three labels. Repeat the third row’s two maps at two more senders. Each candidate now has one exact label in each pair of senders. The checker constructs maps at the bound for 420 choices of N, r and t.

<a name="length"></a>
## Count the length if the receiver sees it

For two senders and all L-bit values, two fixed fields of at most L − 1 bits each give at most 2 × (2^(L − 1) − 1) uniquely identifiable positions in total. This is less than 2^L, even with no faults. Yet two variable-length fields can behave differently. When L = 2, a zero-length field and the two one-bit fields give three labels if the receiver can tell them apart. Those labels suffice for the third row.

Now take all 64-byte strings as the domain, using the [development workload’s input length](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/docs/performance-evaluation.md#L32-L37). Even allowing every visible length from 0 through 63 bytes, a sender has at most (256⁶⁴ − 1) / 255 labels. Seven senders with only such labels still fall short of 256⁶⁴ uniquely identifiable positions. With two possible faults, the common alphabet bound above takes 511 bits if the fields are fixed width. Whole-byte fields then need at least 64 bytes at some sender.

The bound depends on counting all the signals available to the receiver. Separate flags, packet types, earlier authenticated dictionaries and the choice to send a longer payload can all change the count or restrict the possible votes. A common primary or additional full voters can change which original votes can coexist. The bound concerns only what the listed labels force on their own. It imposes no general minimum packet length on ConsensusFast.

<a name="counts"></a>
## Count all the maps

For each alphabet size m, every sender can independently label each of the four possible votes in m ways. There are m⁸ ordered pairs of maps. Unused labels are allowed. The three rightmost columns count how many pairs pass each test for **all** candidates.

| Labels per sender | Pairs of maps | Common honest vote identified | Honest source if both honest | Honest source if either can lie |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 256 | 24 | 0 | 0 |
| 3 | 6,561 | 3,024 | 216 | 0 |
| 4 | 65,536 | 43,680 | 15,168 | 576 |

To check the first count, give each of the four values a distinct ordered pair from m² choices. For the last count, give each sender a separate list of four distinct labels. For the middle count when m = 3, each sender needs exactly two unique labels. Their two sets of individually identified values must be complementary. Choose the first pair of values in six ways. Each sender assigns its two unique labels and its repeated label in six ways. That gives 6 × 6 × 6 = 216.

Using a third fragment does not automatically fix the second test. Let three senders give the first bit, last bit and parity respectively. Any two labels identify a common vote. Honest votes `01`, `10` and `11` still give three zeros, all matching `00`.

<a name="overlap"></a>
## A different count for two receivers

The [earlier overlap example](fragments.md) fixes exactly two faults. The checker below also includes fewer faults. For two ordered sets of five, there are 21 × 21 × (1 + 7 + 21) = 12,789 comparisons. Exactly 630 leave one shared honest coordinate. Such a pair first needs three common senders. Choose the first set in 21 ways, choose the three common senders in ten ways, and make two of the three faulty in three ways. Each particular coordinate is the only honest overlap in 90 comparisons.

The checker repeats the two lines modulo 11 from that example. There the issue is whether **two receivers** could accept different candidates. In the table above **one receiver** already has a candidate and wants to know who could have voted for it. Keep the two questions separate.

[Compare the underlying lead](leads.md#fragment-origin) · [See the exact counts](coordinates.json)

<a name="repeat"></a>
## Repeat the finite checks

The Python 3 script tests the three inferences for every assignment with two, three and four labels. It also checks 420 parameter choices for the construction, counts overlaps for two receivers and repeats the example with arithmetic modulo 11. Run it with assertions enabled and compare the output to [the recorded results](coordinates.json).

~~~python
"""Small exact label and quorum checks. Run with Python 3 and assertions enabled."""
from itertools import combinations, product
from collections import Counter
from math import comb
import json

assert __debug__
V = tuple(range(4))  # The values 00, 01, 10 and 11 in that order.


def properties(first, second):
    """Quantify over possible candidate values and honest original votes."""
    common, source, either = True, True, True
    for x in V:
        left = [y for y in V if first[y] == first[x]]
        right = [z for z in V if second[z] == second[x]]
        common &= all(y != z or y == x for y, z in product(left, right))
        source &= all(x in (y, z) for y, z in product(left, right))
        # If the other sender can lie, each side must work alone.
        either &= all(y == x for y in left + right)
    assert common == (len(set(zip(first, second))) == len(V))
    assert source == all(first.count(first[x]) == 1 or second.count(second[x]) == 1 for x in V)
    assert either == (len(set(first)) == len(set(second)) == len(V))
    assert int(common) >= int(source) >= int(either)
    if source and max(len(set(first)), len(set(second))) < len(V):
        assert len(set(first)) + len(set(second)) - 2 >= len(V)
    return common, source, either


def labels(m):
    counts = [0, 0, 0]
    for f, g in product(product(range(m), repeat=4), repeat=2):
        for k, passed in enumerate(properties(f, g)):
            counts[k] += int(passed)
    assert counts[0] == m*m * (m*m-1) * (m*m-2) * (m*m-3)
    assert counts[2] == (m * (m-1) * (m-2) * (m-3))**2

    def falling(k):
        r = 1
        for i in range(k):
            r *= m-i
        return r

    # A specified set of h values has no singleton labels under one map.
    def repeated(h):
        return sum((-1)**j * comb(h,j) * falling(j) * (m-j)**(4-j)
                   for j in range(h+1))

    # Exclude each value with repeated labels on both sides.
    assert counts[1] == sum((-1)**h * comb(4,h) * repeated(h)**2 for h in range(5))
    return dict(m=m, assignments=m**8, common=counts[0], source=counts[1],
                one_may_lie=counts[2])


def overlaps():
    nodes = frozenset(range(7))
    quorums = [frozenset(a) for a in combinations(nodes, 5)]
    faults = [frozenset(b) for k in range(3) for b in combinations(nodes, k)]
    sizes, at_two = Counter(), 0
    for a, b, f in product(quorums, quorums, faults):
        shared = (a & b) - f
        sizes[len(shared)] += 1
        at_two += int(shared == {2})
    assert sum(sizes.values()) == 21*21*29
    assert min(sizes) == 1 and sizes[1] == 21*10*3 == 7*at_two
    return dict(ordered_cases=sum(sizes.values()), honest_overlap=dict(sizes),
                only_coordinate_two=at_two)


def two_outputs():
    # Revisit the two lines in the chapter on one shared voter.
    x, y = (3, 1), (1, 2)
    def symbol(v, j):
        return (v[0] + v[1]*j) % 11
    assert {j for j in range(7) if symbol(x, j) == symbol(y, j)} == {2}
    honest = {2:x, 3:x, 4:x, 5:y, 6:y}
    received = {}
    for i in (3, 5):
        v = honest[i]
        messages = {j:symbol(z, j) for j, z in honest.items()}
        for j in (0, 1):
            messages[j] = symbol(v, j)  # Two fixed faults equivocate.
        accepted = sorted(j for j in messages if messages[j] == symbol(v, j))
        assert i in accepted and len(accepted) == 5
        vector = [messages[j] for j in accepted]
        assert vector == ([3, 4, 5, 6, 7] if i == 3 else [1, 3, 5, 0, 2])
        received[i] = dict(line=v, matches=accepted, vector=vector)
    assert honest[3] != honest[5]
    return received


def minimum_labels(n, r, t):
    assert n >= 2 and r > t >= 0
    return min(n, 1 + ((t + 1)*n + r - 1)//r)


def construction():
    tested = 0
    for n in range(2, 17):
        for r in range(1, 8):
            for t in range(r):
                m = minimum_labels(n, r, t)
                # An alphabet of m-1 labels is short by the counting bound.
                assert r * (m - 2) < (t + 1)*n
                tables = []
                for i in range(r):
                    if m == n:
                        row = tuple(range(n))
                    else:
                        start = i * (m - 1)
                        row = tuple(min(m - 1, (x - start) % n) for x in range(n))
                    assert len(set(row)) == m
                    tables.append(row)
                for x in range(n):
                    assert sum(row.count(row[x]) == 1 for row in tables) >= t + 1
                tested += 1
    assert tested == 420
    return tested


def example():
    first = (0, 1, 2, 2)
    second = (2, 2, 0, 1)
    maps = [first, second, first, second]
    for size in (2, 3, 4):
        for x in V:
            unique = {i for i, f in enumerate(maps[:size]) if f.count(f[x]) == 1}
            for t in range(size+1):
                # Every non-faulty position may hold any label-compatible value.
                guaranteed = True
                for fault in combinations(range(size), t):
                    choices = [[y for y in V if f[y] == f[x]]
                               for i, f in enumerate(maps[:size]) if i not in fault]
                    if any(x not in ys for ys in product(*choices)):
                        guaranteed = False
                assert guaranteed == (len(unique) > t)
                if size == 4:
                    assert guaranteed == (t < 2)
    # Number of possible payloads, counting the observable length.
    def messages(base, max_len):
        return sum(base**i for i in range(max_len+1))
    assert messages(2, 1) == 3
    domain, short = 256**64, messages(256, 63)
    assert short == (domain-1)//255
    assert 7*(short-1) < domain
    capacity = minimum_labels(domain, 7, 2)
    assert (capacity - 1).bit_length() == 511
    # Keep 512-bit counts exact when the output is read by JavaScript.
    return dict(labels_at_most_one_bit=messages(2, 1), byte_strings_64=str(domain),
                byte_strings_shorter=str(short), required_labels=str(capacity), fixed_bits=511,
                constructions=construction())


left, right = (0, 0, 1, 1), (0, 1, 0, 1)
parity = (0, 1, 1, 0)
assert all(properties(f, g) == (True, False, False)
           for f, g in combinations((left, right, parity), 2))
assert properties((0, 1, 2, 2), (2, 2, 0, 1)) == (True, True, False)
assert properties(left, left) == (False, False, False)
assert left[1] == left[0] and right[2] == right[0] and parity[3] == parity[0]
print(json.dumps(dict(label_counts=[labels(m) for m in (2, 3, 4)],
                      overlap=overlaps(), dimension_two=two_outputs(), sizes=example()), indent=2, sort_keys=True))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
