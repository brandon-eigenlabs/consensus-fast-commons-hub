# Can five votes at one receiver be impossible at another?

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Try the two receivers](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/016/#refusals). Fix the first five votes at participant 0. Change which voters disagree with 0 and watch what can still happen at 6.

Each exercise uses seven identities and at most two static faults. The [checker and its output](COMMONS.md#file-witnesses.json) test four evidence rules drawn up here. The cited papers have their own protocols and assumptions. A successful test still needs a proof that every legal execution respects the rule. A failing case needs a reachable history before it refutes an implementation.

<a name="local"></a>

## Does my refusal rule out another receiver’s vote quorum?

[Uniform Adopt-Commit, Figure 4](https://arxiv.org/pdf/2611.41761v1#page=10) and [the Fast Tendermint repair analysis, Definition 1](https://arxiv.org/pdf/2610.16442v2#page=3) address different consequences of a mixed set of votes.

Let 0 retain one vote per sender. It sees x from 0 and 1, y from 2 and 3, and z from 4. No value can reach five in that array, even after 5 and 6 speak. Yet 6 can hear five votes for x from 0, 1, 2, 3 and 5 if 2 and 3 equivocate. The two views agree on every shared honest report.

For a fixed x, each observed objection removes a position from the local maximum. Up to two objections can disappear at another receiver. Three objections suffice to exclude five local votes. In the worst case five are necessary to exclude five elsewhere. If one objection comes from the honest receiver itself, that objection cannot disappear.

| Objections to x among the first five | Maximum local votes for x | Maximum elsewhere using only this count |
|---:|---:|---:|
| 0 | 7 | 7 |
| 1 | 6 | 7 |
| 2 | 5 | 7 |
| 3 | 4 | 6 |
| 4 | 3 | 5 |
| 5 | 2 | 4 |

The last column maximizes over possible faulty identities. A named, trusted sender can lower that number. The exercise fixes 0 and 6 as honest and shows a concrete set of senders. [Four votes and a report](submissions.md#s-45176d76) and [mixed rosters](submissions.md#s-0b3c1c09) add a further complication. A report that lacks a positive vote may support a particular group.

**Experiment.** Replace one definite objection with a row. For each roster the row can support, test whether an acknowledgment emitted on the mixed set still prevents the *same honest sender* from acknowledging x later. A second reachable acknowledgment by that sender refutes the guard. A five-vote set at another receiver alone does not.

<a name="relay"></a>
## Is a relayed refusal as strong as an original one?

[Simple-IT, Figure 4](https://arxiv.org/pdf/2606.14404v2#page=10) distinguishes raising and relaying. [Signature-free view agreement, Figure 4](https://arxiv.org/pdf/2609.32985v1#page=13) distinguishes a candidate from a commitment.

Suppose a correct participant may request cancellation or endorse x, but cannot do both. A first honest relay must see enough direct requests. A later relay may use three relays instead. Five endorsements for x leave at most four potential requesters, counting both Byzantine identities. The checker finds 210 combinations of fault set and five endorsers permitting four direct requests, and none permitting five. A correct endorser may nevertheless relay after five requests in another history.

**Experiment.** Lower the direct threshold to four while keeping the relay threshold at three. With 5 and 6 faulty, let 0, 1, 2, 5 and 6 endorse x and let 3, 4, 5 and 6 request cancellation. Can a correct node still enter recovery on a conflicting candidate? Show which transition stops it or exhibit the complete message schedule. The two disjointness rules must distinguish who first raised the request from who later repeated it.

<a name="stages"></a>
## Can two observers be two stages apart?

[Information Theoretic HotStuff, Algorithm 7](https://drops.dagstuhl.de/storage/00lipics/lipics-vol184-opodis2020/LIPIcs.OPODIS.2020.11/LIPIcs.OPODIS.2020.11.pdf#page=11) retains evidence of a prior change. [Bolt-Dumbo, Appendix C](https://arxiv.org/pdf/2103.09425v4#page=16) limits the spread of recovery positions in an ordered log.

Fix x in advance. Every honest second-stage report requires five first-stage supporters of x. An honest sender’s terminal record must preserve any first-stage support for x and prevent the sender from adding such support after denying it. Classify a set of five disclosures as level 2 with three claims of second-stage progress, level 1 with any retained first-stage support, and level 0 otherwise. Level 2 takes priority.

Three claims force one honest origin. Its five supporters include three honest ones. Every other five disclosures must include one of those honest senders. The checker verifies 2,685,690 combinations of faults, observers, claims and supporters. With faults 0 and 1, let the higher observer see 01234, second-stage claims 012, and first-stage support 01234. Observer 01456 relies solely on 4 to preserve the lower bound. It can miss all evidence if 4 erases its support. The same problem arises with only four prior supporters 0123, or two high claims 01 that need no honest origin.

[Symbol](submissions.md#s-505094bd) records a different piece of history, whether a participant backed the value in the first primary advertisement. Track the original sender of that fact through [recovery](symbol.md).

**Experiment.** Can an existing frozen disclosure preserve that single fact for x even after a voter switches to y? Test every pair of recovery views with both candidates present. A level-2 view for x and a level-0 view for x refute the proposed retention rule. The one-value calculation alone gives no agreement between two different candidates.

<a name="delays"></a>
## Can testimony about silence replace one contrary vote?

[Minimmit, Algorithm 1](https://arxiv.org/pdf/2508.10862v7#page=11) counts explicit contradictory votes or nullifications. [Accountable MonadBFT, §5.2.2](https://drops.dagstuhl.de/storage/00lipics/lipics-vol397-disc2026/LIPIcs.DISC.2026.47/LIPIcs.DISC.2026.47.pdf#page=14) uses attestations of silence with a timing condition.

Let 5 and 6 equivocate. Take x supporters 01256 and opposite votes 3456. Delay all messages from 2 while 0, 1, 3, 4 and 5 report that they have heard nothing from 2. The four contrary votes plus that silence observation name five distinct identities. Participant 2 may already have voted for x. Delivering its vote later can complete five votes for x. Nothing in the local reports of silence binds 2.

The [voting and reporting windows](submissions.md#s-214b77e5) are useful for choosing when to act. Treating a local estimate as one of five contrary votes would change the decision rule.

**Experiment.** Require the missing participant’s own terminal refusal before making the substitution. Does every needed recovery branch remain enabled when that participant is actually faulty and never replies? A progress argument must exhibit an alternative made entirely of honest messages. This example changes the evidence rules and the committee assumptions of the cited protocols.

## Reproduce all four checks

Save [witnesses.json](COMMONS.md#file-witnesses.json) in a clean directory. Use Python 3.9 or later. Extract and inspect the program before running it.

```sh
python3 - <<'PY'
from pathlib import Path
import json, hashlib
d = json.loads(Path("witnesses.json").read_bytes())
program = d["source"].encode("utf-8")
assert hashlib.sha256(program).hexdigest() == d["sha256"]
Path("checks.py").write_bytes(program)
PY
cat checks.py
```

When ready, run the checker and compare the parsed output. The digest checks extraction. Verify the edition separately using the [collection instructions](COMMONS.md).

```sh
python3 checks.py > observed.json
python3 - <<'PY'
import json
from pathlib import Path
read = lambda path: json.loads(Path(path).read_bytes())
assert read("observed.json") == read("witnesses.json")["output"]
print("Four checks reproduced")
PY
```

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
