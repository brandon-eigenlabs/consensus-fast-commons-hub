# When does a vote with no value count?

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose 1 sends a short message saying it voted for the value advertised by primary 0. The receiver saw 0 advertise x. Does 1’s message count as a vote for x?

In [Strict](submissions.md#s-36d15460), the receiver can use the message under a specific condition. Its group of five **must omit 0**. The group must also contain two other positive votes for x. [Choose the group and faults](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/017/#deferred), then try to make every positive in the group unreliable.

<a name="cases"></a>
## Follow the fault into the count

Fix five positions, three of them positive. Identity 1 occupies one positive position with the short message. Up to two participants out of seven can be faulty.

| Proof case | What follows for 1 | What remains among the positives |
|---|---|---|
| Honest 0, honest 1 | Both receivers see the same advertisement if they receive one. Honest 1 voted for x. | At least 1’s genuine vote |
| Honest 0, faulty 1 | The message tells us nothing about 1’s actual vote. | Of the two explicit voters, at least one is honest |
| Faulty 0 outside the group | An honest 1 may have heard a different advertisement. | At most one other participant can be faulty, so at least one of the two explicit voters is honest |

The receiver does not learn which case it is in. It checks the group, the matching primary advertisement, the deferred message and the other senders’ evidence. The proof accounts for every possible case. In the last case we can replace 1 by 0 in a **proof witness** for three origins. We already know that 0 is faulty. Any honest participant in this new triple is therefore one of the two explicit voters. No message from 0 is added to the actual group.

This argument produces one genuine positive. To prove equality between decisions we also need the intersection argument. If the groups differ, they share at least three names. Sharing a reusable honest report forces a common omission and thus at least four common names. At most one sender can supply such a report for a given pair. If 0 is faulty and outside one group, at most one fault lies in the intersection. Even after setting aside 1, there is an honest common sender. If it supplies a reusable report, the stronger intersection bound gives one more. [Inspect the group pairs](strict.md) and [compare ordinary votes with reports](submissions.md#s-0b3c1c09).

<a name="example"></a>
## Keep 0 inside and the argument fails

Give two observers the following evidence. A dash means the sender is outside that group. Participants 0 and 2 can equivocate.

| Observer | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Left, for x | x | x | x | x | x | – | – |
| Right, for y | y | deferred | y | – | – | y | y |

An honest 1 heard x. The right observer heard y from 0. Counting 1 as a substitute for y while also using 0 puts both faults and the disputed position inside the overlap. Every remaining honest position belongs to just one group. The example is a pair of compatible evidence descriptions for a weaker rule. It makes no claim about what an implementation can schedule.

<a name="enumeration"></a>
## Compare all position patterns

Each string in the [data file](COMMONS.md#file-deferred.json) has seven positions. `P` is an explicit positive and `D` is a deferred vote. `R` is an admissible report with one immutable group label. A switching participant `U` supplies an unmarked vote and needs four other marked positives `M` outside the primary. A separate experiment uses `B`, a report accompanied by its sender’s authenticated input. An absent participant imposes no constraint on that side.

For each unordered pair with repetition the left candidate is x and the right candidate is y. The test considers an honest primary advertising x, an honest primary advertising y, and a faulty primary. It intersects the possible honest actions for each person. Empty intersections force faults. Participants forced faulty on either side count toward the same limit of two. A case with honest 0 cannot force 0 faulty. An unconstrained third value can be renamed to x without losing a witness under these rules.

| Rule | Position patterns | Pairs | Pairs allowing conflicting evidence |
|---|---:|---:|---:|
| Strict | 346 | 60,031 | 0 |
| Allow 0 inside the deferred group | 416 | 86,736 | 2,829 |
| Drop the advertisement check for the deferred vote | 346 | 60,031 | 3,258 |
| Require just two origins | 486 | 118,341 | 160 |
| Permit the three-group report below with its own authenticated input | 368 | 67,896 | 0 |
| Let the same report count for an arbitrary input | 368 | 67,896 | 12 |

In the third row, faults 2 and 3 can support both candidates. Participant 1 can honestly vote for x while another observer uses its message to support y. In the fourth row, faults 0 and 4 supply both explicit positives for the group 01234. The remaining three senders can give identical reports to both observers.

<a name="three"></a>
## One report, three groups

Consider a variation in which 1 names 12346. The report may also serve 12345 or 01234. Each pair shares four identities. The two pairs that include 12346 and a group without 6 both lack 5 on one side. That prevents participant 5 from supplying a second shared report. When neither group contains 6, only 1 may supply a shared report.

In 12345 and 12346 this particular report can supply a third origin for x if the observer also has 1’s own authenticated advertisement of x and two explicit positives. The advertisement is a different fact from a vote. In a single group with faults 4 and 5, the two observers might receive the same reports from 1, 2 and 3 and opposite votes from 4 and 5. A fixed input at honest 1 rules out counting its report as an origin for both values. The last line of the table drops exactly this binding.

For a broader view of the proof, [threshold decomposition](papers.md#threshold-decomposition) helps distinguish counting from membership. [Paxos Made EPR](papers.md#paxos-epr) suggests recording the enduring facts behind a derived relation. [Stellar verification](papers.md#verified-stellar) and [heterogeneous quorum systems](papers.md#heterogeneous-paxos) raise a separate question about which observers must agree. Their failure assumptions differ. No quorum axiom from those papers is presumed here.

<a name="performance"></a>
## Does the deferred option save time?

In 9,000 paired model suites, adding just the deferred option improved 424 scores, tied 8,576 and worsened none. The mean change in the weighted maximum was −141.38 ns. Comparing the entire Strict design against [Stagger](submissions.md#s-b5dd9db7) gave 7,466 improvements, 50 ties and 1,484 regressions, with a mean change of −3,282.95 ns. The public execution of Strict took 121,616,784 ns and Stagger took 121,615,568 ns.

Each model suite uses matched simulated inputs. Scores aggregate the maxima of four behaviors, giving twice the weight to honest behavior. A negative difference favors Strict. The table of differences in [deferred.json](COMMONS.md#file-deferred.json) records results from a queue and validation model that approximates early decisions. It omits general recovery. The same model supported schedule selection. These counts do not give a prediction interval for an official score. [Compare earlier paired experiments](schedules.md) and the [new pacing study](submissions.md#s-418b1908).

<a name="pacing"></a>
## Does a backup delay transfer from one design to another?

[One proposal](submissions.md#s-418b1908) delays the backup vote at 1 by 50 microseconds when a nonprimary advertisement arrives before 0. It delays 2 by 15 microseconds after 1 then 0. [Another](submissions.md#s-d956fac3) tunes 1 according to the preceding sender and also delays certain votes at 3 and 4. Both competition notes compare against Stagger. The table below asks what happens when these delays are applied to Strict.

| Rule applied to Strict | Faster | Tied | Slower | Mean change in weighted ns |
|---|---:|---:|---:|---:|
| First proposal | 92 | 1,109 | 799 | +767.65 |
| Second proposal | 86 | 1,103 | 811 | +706.07 |
| Second proposal, just 1 | 55 | 1,350 | 595 | +546.48 |
| Second proposal, just 2 | 65 | 1,831 | 104 | −15.78 |
| Second proposal, just 3 and 4 | 35 | 1,703 | 262 | +190.81 |

These are 2,000 additional paired withholding suites from a synthetic model, initialized with 718924753. The weighted change is one fifth of the difference in the worst withholding latency. It assumes the other three behavior maxima stay fixed. The approximate 95% sampling margin for the result for 2 alone is ±19.06 ns. A small mean gain can coexist with more losses than wins. In the other rows a large delay sometimes moves a backup vote behind the votes for the primary even when an observer will need the backup.

<a name="reproduce"></a>
## Reproduce the checks

Save [deferred.json](COMMONS.md#file-deferred.json) in a clean directory. With Python 3.9 or later, extract and inspect the program.

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib, json
d = json.loads(Path("deferred.json").read_bytes())
source = d["source"].encode()
assert hashlib.sha256(source).hexdigest() == d["sha256"]
Path("checks.py").write_bytes(source)
PY
cat checks.py
```

Run the program to repeat the logical enumeration. The second command compares its output and summarizes the recorded timing histograms. It does not regenerate traffic.

```sh
python3 checks.py > observed.json
python3 - <<'PY'
from pathlib import Path
import json
d = json.loads(Path("deferred.json").read_bytes())
assert json.loads(Path("observed.json").read_bytes()) == d["output"]
for key in ("versusWithoutDeferred", "versusStagger"):
    rows = d["model"][key]
    n = sum(count for _, count in rows)
    assert n == d["model"]["suites"]
    print(key, sum(delta * count for delta, count in rows) / n)
PY
```

The test omits local guards, delivery, validation, acknowledgment conditions, refinement and recovery. A zero count concerns two certificates under the stated rules. The [frozen challenge](model.md) demands more, including safety for all permitted committee sizes and probabilistic liveness.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
