# What remains true when the vote is still hidden?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Imagine a receiver with a reason to rule out a commitment for another value. Does it know the value hidden by an endorser? The answer depends on which implication we are testing.

[Change one assumption](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/028/#hidden) · [Measure the cost of waiting](after-symbol.md) · [Download the finite check and replay](hidden.json)

A roster names five participants whose evidence can justify a local commitment. A row is a report about a group. It has a fixed label and can sometimes be used with a different roster under explicit restrictions. A symbol from 1 promises that its marked vote refers to the primary value that **1** saw. A receiver can see another primary value if the primary is faulty.

<a name="views"></a>
## Two possible votes

Write 01256 for the set of senders 0, 1, 2, 5 and 6. Work with seven participants, two possible faults and three distinct values x, b and z. Take 0 and 2 faulty. Consider the following evidence at receiver 5.

| Sender | Evidence at 5 |
| --- | --- |
| 0 | Advertisement x and vote x |
| 1 | Advertisement b and an unresolved endorsement of the primary value it saw, with a promise never to hide b |
| 2 | Vote x |
| 3 | Vote b |
| 4 | Nothing needed here |
| 5 | Own vote x |
| 6 | Fixed row naming 12356 |

A faulty 0 can show x to 5 and either x or z to 1. Both choices fit the table. Sender 1 can distinguish them. The table at 5 cannot. [Halpern and Moses, §6](https://groups.csail.mit.edu/tds/papers/Halpern/JACM90.pdf#page=12) give separate definitions for an individual view and a joint view. This exercise varies facts outside the table. A stronger claim about indistinguishable executions would require admissible histories with the same complete view at 5.

<a name="maps"></a>\n## Which vote can a comparison change?

The first roster 01256 uses 1’s symbol. The second roster 02356 replaces 1 with 3. Both include three direct x votes from 0, 2 and 5. In this example only 5 among the three is honest. The row at 6 permits both uses. Its original label omits 0 and 4, and neither roster includes 4. The extra requirement at this label needs 0, 1, 2 and 3 together. The first roster lacks 3 and the second lacks 1.

Take the dissenting choice z at 1. To test a different commitment, first fix its proposed value. The assignment used to test it can depend on that value. To compare against an ordinary or switching rival, keep that rival’s genuine positives.

| Rival | Roster used in the comparison | Change in the proof | Evidence kept |
| --- | --- | --- | --- |
| b | 01256 | Map 1’s vote to x | Every genuine b vote, since 1 could not hide b |
| z | 02356 | Map b votes to x | Every genuine z vote, including 1’s |

One fixed map cannot do both jobs while keeping every genuine b and z vote. The first roster requires changing z at 1. The second requires changing b at 3. Among the nine ways to map those two entries into x, b or z, one works for each rival separately and none works for both. This counts restrictions to two entries. There may be many extensions on unused inputs.

Two receivers using the new rule require a different check. When both are in the dissenting case, honest 1’s single advertisement fixes the same b for both. Realize the first receiver’s second roster for x and the second receiver’s first roster for its target y. Map 1’s vote to y and all other b votes to x. The first roster used here omits 1. Outside 1 the second retains its y positives because y differs from b.

These are proof comparisons. The receiver never changes a vote. A full proof also checks positive marks, row exclusions, guards, value origin, every rival type and progress. Compare [Bouajjani and colleagues, §6.1, Lemma 12](https://www.lix.polytechnique.fr/~cenea/papers/icalp2015-journal.pdf#page=20). Their queue proof preserves the labels needed by each violation. Merging both labels in a sequential queue with inputs a, b and outputs b, a erases the inversion. Their assumptions about data independence concern a whole execution.

<a name="drop"></a>\n## Delete one premise

Consider just the ordinary rival 01234 made entirely of explicit positives. Allow 0 and 2 to show the rival any matching vote. Its three honest positions are 1, 3 and 4. Write their votes in this order. Condition on dissent at 1. The first position ranges over b and z, and the other two range over x, b and z. Hold the other observations fixed except for the test being relaxed. In this dissent exercise 1 can have b or z and the other two can independently have x, b or z. There are 18 assignments. When the outsider check is removed, 3 still supplies a vote but the relaxed rule ignores which value it names.

| Exclude a hidden b at 1 | Require b at 3 | Assignments kept | Triples allowing a different unanimous 01234 |
| --- | --- | ---: | --- |
| Yes | Yes | 3 | None |
| No | Yes | 6 | bbb |
| Yes | No | 9 | zzz |
| No | No | 18 | bbb, zzz |

This test isolates the claims about those three senders. The two triples refute those weakened implications at the level of sender facts. They carry no claim of a reachable failure of an existing submission. The empty cell covers one chosen rival and gives no general safety theorem.

<a name="recover"></a>\n## What recovery must supply

With zbb, both checks hold. Suppose 5 commits x and the other honest senders issue terminal no-commit records. Only 5 and the row sender 6 are ordinary honest backers of x. The vote b at 3 did real work in the comparison but did not become a third backer.

A separate counting exercise explains what two backers can buy. Let C be 5 and 6. Form three distinct-sender sets by adding 0, 1 and 3 separately to C. Among the 29 possible fault sets of size at most two, only faults 5 and 6 leave C without an honest member. In that case all three added senders are honest. If the proposed competing outcome requires equal votes at 1 and 3, the disclosed disagreement and 3’s irrevocable no-commit record may exclude it. The protocol still owes the implication from that specific outcome to equal votes. These counts do not certify that either member of C is honest.

<a name="separate"></a>\n## Two independent checks from the literature

- In [Crain, Figure 5 and Lemma 13](https://arxiv.org/pdf/2002.08765#page=13), take fault identities 2 and 3. Let 01234 all send 0 to one receiver. Let 23456 send 1, 1, 0, 1, 1 respectively to another. Honest 4 carries 0 into both. Given the required broadcast support and coin 0, the first view permits a decision while the second supports the coin without deciding on that line. This checks the threshold implication only.
- In one [Gray and Lamport, §4.2](https://lamport.azurewebsites.net/video/consensus-on-transaction-commit.pdf#page=15) Paxos instance, let only A accept Prepared in ballot zero. A ballot-one leader hears from B and C and sends Aborted. Delay those messages. The ballot-two leader hears from A and B, must propose Prepared and gets both acceptances. Now release the older Aborted proposal. Only C accepts it. A later proposal of Aborted can coexist with Prepared being chosen. The ballot-zero manager has a stronger role.

Each example has its own model and fault assumptions. See the [paper on knowledge](papers.md#joint-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/joint-views.md), [the queue argument](papers.md#renaming-violations) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/renaming-violations.md), [auxiliary messages](papers.md#auxiliary-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/auxiliary-views.md) and [transaction commit](papers.md#paxos-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-commit.md).

<a name="repeat"></a>
## Repeat the finite check

Save [the source bundle](hidden.json) as `hidden.json` in an empty folder. Extract the Python exercise with Python 3.10 or later.

```sh
python3 - <<'PY'
import hashlib,json
from pathlib import Path
v=json.loads(Path("hidden.json").read_bytes())
rec=v["sources"]["falsify.py"]
content=rec["text"].encode()
assert hashlib.sha256(content).hexdigest()==rec["sha256"]
with open("falsify.py","xb") as f:
    f.write(content)
PY
cat falsify.py
```

Review the short program. It enumerates assignments, the possible images of two votes, and the fault sets for the recovery example. Run `python3 -B falsify.py` to create `falsifications.json`. The following check compares its full output with the published tables.

```sh
python3 - <<'PY'
import json
with open("hidden.json") as f:
    expected=json.load(f)["facts"]
with open("falsifications.json") as f:
    found=json.load(f)
assert expected==found
print(found["sevenSenderExercise"]["survivingMapCounts"])
PY
```

Expect one admissible map for each rival separately and none for both. This calculation checks a particular implication about sender facts. A Lean certificate has to cover arbitrary values, all fault sets, compatible reports in each reachable state and progress on fair schedules.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
