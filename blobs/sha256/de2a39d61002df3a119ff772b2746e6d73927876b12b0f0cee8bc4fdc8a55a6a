# Which vote prevents two reports from hiding a disagreement?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Consider two groups of five. Both groups accept a report from 1 and reuse another report from 4. The other three participants in each group vote for its value. Can the groups still disagree?

Take groups **01234** and **01246**. Participants 0 and 2 can be faulty and vote both ways. Participants 1 and 4 can be honest and send the same neutral reports to everyone. Only 3 votes for *x* alone and only 6 for *y* alone. An extra condition that requires a matching vote from 6 leaves this assignment intact. Requiring **4’s** matching vote when 1 supplies a report blocks it. Either side can enforce the rule. An honest 4 cannot both vote and supply the second report. If 4 is faulty, the other three common positions include at least two honest participants.

This is the regular-support question from [the two-report example](strict.md). We allow neutral reports only from 1 and 4, with both reports naming 01234. The [first program](#families) checks all eight ways of requiring one of the other four positions to have voted on one side. Only the two tests requiring 4 rule out every conflicting pair. This example helps explain a larger [experiment with ordered omissions](#priority). [Change the requirements in the reader](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/019/#guard).

<a name="shapes"></a>
## When can a report cover a fourth group?

In [Triangle](submissions.md#s-3cefc635) a report from 1 naming 12346 can help with 12345 and 01234 as well. Label each group by the two participants it leaves out. The three labels are **05**, **06** and **56**. Every two labels share one omitted participant. All three together have none in common.

With the reporter fixed, there are 15 ways to omit two of the other six participants. Put an edge between two choices when their groups have four members in common. This gives the Johnson graph on pairs of six points. The [classification of its maximal cliques](papers.md#johnson-cliques) gives only two possible shapes.

| Shape | Maximal families | Groups per family | Can a fourth group join this triple? |
| --- | ---: | ---: | --- |
| Star, with one fixed omission | 6 | 5 | Yes, for a triple like 02, 03, 04 |
| Triangle, on three points | 20 | 3 | No, for a triple like 05, 06, 56 |

To see why, suppose two pairs are *ab* and *ac*. Any other pair meeting both must contain *a* or be *bc*. Adding *bc* excludes every pair other than these three. If no pair lacks *a*, every pair through *a* can be included. The program checks all 32,768 subsets, including the empty one.

This classification limits **one immutable label** under a four-person overlap condition. A participant may choose among many different initial labels. Separate families can share a position even when the one-label test succeeds. Requiring particular votes deals with this second problem.

<a name="priority"></a>
## Give one reporter priority when two can serve the same groups

Write **Uij** for the group missing *i* and *j*. Use the following rules to test a five-person group **q**. The report states one fixed original group **u**. An honest sender can make the same report available to many receivers. It cannot change the label or also send a positive vote.

1. Any nonprimary reporter can supply its own group. In the other rules, the proposed group and the label must contain the reporter. These tests are for group membership. Using a report to establish an origin has additional conditions.
2. Participant 1 keeps the Triangle option and the option to use U06 on groups missing 6. For a label U0*k* with *k* in **3, 2, 4**, it can serve a group when *k* is the first of those three missing from the group. Participant 2 can use U01 on groups missing 1.
3. When 6 uses U12 or 5 uses U01 on a different group missing 1, require an explicit matching vote from 2 if 0 and 2 belong to the group. When 5 or 6 uses U0*k* from the priority list on another group missing *k*, require the vote from 1 if 0 and 1 belong and *k* has priority there. These alternate uses at 5 require 6 to be absent. The program also includes the earlier rules for the other labels at 5 and 6.
4. There is a separate way to use one report when **all four others have voted for the value**. For a reporter in 2 through 5, require that the greatest omitted participant in the original group is still absent. At 2 require the original group to omit 0 as well. The other four votes exclude a second honest shared reporter in that group.
5. Require three sources for the value. A group omitting 0 may count one special source. A deferred vote at 1 uses the advertisement from 0. A designated report can count when its sender advertised the value. At 1 the eligible reports are U02, U03, U04 and U05. When 1 is absent, 2 can supply U01 instead. A report carrying no such evidence may still fill a position.

In the comparison below, **P** is a direct positive, **R** a report filling a position, **B** a report bound to the sender’s own advertised value, and **D** a deferred endorsement. A dash leaves the sender out. We also compare the [switch rule](switches.md) with four marked positives **M** and an unmarked position **U**. The columns in a word run from sender 0 through 6.

<a name="vote"></a>
## Remove the explicit vote at 1

| Candidate | Word | How the same reports can enter |
| --- | --- | --- |
| *x* | `PRPP-R-` | 01235 omits 4 and 6. Reporters 1 and 5 both name U04. |
| *y* | `-BPP-RP` | 12356 is U04. Reporter 1 also advertises *y*. |

Faulty 2 and 3 can back both values. Participant 0 advertises and votes for *x*. Participant 6 votes for *y*. In the first group, 4 has priority because 3 and 2 are both present. To reuse 5’s report there, 1 must supply an actual positive for *x*. This is incompatible with its honest report. There are **49** pairs of words admitting an assignment if we drop this vote condition.

<a name="order"></a>
## Let 1 ignore priority

| Candidate | Word | Omitted pair |
| --- | --- | --- |
| *x* | `PRP--PR` | 34 |
| *y* | `PR-P-PR` | 24 |

Suppose 0 and 5 are faulty. Reporters 1 and 6 both name U04. Participant 2 can back *x* and 3 can back *y*. In each group 4 is missing but an earlier member of the list is also missing. The rule for 6 therefore does not demand a vote from 1. The matching condition for 1 has to exclude **both** groups from its U04 family. Letting 1 ignore the order while retaining 6’s existing vote condition admits **16** pairs.

<a name="results"></a>
## What the search can establish

| Rule | Unordered pairs of words | Pairs admitting opposing values |
| --- | ---: | ---: |
| Triangle | 67,896 | 0 |
| One extra key at 1, U01 at 2 and the four-vote option | 76,245 | 0 |
| Full ordered rule | 85,078 | 0 |
| Drop the vote requirement at 1 | 85,078 | 49 |
| Drop the vote requirement at 2 | 85,078 | 23 |
| Ignore priority at 1 | 85,078 | 16 |
| Remove the four-vote requirement from the extra option | 85,078 | 610 |
| Remove its shared omission requirement | 85,078 | 1,986 |

The full check compares 412 words in pairs including each with itself. Interchanging the two candidate names makes the other direction redundant. For each pair, try an honest 0 advertising *x* or *y*, and a faulty 0 who can equivocate. For each sender, intersect the two sets of actions. An empty intersection forces a fault. A pair counts once if at most two faults suffice, even if several assignments work.

A word represents many sets of messages. A **P** can be an ordinary or a marked positive. For an honest 0, the latter must follow its advertisement. The checker allows a switcher’s old vote to have either value. It also permits an honest sender to select any admissible report without checking that an arrival order caused that choice. A surviving pair is a gap in this evidence test. Deciding whether a protocol can produce the pair requires separate analysis of event order, local validity and commitments. The check cannot establish progress, the authenticity of messages in reachable states, or safety through recovery.

[Quoracle](papers.md#quoracle) suggests a next measurement. For each order of arrivals, delay one responder and recompute which groups are available. Compare the extra waiting time with the cost of requiring a specific explicit vote. [Small Byzantine Quorum Systems](papers.md#small-bqs) offers a comparison between matching replies and independently checkable evidence. [Cheap Paxos](papers.md#cheap-paxos) explains why a full command can still matter when its hash already identifies it. A neutral report leaves even the choice of value open.

<a name="families"></a>
## Check the two shapes and eight vote tests

Save the following as `overlap.py` in an empty working directory and run `python3 -B overlap.py`. It writes `overlap.json`. The second program checks the larger rule independently.

```python
"""Finite comparison of two different regular supports. Excludes switches and deferred votes."""
from itertools import combinations,product
from collections import Counter
from pathlib import Path
import json
V=frozenset(range(7))
D=V-{1}
edges=[frozenset(e) for e in combinations(sorted(D),2)]
def encode(S):
    return ''.join(map(str,sorted(S)))
# Each family is a subset of the 15 possible omitted pairs.
maximal=set()
sizes=Counter()
for mask in range(2**len(edges)):
    fam=frozenset(e for k,e in enumerate(edges) if mask&(1<<k))
    if not all(len((V-a)&(V-b))==4 for a,b in combinations(fam,2)):
        continue
    sizes[len(fam)]+=1
    if all(any(len((V-e)&(V-f))!=4 for f in fam) for e in edges if e not in fam):
        maximal.add(fam)
stars={frozenset(e for e in edges if i in e) for i in D}
triangles={frozenset(e for e in edges if e<=set(t)) for t in combinations(D,3)}
assert maximal==stars|triangles and (len(stars),len(triangles))==(6,20)
triangle=frozenset(frozenset(map(int,x)) for x in ('05','06','56'))
assert triangle in maximal
assert sorted(encode(V-e) for e in triangle)==['01234','12345','12346']
Q,R=[frozenset(map(int,s)) for s in ['01234','01246']]
def subsets(S,n):
    return [frozenset(c) for k in range(n+1) for c in combinations(sorted(S),k)]
def conflicts(guard_at,guard_by):
    found=[]
    for F,rows_q,rows_r in product(subsets(V,2),subsets({1,4},2),subsets({1,4},2)):
        # Every named row carries original Q. Only 1 and 4 may reuse it here.
        # Everyone else is positive on its side for that side's requested value.
        if (Q&R)-F != (rows_q&rows_r)-F: continue # honest immutable report
        if 0 in Q&R and 0 not in F: continue # incompatible primary advertisements
        assert min(len(Q-rows_q),len(R-rows_r))>=3
        if guard_at is not None:
            rows=rows_q if guard_at==Q else rows_r
            if 1 in rows and guard_by not in guard_at-rows:continue
        found.append((encode(F),encode(rows_q),encode(rows_r)))
    return found
checks={f'{encode(G)} requires {j} positive when 1 is a row':conflicts(G,j) for G in [Q,R] for j in sorted(G-{1})}
assert conflicts(None,None)==[('02','14','14')]
assert all((not rows)==('requires 4 positive' in k) for k,rows in checks.items())
summary={'families_tried':2**len(edges),'pairwise_four_by_size':dict(sorted(sizes.items())),
 'maximal':{'stars':len(stars),'triangles':len(triangles)},'triangle':sorted(encode(V-e) for e in triangle),
 'conflict_tuples':['faulty','row senders in 01234','row senders in 01246'],'unguarded':conflicts(None,None),'guards':checks}
Path('overlap.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
print(summary)
```

<a name="larger"></a>
## Compare all 412 words

Save this second block as `roles.py`. It uses the Python standard library and requires Python 3.9 or later. Download the [recorded results](COMMONS.md#file-guard.json) and run the following check in the same directory. It compares parsed JSON objects and tolerates different indentation.

```sh
python3 -B roles.py > my-results.json
python3 -c 'import json; assert json.load(open("my-results.json")) == json.load(open("guard.json"))'
```


```python
"""Explicit positives and common omissions. Python 3.9 or later.

Each word has one character for each sender. We compare opposing candidates
x and y using two words and one common pattern of possible faults. We test
per-sender consistency. This is an abstraction, not an execution search.
"""
from collections import Counter
from itertools import combinations, combinations_with_replacement
import json

ALL = frozenset(range(7))
FIVE = tuple(map(frozenset, combinations(sorted(ALL), 5)))
TRIANGLE = ALL - {0, 5}


def digits(s):
    return "".join(map(str, sorted(s)))


def priority(mode):
    if mode == "triangle":
        return ()
    if mode == "single":
        return (2,)
    return (3, 2, 4)


def accepts(i, u, q, votes, mode):
    """An honest sender i names u. The recipient needs support on q."""
    if i not in u or i not in q or i == 0:
        return False
    if u == q:
        return True
    omit = ALL - u
    keys = priority(mode)
    if mode != "triangle":
        # One reporter, four direct matching votes. No symbol here.
        plenty = q - {i} <= votes or mode == "relax-single"
        if i in (2,3,4,5) and (i != 2 or 0 in omit) and plenty:
            if max(omit) not in q or mode == "drop-omission":
                return True
    if i == 1:
        if u == TRIANGLE:
            return 6 not in q and (0 not in q or 5 not in q)
        if 0 in omit:
            key = max(omit)
            if key in keys:
                higher_present = set(keys[:keys.index(key)]) <= q
                return key not in q and (higher_present or mode == "ignore-priority")
            return key == 6 and 6 not in q
        return False
    if i == 2 and keys and omit == {0,1}:
        return 1 not in q
    if i not in (5,6):
        return False
    if keys and (i, digits(omit)) in ((5,"01"),(6,"12")):
        if 1 in q or (i == 5 and 6 in q):
            return False
        return 0 not in q or 2 not in q or 2 in votes or mode == "skip-vote-2"
    if 0 in omit and max(omit) in keys:
        key = max(omit)
        if key in q or (i == 5 and 6 in q):
            return False
        active = set(keys[:keys.index(key)]) <= q
        return not active or 0 not in q or 1 not in q or 1 in votes or mode == "skip-vote-1"
    if i == 5 and (0 not in omit or 6 in q or 6 in omit):
        return False
    k = 0 if i == 6 and omit == {0,1} else min(omit - {0})
    if keys and (k == 1 or k in keys):
        return False
    return k not in q


def bound(i, mode):
    names = {TRIANGLE} if i == 1 else set()
    if priority(mode):
        if i == 1:
            names.update(ALL - {0, k} for k in priority(mode))
        if i == 2:
            names.add(ALL - {0,1})
    return names


def words(mode):
    for q in FIVE:
        def spelling(roles, default="P"):
            return "".join(roles.get(i, default) if i in q else "-" for i in range(7))
        for n in range(3):
            for rows in combinations(sorted(q - {0}), n):
                roles = dict.fromkeys(rows, "R")
                yield spelling(roles)
                if 0 in q:
                    continue
                if 1 in q and 1 not in rows:
                    yield spelling(roles | {1:"D"})
                k = 1 if 1 in q else 2
                if k in q and k not in rows:
                    direct = q - set(rows) - {k}
                    if any(accepts(k, u, q, direct, mode) for u in bound(k, mode)):
                        yield spelling(roles | {k:"B"})
        if 0 not in q:
            for i in sorted(q):
                yield spelling({i:"U"}, "M")


def actions(word, x, ad, mode):
    # ad is the value advertised by an honest 0, or * when 0 is faulty.
    q = frozenset(i for i, k in enumerate(word) if k != "-")
    v = frozenset(i for i, k in enumerate(word) if k == "P")
    binds = ad in (x, "*")
    states = []
    for i, k in enumerate(word):
        if k == "-":
            s = None
        elif k == "P":
            s = {"vote "+x} | ({"mark "+x} if i and binds else set())
        elif k == "M":
            s = {"mark "+x} if binds else set()
        elif k == "D":
            s = {"mark x","mark y"} if ad == "*" else {"mark "+x}
        elif k == "U":
            s = {"vote x","vote y"}
        elif k in "RB":
            rosters = bound(i, mode) if k == "B" else FIVE
            values = x if k == "B" else "xy"
            s = {"row "+digits(u)+" "+a for u in rosters for a in values
                 if accepts(i, u, q, v, mode)}
        else:
            raise ValueError(k)
        states.append(s)
    if not binds and (0 in q or "D" in word):
        states[0] = set()
    return states


def compare(mode):
    descriptions = list(words(mode))
    assert len(set(descriptions)) == len(descriptions)
    facts = {(d,x,a):actions(d,x,a,mode)
             for d in descriptions for x in "xy" for a in "xy*"}
    def kind(d):
        return next((k for k in "DBU" if k in d), "P")
    def matches(s,t):
        return t if s is None else s if t is None else s&t
    total = hits = 0
    example = None
    kinds = Counter(map(kind, descriptions))
    for x,y in combinations_with_replacement(descriptions, 2):
        total += 1
        for ad in "xy*":
            bad = {0} if ad=="*" else set()
            common = [matches(p,q) for p,q in zip(facts[x,"x",ad], facts[y,"y",ad])]
            bad.update(i for i,s in enumerate(common) if s == set())
            if len(bad)>2 or (0 in bad and ad != "*"):
                continue
            hits += 1
            if example is None:
                sample = ["fault" if i in bad else min(s) if s else "-"
                          for i,s in enumerate(common)]
                example = dict(x=x,y=y,faults=digits(bad),advertisement=ad,actions=sample)
            break
    assert total == len(descriptions)*(len(descriptions)+1)//2
    return dict(types=kinds, pairs=total, compatible=hits, example=example)


if __name__ == "__main__":
    modes = ("triangle", "single", "priority", "skip-vote-1", "skip-vote-2",
             "ignore-priority", "relax-single", "drop-omission")
    results = {m:compare(m) for m in modes}
    print(json.dumps(results,indent=2,sort_keys=True))
```

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
