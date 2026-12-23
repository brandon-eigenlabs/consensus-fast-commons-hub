# Can one early confirmation compensate for a late vote?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Test which negative replies count](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/032/#upgrades) · [Follow the argument](upgrades.md#release) · [Download code and records](upgrades.json)

One restricted acknowledgment from 3 to 6 saved 4,880 ns in a crash trace. Changing who answered first made the trace possible. It also slowed several partial-delivery traces. Across 1,200 paired synthetic suites the change **increased weighted latency by 3,529 ± 132 ns**. I would retain the ordinary release policy.

<a name="guard"></a>
## What 6 can count

Assume seven participants, at most two static faults and individually authenticated messages without transferable receipts. Let S be {2,3,4,5,6}. A genuine sender fixes a positive vote for a single value or an immutable row supporting a limited family of rosters. In the simplest construction 3 has positive votes for x from 2, 3 and 4 plus 5's row naming S. It lacks 6's report. It may send a provisional acknowledgment for x. Only 6 can count it, after recording its own full commitment to x on S and obtaining ordinary acknowledgments from 2, 4 and 5. Every other receiver waits for the ordinary upgrade from 3. This advances one dependency and retains five signer identities.

Write `against(i,v)` for an ordinary frozen state denying a commitment to v. Write `released(v)` when 3's frozen provisional option is absent or has a different value. A recovery cut for v requires five distinct ordinary negatives. If 3 belongs to the cut, additionally require either `released(v)` or `against(6,v)`. Query the same v in each position.

* A return at genuine 6 precludes the second escape. A genuine provisional sender precludes the first. Any five negatives intersect the return signers in a genuine position. This excludes the cut even if 3 is faulty.
* Once all genuine terminal states arrive, a still-open value has either a genuine ordinary commitment or a genuine provisional receipt with 6 faulty. Otherwise the honest quorum supplies a cut, using 6's negative for any unresolved provisional exception.
* When 6 is faulty there is no support obligation at 6. The three positive positions and the exact report at 5 yield a regular witness for S. This gives agreement with ordinary, alternate, rigid and switching witnesses and three genuine backers including possible rows.

`Restricted.lean` proves these implications and enumeration of open candidates against the original strict witnesses. An independent Lean check imported the [Strict module from Two Rosters](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Strict.lean). Its SHA-256 is `acabf35a7d7bc5213bc0f642ce5c5f63f853e5a5eb4a2e4a918634645a592fbe`. An axiom check of all eight theorems found only standard Lean axioms or no dependencies. A complete implementation still needs packet parsing, refinement, terminal disclosure, validation, progress and later-decision proofs. The extra row labels used for timing below also need their own refinement.

Two races matter. A negative from 3 is safe only after it has frozen its option and can issue no new provisional receipt. If the option travels separately, a recovery view containing 3 must wait for that packet before treating the view as complete. Participant 6 must record an ordinary commitment before returning with a provisional receipt. A subsequent no-commit disclosure from 6 would reopen the second escape. Keep provisional packets separate from the ordinary acknowledgment mask and terminal states.

## Which participants can answer first?

C01 means 0 and 1 are silent. W01 means that pair only sends to an audience A that includes the pair. Call the other participants B. The trial prefers 2 over 1 when 0 is absent. Each action depends on the actor's own checkpoint H and the sequence of received advertisements. Speed and silence establish no safety facts.

In C01 the earliest reply time is 51,301,600 ns. Each extra callback costs 40,000 ns.

| Actor | Prefix | Action | Extra callbacks |
|---|---|---|---:|
| 2 | H | Own positive | 0 |
| 3 | 265 | Positive for 2 | 2 |
| 4 | 2H | Positive for 2 | 1 |
| 5 | H | Compact row omitting 0 | 0 |
| 6 | 52H | Positive for 2 | 2 |

The timing policy additionally requires 3's first two advertisements to come from 2 and 6 and its own vote and 4's received vote to cost at most 73 and 72 bytes, respectively. The provisional packet costs 72 bytes. The upgrade waits until 3 has a full commitment and at least two more callbacks have elapsed, to keep it from becoming another handler at 6.

In a paired example C01 finishes at 151,689,200 ns instead of 151,694,080 ns. C04 and C05 both finish at 151,694,400 ns, erasing the benefit in the class maximum. In W01 with A = {0,1,4}, actor 4 hears `102` before voting for 2. With 4 delayed one extra callback, 3's provisional release moves from 101,444,640 to 101,450,400 ns. The last return moves to 151,728,400 ns, 34,000 ns slower than the comparison protocol on that same audience.

## Conditions on the extra rows

The trial adds three reporter roles. Certificates using any extra label require every other row to be exact and every vote explicit except for the existing reserve tied to an ordinary row. The trial excludes these labels from unresolved alternate, paired and rigid checks and prohibits reserve credit for a tagged origin. The primary's own treatment of a deferred endorsement follows the original rule. The extra labels must remain disjoint from ordinary reports.

| Reporter | Label | Accepting rosters |
|---|---|---|
| 1 | Omit k for k in {4,5,6} | Any five excluding k |
| 5 | Omit k for k in {0,1,2,3,6} | Any five excluding k |
| 6 | Fixed pair of rosters | Only 13456 and 12346 |

If 1 and 5 both omit 6, permit the two together only in 12345. Without that test 01235 and 01245 share 0,1,2,5. With 0 and 2 faulty, both genuine rows can be unbound. The faulty senders can support one value alongside 3 and the opposite value alongside 4. `intersections.py` enumerates 210 distinct unordered roster pairs and all 21 maximum fault sets. Removing the duplicate rule leaves six all-tag overlaps. With the rule there are none.

When two distinct rosters share a genuine tag, the finite check ensures another genuine position supplies a binding positive or an exact row, the latter forcing equality of rosters. A shared genuine tag means both rosters use the new restrictions. For equal rosters or when no genuine tag is shared, the intended reduction assigns each genuine tag to the exact roster where it is used and applies the ordinary comparison to the resulting facts. Old witnesses must never use a genuine tag as an ordinary row, even inside an alternate interpretation. When comparing 3's receipt with 6 faulty, the same reduction treats 5's compatible report as an exact S row. The finite overlap test covers one premise of this proposal. The reduction and its refinement remain proof obligations.

<a name="remove"></a>
## Why four ordinary acknowledgments or two universal rows are risky

Suppose a crash return by k in S on x can coexist with a competing two-wave return on y with the same local openings. Suppose a sender e contributes to k before hearing any post-opening response from d, for e,d,k distinct in S. Name the other two survivors h,p. With compatible independent opening histories and a supported fair continuation, faulty k,h can give e,p their x histories and give d,0,1 their y histories. The missing dependence lets d send only its y response. Stop k,h and continue until genuine 0 returns v. With p,d faulty instead, hide k,h's new traffic from e,0,1 and reproduce v while k receives the x history. With p,e faulty instead, hide k,h's new traffic from d,0,1 and reproduce v while k receives y. Agreement forces x = v = y. This argument assumes that no later contribution needed by k repairs the missing dependence. A provisional message missing only k's own response avoids that assumption.

A different replay concerns two unbound reporters. Let Qx = {X,a,b,A,B} and Qy = {Y,a,b,A,B}, both omitting 0. Suppose a and b can send identical reports in both fast histories before knowing which side is active. Require that the last confirmations need no other last-wave confirmations. Assume compatible openings, nontransferable authentication and a supported fair continuation through a finite return at 0.

```text
Middle   A,B faulty. Present the x history to X,a and the y history to Y,b.
         The genuine reports from a,b support both presentations.
         Delay the opposite side until X,a confirm x and Y,b confirm y.
         Stop A,B. Continue until 0 returns v.
Left     Y,b faulty. Reproduce Middle for 0,X,a. Genuine A,B see x.
         Y,b imitate Middle to 0,X,a while b confirms x to A,B.
         Delay new A,B traffic to 0,X,a through v. A return x forces v=x.
Right    X,a faulty. Swap sides. Genuine A,B see y and a confirms y to them.
         The same return at 0 forces v=y.
```

Requiring the exact five signer identities still permits this second replay. A new transfer of binding evidence, a dependency between last-wave confirmations or a different family of successful histories would require a new argument.

<a name="timing"></a>
## Measurements and a restricted optimization

`results.txt` records the full output. For 1,200 suites with seed 4919, each of 84 paired artificial executions, the estimated class-maximum changes were 0 ns honest, −452 ns crash, +18,146 ns withholding and −46 ns split. The weighted change was +3,529 ± 132 ns. There were 56 wins, one tie and 1,143 losses. The model activated the provisional packet 716 times. All 1,282 nominal openings reached the modeled fast path, as did every sampled run.

The second experiment asks how much freedom remains when B responses stay fixed. For each pair 0,x and each directed actor, choose one policy across audiences containing one to three other recipients. Issue an immediate exact row or issue the target vote at its earliest local advertisement, with the actor's own value already available. Grant the choice knowledge of x even if the first prefix is ambiguous. Allow all rows to match, count the target origin as a reserve when it reports and require three positive or reserve positions. This optimization disables the provisional exception. Other withholding histories use the old timings or the new timings as stated in the output.

`fixed.cpp` evaluates every assignment on each active subset. `minimize.py` reconstructs all fixed masks per designated pair, discards pointwise dominated timing vectors and checks the Cartesian product of survivors. For 800 paired suites the best fixed choice with old timings elsewhere added **6,686 ± 676 ns** to withholding. It selected row senders 56, 56, 15, 15, 16, 15 for pairs 01 through 06. Even granting releases after two callbacks to B senders 3, 4 and 6 whenever the target is among the first two advertisements gave +2,664 ± 589 ns. This grant is generous because a marker could precede the second advertisement. These optima cover the sampled fixed masks and their assumed timings. They do not bound adaptive schedules or other protocols. The ± widths use 1.96 paired standard errors with no selection correction.

<a name="checkpoint"></a>
## A timing constraint on an earlier 4

A separate design kept 1 as backup. It required 4's checkpoint to come first in C01, 1 to precede 2's checkpoint when active, an accelerated 3 to precede 0 at 2 in a five-recipient W03, and 0 to precede 1 at 6 in a six-recipient W1x excluding 0. In this model write Dᵢ for the initial sharing start, P for the primary release in ns and Wᵢ for advertisement width in bytes. Each serialized byte costs 80 ns and Dᵢ is at least 90,500 ns. Assume first-ad downloads are unblocked once the sharing wave passes.

* At 4, the ordinary 3 transmission and download must finish after 301,600 ns. Thus D₃ + 400W₃ ≥ 172,000. A directed 3 reaching 2 behind two earlier copies must beat the second primary upload. Hence P + 160W₀ ≥ D₃ + 86,400 + 240W₃ ≥ 225,800.
* At 2, regular 1 must finish by 261,600 ns. Thus D₁ + 240W₁ ≤ 132,000. In the six-recipient case, if 1's ad release floor is no later than the end of its directed sharing batch, P + 480W₀ ≤ D₁ + 108,000 + 400W₁ ≤ 267,666.7.

Together they imply W₀ ≤ 130.84 bytes, below the encoding's 136-byte minimum. Raising 1's release floor F₁ above that sharing batch also fails if 1 must beat 0 at 6 in a five-recipient W01. The latter requires F₁ + 320W₁ ≤ P + 320W₀ while the six-recipient constraint requires P + 480W₀ ≤ F₁ + 400W₁. That would force W₁ ≥ 2W₀, in conflict with W₁ ≤ 172.92 from 2's checkpoint. Other ordering requirements can evade this conditional obstruction.

<a name="repeat"></a>
## Repeat the record checks and timing study

Save [upgrades.json](upgrades.json) in a fresh directory. The example below extracts the 19 source files, verifies their checksums and compares the finite exercises with the published tables. Inspect the code before running it.

```sh
python3 - <<'PY'
from pathlib import Path
import sys, hashlib, json
a = json.loads(Path('upgrades.json').read_bytes())
d = Path('upgrades')
d.mkdir()
for name, record in a['sources'].items():
    assert Path(name).name == name and name not in ('', '.', '..')
    data = record['text'].encode()
    assert hashlib.sha256(data).hexdigest() == record['sha256']
    with (d / name).open('xb') as f:
        f.write(data)
for name in ('exercise','upgrades','audit'):
    (d/(name + '.json')).write_text(json.dumps(a['facts'][name]))
PY
cd upgrades
python3 - <<'PY'
import subprocess, sys, json
from pathlib import Path
for name in ('exercise','upgrades','audit'):
    observed = subprocess.check_output([sys.executable, '-B', name + '.py'])
    assert json.loads(observed) == json.loads(Path(name + '.json').read_bytes())
    Path(name + ".json").write_bytes(observed)

    print(name, 'OK')
PY
bash run.sh > reproduced.txt
diff -u results.txt reproduced.txt
```

The counts in `exercise.json` compare conditional cuts. The 160 configurations in `upgrades.json` under the extracted directory compare delivery orders and count identities. This small file differs from the full download one directory above it. The final two commands repeat the separate timing study.

To inspect the proof dependencies, set `LEAN_PATH` to include the directory containing the compiled `ConsensusCandidate` of the linked revision and its dependencies. From the extraction directory in that Lean toolchain, run the following commands.

```sh
export LEAN_PATH=".:$LEAN_PATH"
lean -o Restricted.olean Restricted.lean
lean Dependencies.lean
```

The claims cover a receipt from 3 for use only at 6. The [two-recipient table](upgrades.md#targets) and timing policy go beyond those claims.

## Timing assumptions

Run `bash run.sh` with Python 3.10 or later and a C++17 compiler. The script uses an isolated temporary directory and one process at a time. The reference run used Apple clang 21 and Python 3.15. Standard library shuffle implementations may change the sampled draw sequence. `prefixes.py` supplies the finite local prefixes reached by the two schedules. `derive.py` checks prefix consistency and rebuilds the traces. It verifies that a vote for another origin follows an actual advertisement from that origin. The model uses synthetic inputs, approximate compressed lengths, fixed tie ordering and simulated packet service. It omits exceptional resource behavior, arbitrary network schedules and recovery costs. These are research estimates with no official benchmark status.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
