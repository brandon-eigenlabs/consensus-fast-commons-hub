# When can two rosters use the same row?

Before running the examples, [extract the named experiment files](COMMONS.md#experiment-files) from the signed collections.

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Home](README.md) · [Model](model.md) · [Earlier switch rules](switches.md) · [Evidence check](COMMONS.md#file-strict.json)

A row can fill a missing position without naming a value. If two recipients use the same row on different rosters, which other sender forces them to agree?

For the seven-member rule below, look at **whether each roster contains participant 6**. That one comparison identifies the only row sender who could serve both rosters. The row also forces a common omission. This leaves a second honest participant in the intersection, enough to rule out conflicting values.

The [finite check](COMMONS.md#file-strict.json) finds no conflict in 308,826 comparisons. It also gives four counterexamples to nearby rules. The result concerns compatible evidence at one point in a protocol. It does not establish which evidence an execution can produce, when a participant can decide, or how recovery terminates.

## What a sender can say

Use identities 0 through 6. A fixed set of at most two Byzantine senders can tell different recipients different things. The other senders each have one immutable report. A positive vote carries a value. A row carries its original five-member roster, including its sender. Only the row owner can fill that position. A recipient cannot replace someone inside the roster with a vote from outside it.

Participant 0 is the primary. An honest primary advertises at most one value. A marked positive from an honest sender means that the sender voted for the particular primary advertisement it received. A recipient needs the value-bearing vote when checking that mark. An earlier indication that a vote will follow does not by itself identify the value.

* A **regular** support has five distinct senders and at least three positives for the same value. Its other positions must be admissible rows. When 0 is present, the value must also match 0’s advertisement.
* A **switch** has five distinct nonprimary senders. One sender has its own unmarked positive, which can be for another value. It may acknowledge a new value if the four others supply marked positives for it. This acknowledgment leaves the old report unchanged.

In the check, each support describes the evidence for a proposed commitment. The check permits a switch position even if its owner is faulty. This weakens the test’s assumptions. A genuine switch in an implementation must still be made by its own sender.

## Exactly which rows can be reused?

Write a roster as its members in increasing order. For example, `12356` omits 0 and 4. Senders 1, 4, 5 and 6 may use the exact roster named by their row. The following are their only alternatives.

| Sender | Condition on the original | Alternative roster |
|---|---|---|
| 1 | Omits 0 and 6 | Any roster omitting 6 and containing 1 |
| 4 | Any | None |
| 5 | Omits 0 and *j*, with *j* from 1 through 4 | The roster omitting *j* and 6 |
| 6 | Omits 0 and 1 | Any roster omitting 0 and containing 6 |
| 6 | Any other original | Any roster containing 6 and omitting the smallest nonzero identity missing from the original |

The key for 6 must be a deterministic function of the original. A recipient cannot choose between its two missing identities to fit the reports it has seen.

Compare two **different** five-member rosters. Of the 210 unordered pairs, 136 admit no common row. For the remaining 74, here are all possibilities for a common row from the same honest sender.

| Where 6 appears | Only possible sender | Pairs | Why a second honest participant exists |
|---|---:|---:|---|
| Neither roster | 1 | 10 | Both omit 6 |
| Exactly one | 5 | 4 | Both omit the same *j* |
| Both | 6 | 60 | Both omit the original’s fixed key |

If a pair omits the same participant, both five-member rosters lie inside a set of six. They intersect in at least four positions, at least two honest. The table allows at most one shared honest row. The other honest sender must either supply a common positive or be asked to make incompatible reports.

For equal rosters the reasoning is different. Three positive positions guarantee an honest positive in the first support. The same honest sender must have that same positive in the other support. This is why the check includes a description paired with itself.

## An exact test for other row families

Fix different regular rosters *Q* and *R*. Let *m* be the size of their intersection. Count *c* identities in that intersection for which at least one original row works on both rosters. Count each identity once, however many such originals it has. Let any eligible sender choose independently whether to cast an admissible row or a positive. All other senders can supply unmarked positives, subject to the primary check. Assume two distinct valid values are available.

Under these assumptions, the regular supports force agreement **exactly when c < m − 2**.

* If *c* is smaller, at least one of the *m* − 2 guaranteed honest common identities cannot serve both through a row. A positive fixes its value. A row and a positive from that same honest sender are incompatible.
* Otherwise choose *m* − 2 common senders with usable rows. There are only three or four members in the intersection, so this takes at most two rows. Make the other two common senders faulty. They can give each side its requested positives. Every sender exclusive to one roster votes for that roster’s value. Each side has at least three positives. If 0 belongs to both, it is one of the faults because it cannot be a row. If it belongs to only one, it can advertise that side’s value.

This converse uses the freedom to choose each report independently. A sender rule that couples two reports, requires additional marks or allows only certain local histories can make those witnesses unavailable.

### Testing one more interpretation

The program adds one currently forbidden interpretation at a time. For every affected pair it compares the inequality to a direct search over ordinary positives and rows. They agree on all 1,464 affected pairs across 772 changes. The `extensions.per_sender` field under `output` records the passing pairs as original roster followed by additional target.

| Sender | Individual additions tried | Passed the regular comparison |
|---|---:|---:|
| 1 | 206 | 46 |
| 4 | 210 | 42 |
| 5 | 206 | 41 |
| 6 | 150 | 0 |

**Recheck combinations.** With original `01234`, either 1 or 4 can individually add target `01246`. Adding both admits two different values. Honest 1 and 4 share the two rows, faulty 0 and 2 equivocate, and 3 and 6 vote for opposite sides. This example appears as a separate assertion in the program. Even a passing combination needs independent checks for recovery and progress.

## What changes when a sender switches?

If 0 is honest, at least one of the four marked positives comes from an honest follower. Its vote fixes the switch value to the unique primary advertisement. This settles a comparison with another switch or a regular support containing 0. A regular support excluding 0 shares at least two honest senders with the switch. One is outside the switching position and has a fixed positive.

If 0 is faulty, there is at most one other fault. A switch and any regular support share at least three identities and none of those identities is 0. At least two are honest, again leaving a fixed positive outside the switching position. Two switches both omit 0 and share at least four identities. At least three are honest, so even two different switching positions leave one honest marked positive in common.

The check also examines all 30 single-switch descriptions against all 21 fault sets. In each of the 630 cases at least two marked voters are honest. Excluding any one extra identity, such as a designated symbolic voter, still leaves an honest marked voter. Counting the honest switch owner when available gives at least three honest positions overall. **Three honest positions need not be three matching original votes.** The [recovery discussion](switches.md#switch-recovery) explains why a receiver may need the sender’s actual commitment. A roster-only acknowledgment paired with an old vote can point to the wrong value.

## Four ways to lose the argument

Each change below is applied separately. In every example *x* and *y* are different. Faulty participants supply whatever the respective recipients require.

1. **Accept two positives.** Both supports use `01245`. Faulty 0 and 2 provide both positives for *x* to one recipient and both positives for *y* to another. Honest 1, 4 and 5 supply the same exact rows to both. No honest positive binds either value.
2. **Allow two switches in one roster.** Faulty 0 and 3 can support five positives for *x* in `01234`. Honest 1 and 2 keep unmarked votes for *x*. The roster `12356` also admits a switch to *y* at both 1 and 2 if three marked positives suffice. Honest 5 and 6 saw *y* from 0, and 3 supplies the remaining mark.
3. **Let 5 use every roster omitting its key.** Faulty 0 and 1 join positive 2 for *x* in `01256` and positive 3 for *y* in `01356`. Honest 5 and 6 both sent the original row `12356`. Both rosters omit 4. Under the wider rule both row senders can serve both rosters. The strict rule allows 5 to change rosters only by omitting 6.
4. **Remove the primary binding.** Honest 0 advertises *y*. Suppose its ordinary vote can nevertheless be credited for *x*. Faulty 2 and 3 allow a regular all-positive *x* support on `01234`. Honest 1 keeps an unmarked vote for *x* but can switch to *y* in `12356` using marks from 2, 3, 5 and 6. If a separate invariant already binds 0’s vote to its advertisement, this last witness is excluded.

These are counterexamples to the stated evidence implications. Each can be evaluated without assuming a particular message order. Showing that a real sender reaches those reports requires a separate execution argument.

## Reproduce the comparison

Download [strict.json](COMMONS.md#file-strict.json). It includes the complete Python source and expected output. The following extracts the program and checks the embedded digest. Review the extracted source before executing it. The digest checks consistency inside the file and does not authenticate the publisher.

```sh
python3 - <<'PY'
import hashlib, json, pathlib
data = json.loads(pathlib.Path("strict.json").read_text())
raw = data["source"].encode("utf-8")
assert hashlib.sha256(raw).hexdigest() == data["sha256"]
pathlib.Path("strict.py").write_bytes(raw)
PY
```

Use Python 3.9 or later with assertions enabled. No packages are required.

```sh
python3 strict.py > observed.json
python3 - <<'PY'
import json, pathlib
read = lambda name: json.loads(pathlib.Path(name).read_text())
assert read("observed.json") == read("strict.json")["output"]
print("All comparisons match.")
PY
```

| Rule | Descriptions | Comparisons | Potential conflicts |
|---|---:|---:|---:|
| Strict | 171 | 308,826 | 0 |
| Two positives suffice | 195 | 401,310 | 24 |
| Up to two switches per support | 231 | 562,716 | 1,248 |
| Wider reuse at 5 | 171 | 308,826 | 24 |
| Unbound primary | 171 | 308,826 | 756 |
| Also let 2 and 3 send exact rows | 291 | 892,206 | 0 |

For *m* descriptions the number of comparisons is 21 × *m* × (*m* + 1) / 2. Each pair is tested for two distinct values and one common fault set. Any compatible case with fewer than two faults remains compatible after extending the fault set to two. The script intersects the sets of reports an honest sender could make in each observation, trying both possible common advertisements when 0 is honest. A third advertisement cannot make a previously inconsistent mark legal.

The baseline contains 210,231 regular comparisons, 88,830 regular against switch and 9,765 switch against switch. The first two-positive witness uses identical descriptions. All 1,248 two-switcher conflicts are regular against switch. Counts concern descriptions with a fixed fault set. They are neither probabilities nor counts of network schedules.

**Continue** · [What a delayed observer needs](experiments-recovery.md#part-relay-floor) · [Check the earlier switch proposal](switches.md) · [Quorum families](concepts/quorum-families.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
