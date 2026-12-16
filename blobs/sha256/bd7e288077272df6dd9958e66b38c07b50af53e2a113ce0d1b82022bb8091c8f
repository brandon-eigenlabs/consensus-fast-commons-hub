# Whose vote can change the meaning of a report?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A report names five people. Suppose two receivers see that same report and the same matching votes. Can just one of them use the report in a proposed group? Yes, if a conflict would require **that receiver** to have voted both ways.

<a name="example"></a>
## Move from receiver 3 to receiver 6

[Try the four cases](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/020/#voter). Participant 5 names 23456, the group missing 0 and 1. Its designated voter is 3. Each row asks whether 5’s report can fill its position in the proposed group. The primary’s advertisement and all other requirements are held fixed.

| Receiver | Group | Visible matching votes | Can it use the report? |
| ---: | --- | --- | --- |
| 3 | 02456 | 02346 | Yes. Voter 3 can check its own vote. |
| 6 | 02456 | 02346 | No. Voter 3 is missing from the group. |
| 3 | 02456 | 0246 | No. Receiver 3 lacks the matching vote. |
| 6 | 02356 | 02346 | Yes. The ordinary check retains 3 and a common omission. |

The first group leaves 3 outside. Its vote gives 3 a way to **check** a report. It adds no sixth position and contributes nothing to the count of origins inside that group. Five votes are already visible in three rows, so another group could give a certificate without this report. [The four records](COMMONS.md#file-voter.json) isolate one eligibility test.

For a case where there are just four votes, give 3 the matching votes of 0123 and the same report. Try group 01235. This time 3 belongs to the group, but 1 also belongs. The ordinary four-vote extension would require 1 to be absent. Voter 3’s local check can still succeed.

<a name="ordinary"></a>
## Why an ordinary use has to retain the voter

The basic argument compares two regular supports for opposite values. Suppose they share an honest reporter. The reporter sends one fixed label, so both receivers derive the same designated voter. Neither receiver has to know who is honest.

1. **Local use against ordinary use.** The first receiver is the designated voter and has cast its matching vote. The other group must include that voter. The voter cannot have cast an opposite vote or sent a report. Neither designated voter 3 nor 4 is eligible for the [deferred position at 1](experiments-recovery.md#part-deferred).
2. **Two local uses.** Both checks are made by the same voter. In the safety argument, the checks come from honest local transitions. The required votes would contradict each other.
3. **Two ordinary uses.** This case still needs the [overlap and vote tests](guard.md#priority). No one gets the local exception just for hearing a claim from the designated voter.

Here is one exact choice. At a reporter in 1 through 5, choose 3 if the label includes 3 and the reporter is different from 3. Otherwise choose 4. Activate the rule only if the label contains that voter. At 1 also require that the label includes 3, and at 2 require that it includes 1. Ordinary uses must retain the chosen voter whenever the rule is active.

In the [four-vote extension](guard.md#priority) prefer missing participant 1 if the label omits 1. Otherwise choose the greatest missing participant. The selected one must also be missing from the proposed group. This changes the earlier choice of omission.

**Drop just the retention condition.** Let 0 and 1 be faulty. Reporter 3 names 01234. A receiver can use 3’s report in 01235 with votes from 0125 for *x*. Both groups omit 6. At the same time 4 can use that report locally in 01346 with votes from 0146 for *y*. Every common position can now be explained. Positions 0 and 1 can lie and 3 supplies the same neutral report. The first use omitted 4, the honest voter who would otherwise prevent the conflict.

**Trust a claim at a different receiver.** Instead let 0 and 3 be faulty. Reporter 1 names 01234. One use for *x* has matching votes at 0234. A second for *y* in 01356 has matching votes at 0356. The second receiver cannot justify a local exception by pointing at 3’s packet. Faulty 3 can back both values.

<a name="ordered"></a>
## Can two different voters use the same report locally?

Let 1 name 01234, with eligible voters 3 and 4. Consider two honest local checks.

| Voter | Proposed group | Votes | Report |
| ---: | --- | --- | --- |
| 3 | 01235 | 0235 for *x* | 1 names 01234 |
| 4 | 01246 | 0246 for *y* | 1 names 01234 |

Faulty participants 0 and 2 can vote both ways. Honest 1 uses only one label. Neither group contains the other voter. Requiring **ordinary** uses to include both voters does nothing to this pair.

Try a fixed order instead. Allow 3 to use its own matching vote. Let 4 do so only in a group that **also includes 3**. Every ordinary interpretation must include both. This blocks the second row. More generally the later of two distinct local actors has to retain the earlier one. That observation motivates a [proof obligation for ordered voters](leads.md#ordered-local-voters). The order is an experiment beyond the rule with one designated voter.

<a name="comparison"></a>
## Compare five interpretations of the evidence

The [program below](#replay) compares 922 patterns in 425,503 unordered pairs, including each pattern against itself. Each variation uses the same pair count. A conflict means that per-sender actions for two different values can coexist in this model with at most two faults.

| Rule | Pairs admitting opposing values |
| --- | ---: |
| One designated voter | 0 |
| Allow ordinary groups to omit that voter | 864 |
| Let another receiver trust a possibly faulty voter | 10,468 |
| Use the fixed order 3 then 4 where both are eligible | 0 |
| Let both voters act independently | 731 |

A pattern records one [word describing seven positions](guard.md#larger) and the identity of a local voter, or 0 if no exception is needed. In the example with two independent voters the words are `PRPP-P-` and `PRP-P-P`. Each letter P is a matching positive, R a report, and a dash marks an absent participant. The voter can be outside the group. The program adds its actual matching vote there when checking consistency. Except in the remote variant, assigning a fault to a claimed honest local voter disqualifies the comparison.

<a name="availability"></a>
## Now let 4 stay silent at receiver 0

Ordering the voters can eliminate the evidence conflicts above and still **cost the only available fast group**. Here is a synthetic withholding example. Participants 2 and 4 send only to the other members of {1, 2, 4}. Each participant advertises its own distinct proposal. Assume the necessary proposals are validated, the compact references resolve, and recovery has yet to start.

At 1 the first remote proposal comes from 2. Its reserve rule lets it name 13456, which omits 0 and 2. At 3, 5 and 6 the primary 0 arrives first. Each backs 0’s value. These are the first download completion offsets in nanoseconds with common propagation removed. The response can occur later, after queued handlers finish.

| Receiver | First remote advertiser | Download offset | First hint checkpoint | Response |
| ---: | ---: | ---: | ---: | --- |
| 0 | 3 | 246,980 | — | Already chose its own value |
| 1 | 2 | 225,360 | 261,600 | Report naming 13456 |
| 3 | 0 | 240,900 | 341,600 | Vote for 0’s value |
| 5 | 0 | 264,100 | 301,600 | Vote for 0’s value |
| 6 | 0 | 275,700 | 301,600 | Vote for 0’s value |

At 0, votes from 0356 and the report from 1 give just **01356**. The [priority order](guard.md#priority) accepts this use because 2 is absent and 3 present. The single designated voter 3 belongs to the group.

If ordinary uses must keep both 3 and 4, **no group remains**. Receiver 0 has no local exception and cannot switch. Reporter 1 has no four-vote extension. This illustrates loss of one fast acknowledgment. The hypothetical change was never submitted. The [queue example](#queue) makes no claim about eventual recovery or the order observed in an official run.

<a name="limits"></a>
## What still needs a protocol proof

[The timing comparison](experiments-scoring.md#part-comparison) addresses a different question. In 12,000 synthetic pairs, a change that improved one case sometimes worsened the overall score.

A surviving pair is a reason to check the evidence rule. It may require an impossible schedule. Zero pairs leave other questions open. Which honest step stored a vote? Did the participant process it before sending its acknowledgment? What evidence can another honest participant rely on during recovery? The pair checker has no packet queues or retransmissions. It cannot answer those questions or prove termination.

- [Velisarios](papers.md#velisarios) traces stored information to its owner. [Asphalion](papers.md#asphalion) separates the uniqueness of an identifier from what a participant can conclude about its source. Here the reporter fixes a voter, and a separate invariant constrains that voter’s action.
- [Fire!](papers.md#fire) discusses reasoning about another participant’s belief. The [Frugal Byzantine Computing](papers.md#frugal) example separates copied data from the result of checking the environment locally.
- [Bythos](papers.md#bythos) gives a reason to distinguish pending messages from processed ones. Try [changing receipt order](leads.md#vote-before-receipt) while keeping the final messages fixed.

<a name="replay"></a>
## Repeat the comparisons

Use Python 3.10 or newer with no external packages. Save the [larger checker](guard.md#larger) as `roles.py` and the code below as `voters.py` in the same empty directory. Run `python3 -B voters.py > result.json` and compare it with [the recorded results](COMMONS.md#file-voters.json). Each nonzero result includes a first pair, the primary advertisement and the forced faults. An asterisk allows a faulty primary to equivocate.


```python
"""Python 3.10+. Import the evidence-word definitions in the companion guard.md."""
from itertools import product, combinations_with_replacement
import json
import roles

base_rule = roles.accepts


def candidates(i, u, version):
    voter = 3 if 3 in u and i != 3 else 4
    if i in (0, 6) or (i == 1 and 3 not in u) or (i == 2 and 1 not in u):
        return ()
    if voter not in u:
        return ()
    if version in ("ordered", "independent") and voter == 3 and i != 4 and 4 in u:
        return (3, 4)
    return (voter,)


def permits(i, u, q, v, mode):
    # mode identifies the variant and an honest local voter. The caller below
    # records that voter's matching positive even when outside the group.
    version, who = mode
    if i not in u or i not in q or i == 0:
        return False
    order = candidates(i, u, version)
    if who in order:
        earlier = set(order[:order.index(who)])
        if version == "independent" or earlier <= q:
            return True
    if version != "unrestricted" and not set(order) <= q:
        return False
    # The prior usual cases test only the votes of 1 and 2. Restrict the
    # vote argument so that the former four-vote extension cannot fire.
    if base_rule(i, u, q, v & {1, 2}, "priority"):
        return True
    key = 1 if 1 not in u else max(roles.ALL - u)
    return (i in (2, 3, 4, 5) and (i != 2 or 0 not in u)
            and key not in q and q - {i} <= v)


def patterns(version):
    for who in (0, 3, 4):  # 0 denotes no local exception
        for word in roles.words((version, who)):
            if who and (word[who] not in "P-" or not set(word) & set("RB")):
                continue
            yield word, who


def run(version):
    items = list(patterns(version))
    assert len(items) == len(set(items))
    code = {}

    def mask(options):
        # No condition is all ones, including bits for actions added later.
        if options is None:
            return -1
        return sum(1 << code.setdefault(k, len(code)) for k in options)

    def states(item, value, primary):
        word, who = item
        row = roles.actions(word, value, primary, (version, who))
        if who and row[who] is None:
            row[who] = {"vote " + value}
            if primary in (value, "*"):
                row[who].add("mark " + value)
        return tuple(map(mask, row))

    lookup = {(e, x, a): states(e, x, a) for e, x, a in product(items, "xy", "xy*")}
    total = conflicts = 0
    example = None
    for left, right in combinations_with_replacement(items, 2):
        total += 1
        for primary in "xy*":
            bad = int(primary == "*")
            lx, ry = lookup[left, "x", primary], lookup[right, "y", primary]
            for i, (s, t) in enumerate(zip(lx, ry)):
                if not (s & t):
                    bad |= 1 << i
            if bad.bit_count() > 2 or (bad & 1 and primary != "*"):
                continue
            if version != "remote" and any(who and bad >> who & 1 for _, who in (left, right)):
                continue
            conflicts += 1
            if example is None:
                example = dict(x=left, y=right, advertisement=primary,
                               faults=roles.digits(i for i in range(7) if bad >> i & 1))
            break
    assert total == len(items) * (len(items) + 1) // 2
    return dict(patterns=len(items), pairs=total, conflicts=conflicts, first=example)


if __name__ == "__main__":
    roles.accepts = permits
    versions = ["one", "unrestricted", "remote", "ordered", "independent"]
    print(json.dumps({v:run(v) for v in versions}, indent=2))

```

<a name="queue"></a>
## Reconstruct the missing-voter example

Save the next block as `absent.py` and run `python3 -B absent.py`. It applies the local choices in the table to the calculated first arrivals. It takes release offsets, frame lengths, participant order and a serialization charge of 80 ns per byte as inputs. The two non-proposal frames per follower occupy the same links. The calculation lists all groups available at 0 under either vote requirement. It stops there.

```python
"""One synthetic withholding case, seven participants, IDs 0..6. Python 3.9+."""
from itertools import combinations

nodes = set(range(7))
faults, audience = {2, 4}, {1, 2, 4}
assert sum(1 << i for i in faults) == 20
assert sum(1 << i for i in audience) == 22

# Model parameters in ns and bytes. Subtract common propagation from arrivals.
deal = [0, 99000, 94000, 90500, 96000, 95000, 93500]
advert = [194500, 195000, 179500, 177000, 182500, 183500, 183500]
width = [145, 136, 157, 168, 144, 138, 141]
inbox = [[] for i in range(7)]
for i in range(7):
    recipients = (audience if i in faults else nodes) - {i}
    # Nonprimary senders queue two 135-byte frames ahead of the advertisement.
    queue = [(deal[i], 135, False)] * (2 if i else 0) + [(advert[i], width[i], True)]
    end = 0
    for release, size, is_ad in queue:
        end = max(end, release)
        for j in sorted(recipients):
            end += 80 * size
            inbox[j].append((end, i, size, is_ad))

first = {}
for j in sorted(nodes - faults):
    end = 0
    for arrival, i, size, is_ad in sorted(inbox[j]):
        end = max(end, arrival) + 80 * size
        if is_ad:
            first[j] = (i, end)
            break
assert first == {0:(3,246980), 1:(2,225360), 3:(0,240900),
                 5:(0,264100), 6:(0,275700)}
checkpoint = {1:261600, 3:341600, 5:301600, 6:301600}
assert all(first[j][1] < checkpoint[j] for j in checkpoint)

# The integers are names for seven distinct validated values, one per actor.
# Own advertisement already recorded. Use only the local branches hit here.
value = {i:i for i in nodes}
votes = {0:value[0]}  # primary casts for its own proposal
for j in (3, 5, 6):
    assert first[j][0] == 0
    votes[j] = value[0]  # first remote advertiser 0 wins
label = nodes - {0, first[1][0]}  # 1 hears 2 first, uses its reserve report
assert label == {1, 3, 4, 5, 6} and 1 in label
visible = nodes - faults  # neither faulty sender transmits to 0
assert visible == set(votes) | {1}

def groups(order):
    out = []
    for roster in combinations(range(7), 5):
        q = set(roster)
        if not q <= visible:
            continue
        positive = {j for j in q if votes.get(j) == value[0]}
        assert 0 in positive and len(positive) == 4 and q - positive == {1}
        # U02 can serve a roster omitting 2 when priority predecessor 3 is present.
        ordinary = 2 not in q and 3 in q and set(order) <= q
        # Receiver 0 never has the local exception in either variant.
        assert 0 not in order
        if ordinary:
            out.append(roster)
    return out

assert groups([3]) == [(0, 1, 3, 5, 6)]
assert groups([3, 4]) == []
print("First remote advertisements and completion offsets", first)
print("Positive votes at 0", votes, "report by 1", sorted(label))
print("Available groups at 0", groups([3]), "with both required", groups([3, 4]))
```

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
