# When is a short vote usable?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

An honest sender chooses a two-bit value. In a first packet H it sends the first bit. In a second packet V it sends a label for the value. Both packets name the same sender and instance, and the receiver can tell H from V. Either packet can arrive first.

<a name="codes"></a>
## Try three codes

The sender and receiver agree on one row in advance. The symbol ε means an empty payload in a **delivered packet**. The packet boundary is visible. Each column represents one separate trial.

| Code | 00 | 01 | 10 | 11 | Total bits in four V packets |
| --- | --- | --- | --- | --- | ---: |
| A | ε | 0 | ε | 1 | 2 |
| B | ε | 0 | 0 | 1 | 3 |
| C | ε | 0 | 1 | 00 | 4 |

Try code A with an empty V. The value could be `00` or `10`. If a receiver uses a previous instance’s H = 0, it can infer `00` even when the current H = 1 is still in transit. Wait for the **current** H in this case. Code A with V = 0 identifies `01` immediately. The receiver should check all four columns before deciding whether it really needs H.

With the current H available, a code works exactly when the first two columns differ from each other and the last two differ from each other. Without H, an immediate answer requires that the observed label occur in exactly one column. [Compare the earlier exercise on unique labels](coordinates.md#bound).

## Try a late hint

[Change the arrival time and read the packets](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/025/#predecessors). Start with code A and vote `10`. At time 1 the receiver gets an empty V. The old hint 0 would give `00`. Change the old hint to 1. The guess now happens to be correct, but what rules out `00` before the current hint arrives?

Keep H at time 4 and switch to code C. For `10`, one more payload bit saves two time units. Now try `11`. Switch between A and C. The extra bit buys no earlier decoding because A already gives this value a unique label.

Open **Will resending V help?** to replay the original delayed hint. Compare retaining V with asking for the same bytes again. Which message could the sender transmit that still needs a first delivery?

<a name="cost"></a>
## Charge for the wait

Suppose V is ready to read at time 1 plus its payload length in bits. The earlier H becomes available at time h, independently of V. If the V label is unique, the receiver can decode at V’s arrival. Otherwise it decodes at the later arrival. Both packets are usable on a tie.

The entries below sum decoding times over the four trials. At h = 2, code A gives times 2, 2, 2, 2. Code B gives 1, 2, 2, 2. Having a unique empty label lets one trial finish earlier. At h = 4, code C can decode every value before H arrives.

| Code | h = 1 | h = 2 | h = 4 | Total across 12 trials |
| --- | ---: | ---: | ---: | ---: |
| A | 6 | 8 | 12 | 26 |
| B | 7 | 7 | 11 | 25 |
| C | 8 | 8 | 8 | 24 |

Consider three senders whose H times are 1, 2 and 4 respectively. If the receiver knows the sender’s identity, it can use A, B and C in that order. The total is **21**. Using one code for all three costs at least **24**. The assignment is fixed before delivery. A surprising delay can hurt performance. The receiver still has to wait when a label is ambiguous.

This model charges the same fixed packet cost even for ε. It omits the common hint and framing costs from the bit totals. The time units, the three schedules and the equal weight of four votes are choices for this exercise. The comparison allows changing which packets need H. A reversible change to an existing opcode can preserve that dependency exactly.

<a name="optimal"></a>
## Check the minima

* At h = 1, each pair of columns with a common first bit needs two different labels. Even the cheapest two cost 1 + 2 time units, giving 6 over both pairs.
* At h = 2, at most one column can finish at time 1. It needs a unique empty label. The other three cost at least 2 each, giving 7.
* At h = 4, a repeated label costs at least 4 in each of its two columns. With all labels distinct the four cheapest lengths are 0, 1, 1 and 2. They give total time 8.

For one fixed code, add each column’s three times. A unique label costs at least 3 if empty, 6 if one bit and 9 if longer. A repeated label costs at least 7 per column if empty and 8 otherwise. Every label occurs at most twice. Four unique labels cost at least 3 + 6 + 6 + 9 = 24. Repeating only ε costs at least 2 × 7 + 6 + 6 = 26. Repeating only a nonempty label costs at least 2 × 8 + 3 + 6 = 25. Repeating two labels costs at least 2 × 7 + 2 × 8 = 30. These arguments cover longer binary strings too.

With labels of at most two bits, there are seven choices per column. Of 7⁴ = 2,401 tables, (7 × 6)² = 1,764 decode correctly with H. Exactly 840 identify every vote without H, 840 identify two votes and 84 always need H. The [machine-readable results](predecessors.json) include per-value times and a check of the stale-hint mistake. For each h the check considers 1,764 × 4 × 2 = 14,112 combinations of valid code, value and old bit. Using the old bit only when the current hint is missing and the label ambiguous yields 0, 288 and 2,016 wrong answers respectively.

<a name="again"></a>
## Does sending the vote twice help?

Fix an ambiguous V and assume that H and V were both sent. Consider the following order at one honest receiver.

1. V arrives. The receiver discards it because H is absent.
2. H arrives. The receiver has no pending vote to reconsider.
3. The same sender transmits exactly the same V bytes again.

A [message](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/Consensus/Model/Network.lean#L9-L17) in the public model is a sender and a byte list. [Sending](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/Consensus/Protocol/Interface.lean#L132-L138) adds records. [Delivery](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/Consensus/Protocol/Interface.lean#L119-L121) records a receiver paired with a message. Check the [delivery clause of fairness](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/Consensus/Requirements/Fairness.lean#L77-L81). The receiver’s first delivery of V already satisfies the membership test for both copies. A second send of the same bytes provides **no guarantee of a fresh delivery**. Another delivery remains possible.

There are 22 strings of two through four deliveries containing at least one H and one V. A receiver that discards early votes misses six. They have all the V deliveries before all the H deliveries. Saving the unresolved reference and checking it when H arrives handles all 22. A previously unsent, distinct full vote F from an honest sender also creates a separate delivery obligation. It can resolve the vote on its own if the receiver still accepts it. A fresh tag on a dependent reference can still leave the arrival order unresolved.

This check concerns one receiver and one clause of fairness. A full fair execution would also have to satisfy the other clauses. Discarding a reference is a hypothetical receiver policy in this exercise. A real protocol must keep pending state bounded, avoid counting the same sender twice and progress even if a faulty sender never completes its entry.

[Try the recovery test](leads.md#context-order) · [Compare sender choices](leads.md#usable-vote) · [Check all counts](predecessors.json)

<a name="repeat"></a>
## Reproduce the example

Run this program with Python 3.8 or newer, keeping assertions enabled. The [expected results](predecessors.json) include all three examples and the minima for the stated cost models.

~~~python
"""Exhaustive check of the four-value exercise. Run with Python 3.8 or newer."""
import json
from collections import Counter
from itertools import product

assert __debug__, "Run without -O"
values = ("00", "01", "10", "11")
labels = ("", "0", "1", "00", "01", "10", "11")
hints = (1, 2, 4)
examples = {
    "A": ("", "0", "", "1"),
    "B": ("", "0", "0", "1"),
    "C": ("", "0", "1", "00"),
}


def possible(code, label, hint=None):
    return [x for x, word in zip(values, code)
            if label == word and (hint is None or x[0] == hint)]


def outcome(code, x, h):
    # Every vote is a separately framed packet, including the empty payload.
    word = code[values.index(x)]
    vote = 1 + len(word)
    ready = possible(code, word, x[0] if h <= vote else None)
    when = vote if len(ready) == 1 else h
    assert x in ready
    assert possible(code, word, x[0] if h <= when else None) == [x]
    direct = len(possible(code, word)) == 1
    assert when == (vote if direct else max(vote, h))
    stale_errors = 0
    for old in ("0", "1"):
        guess = ready if len(ready) == 1 else possible(code, word, old)
        assert len(guess) == 1
        stale_errors += guess[0] != x
    assert stale_errors == int(when > vote)
    return when, stale_errors


def evaluate(code):
    bits = sum(map(len, code))
    direct = sum(code.count(word) == 1 for word in code)
    totals = []
    errors = []
    detail = []
    for h in hints:
        times, failures = zip(*(outcome(code, x, h) for x in values))
        detail.append(list(times))
        totals.append(sum(times))
        errors.append(sum(failures))
    return dict(code=list(code), bits=bits, direct=direct, times=detail,
                totals=totals, total=sum(totals), stale_errors=errors)


def optimum(rows, index):
    def cost(row):
        return row["total"] if index is None else row["totals"][index]
    best = min(map(cost, rows))
    winners = [r for r in rows if cost(r) == best]
    return dict(cost=best, count=len(winners),
                bits=sorted({r["bits"] for r in winners}),
                direct=sorted({r["direct"] for r in winners}))


rows = []
for code in product(labels, repeat=len(values)):
    good = all(possible(code, word, x[0]) == [x]
               for x, word in zip(values, code))
    assert good == (code[0] != code[1] and code[2] != code[3])
    if good:
        rows.append(evaluate(code))

counts = Counter(r["direct"] for r in rows)
assert len(rows) == (7 * 6)**2
assert counts == {0: 7 * 6 * 2, 2: 7 * 6 * 4 * 5, 4: 7 * 6 * 5 * 4}
chosen = {name: evaluate(code) for name, code in examples.items()}
best = [optimum(rows, i) for i in range(len(hints))]
fixed = optimum(rows, None)
separate = sum(b["cost"] for b in best)
for i, entry in enumerate(chosen.values()):
    assert entry["totals"][i] == best[i]["cost"]
assert [b["cost"] for b in best] == [6, 7, 8]
assert [b["count"] for b in best] == [16, 16, 96]
assert fixed["cost"] == chosen["C"]["total"] == 24 and separate == 21
bounds = {d: min(r["total"] for r in rows if r["direct"] == d)
          for d in sorted(counts)}
assert bounds == {0: 30, 2: 25, 4: 24}
wrong = [sum(r["stale_errors"][i] for r in rows) for i in range(len(hints))]
assert wrong == [0, 288, 2016]
# Check one receiver's delivery-membership condition for fixed distinct packets.
def received(sent, delivered):
    return all(msg in delivered for msg in sent)


def recover(delivered, keep):
    hint = pending = usable = False
    for packet in delivered:
        if packet == "H":
            hint = True
            usable |= pending
        elif packet == "V":
            usable |= hint
            pending |= keep
        else:
            assert packet == "F"
            usable = True
    return usable


orders = []
misses = []
for size in (2, 3, 4):
    for sequence in product("HV", repeat=size):
        if not received("HV", sequence):
            continue
        orders.append("".join(sequence))
        assert received("HVV", sequence)
        assert not received("HVF", sequence)
        assert recover(sequence, True)
        assert recover(sequence + ("F",), False)
        if not recover(sequence, False):
            misses.append("".join(sequence))
assert len(orders) == sum(2**n - 2 for n in (2, 3, 4)) == 22
assert set(misses) == {"V"*i + "H"*(n-i) for n in (2, 3, 4) for i in range(1, n)}
assert len(misses) == 6
coverage = dict(orders=orders, dropped_reference=misses,
                pending_reference_misses=0, explicit_restore_misses=0)

data = dict(delivery=coverage, values=values, labels=labels, hint_times=hints, examples=chosen,
            assignments=len(labels)**len(values), valid=len(rows), by_direct=counts,
            best_by_time=best, best_fixed=fixed, best_total_by_direct=bounds,
            best_separate=separate, stale_trials_per_time=len(rows)*len(values)*2,
            stale_errors_by_time=wrong)
print(json.dumps(data, sort_keys=True, indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
