# When the last receiver already has five witnesses

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Try the labels](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/034/#anchors) · [Read the argument](anchors.md#labels) · [Download the checks](late-clock.json)

Four remote acknowledgments have arrived. The last receiver can now certify the same value and freeze an ordinary state. Can it count itself immediately? In one queue experiment, charging 40,000 ns for this step turned an average saving of 42 ns into a loss of 472 ns.

<a name="rules"></a>
## How does this situation arise?

Participant 4 processes two validated advertisements from 1 and 2 before the primary's message. Under [Two Rosters](https://github.com/Layr-Labs/consensus-fast-public/commit/95d14a1affca151ddbf0b6b252e7f0f700e7e15c), it may still have to wait for a checkpoint. The trial lets it vote for 1 sooner. When 4 sends a short reference in this case, a charged hash call spaces it by 500 ns. Sender 5 can issue a report labeled 02356 before its own checkpoint. Each digit names one member of the roster.

If 4's vote differs from the primary's x, its vote cannot help certify x. But 4 can check the primary's advertisement, actual x votes from 0, 2 and 3, reports from 5 and 6 with the prescribed labels and the entire ordinary support rule on 02356. It can then acknowledge that group explicitly. Its own position is outside the group.

The [late receiver](anchors.md#labels) uses a different argument. It has a genuine positive, all four other acknowledgments in 03456 and two exact labels. From the labels and the remaining evidence it can establish the existence of an ordinary certificate, possibly for a different group. It must freeze its own state on 03456, count that position once and keep the state available for recovery. [Skipping the write](anchors.md#cases) can leave a quorum of negative replies.

<a name="timing"></a>
## What one extra callback could cost

In a crash example with 0 and 6 absent, 4's 72-byte frame starts at 51,342,100 ns instead of 51,381,600 ns. It overtakes two 136-byte frames on the way to 2. Participant 2 finishes the last vote 19,980 ns earlier. Participant 5 finishes its last acknowledgment that much earlier too. The first section of `trace.log` records the queue order. The times exclude the same 10,000 ns initialization on each side.

Compare the trial with the Two Rosters model over 1,800 paired suites. Each suite covers all 21 designated pairs for each of four behaviors. Record the maximum completion time for each behavior, count the honest maximum twice and divide the sum by five, rounding up once to whole nanoseconds. In the five recorded comparisons all 30,600 suite totals were divisible by five. Rounding made no difference in those runs. Each entry is trial minus control in nanoseconds, with 1.96 times the paired standard error. A negative mean is faster.

| Version | Mean change | Faster | Same | Slower |
| --- | ---: | ---: | ---: | ---: |
| 500 ns spacing, local state counted immediately | −42.387 ± 18.797 | 126 | 1,630 | 44 |
| No added spacing | +194.304 ± 47.821 | 119 | 1,535 | 146 |
| 1,500 ns spacing | −42.276 ± 18.787 | 126 | 1,630 | 44 |
| 500 ns spacing, fixed 40,000 ns completion cost | +471.538 ± 73.210 | 110 | 1,441 | 249 |

The `short` count in the replay records a 72-byte vote from participant 4 at the specified launch. With zero spacing, votes of other lengths can share the launch time. The verifier aligns the 51 history groups in the 500 ns and zero-spacing samples by key. For seed 7920321, both samples must have the same trial and short-vote counts in every group. In the C06 history, 1,353 of the 1,800 votes met both conditions. The timing and weighted results use completion times independently of this diagnostic.

In the last row, the model represents one extra callback with a fixed cost. At a successful late close, `candidate.py` adds one CPU interval to the completion time when `waitOwn` is enabled. It leaves the message queue unchanged. This test cannot tell how an enqueued callback would interact with other work.

In a separate sample of 8,100 paired suites, the trial with 500 ns spacing and immediate counting saved **57.141 ± 9.746 ns** on average. It won 554 comparisons, tied 7,369 and lost 177. The crash and withholding maxima fell on average by 138.094 and 147.610 ns. The honest and split-brain maxima stayed fixed. The three histories below explain all 406 slower individual executions among 680,400. The audience lists the recipients of both limited broadcasts, including their senders 1 and 2.

| Withholding audience | Late receiver | Executions | Effect on completion time |
| --- | ---: | ---: | --- |
| 012356 | 4 | 429 | All tied |
| 012456 | 3 | 404 | All tied |
| 123456 | 0 | 406 | All slower by 16,916.059 ns on average |

A separate local clock would charge the last step in all three histories. Many of the delays then affect the maximum even if the change at 4 saves time elsewhere. A useful follow-up is to [change the chosen roster at the sender without changing the frame length](anchors.md#order).

The experiment uses projected values, sampled validation order and approximate frame lengths. It covers a bounded path and omits general recovery. It isolates the reserve changes from the restricted offer in [Count Once](submissions.md#s-e9199953). Neither the model nor these intervals predict the service's keyed score.

<a name="repeat"></a>
## Repeat the calculations

Verify the [approved inventory](COMMONS.md) and the downloaded file against its entry first. Internal hashes alone cannot authenticate a package. Leave Python assertions enabled. The extractor and each supplied Python script stop if optimization disables these checks. Save [the source and records](late-clock.json) as `late-clock.json` in a clean directory. Inspect the scripts. The following extractor and the finite checks use Python 3.10 or later and its standard library.

```sh
(
python3 - <<'PY' || exit 1
from pathlib import Path
import hashlib, json
if not __debug__:
    raise RuntimeError('Run Python without optimization')
bundle = json.loads(Path('late-clock.json').read_bytes())
timing_files = set((
    'PROOF.md README.md all.log candidate.py common.h '
    'derive.py evidence.py fresh.log more-spacing.log no-spacing.log '
    'opening.py openings.log paced.py replication.log rigidguard.h '
    'rigidmode.h rigidorder.h run.sh self-loop.log sharp.in '
    'tables.sha256 test.cpp trace.cpp trace.log verify.log '
    'verify.py witness.cpp'
).split())
lean_files = set((
    'AuditDelivery.lean Axioms.log Axioms35.lean README.md run.sh '
    'sources.sha256'
).split())
for group, expected in (('timing', timing_files), ('lean', lean_files)):
    if set(bundle[group]) != expected:
        raise ValueError('unexpected file set')
    folder = Path(group)
    folder.mkdir()
    for name, record in bundle[group].items():
        if not name or name != Path(name).name or name.startswith('.') or chr(92) in name:
            raise ValueError('unsafe file name')
        data = record['text'].encode()
        if hashlib.sha256(data).hexdigest() != record['sha256']:
            raise ValueError('digest mismatch')
        with (folder / name).open('xb') as output:
            output.write(data)
PY
(cd ./timing && python3 -B paced.py && python3 -B evidence.py &&
 python3 -B derive.py > openings.new && diff -u openings.log openings.new &&
 python3 -B verify.py)
)
```

For a full replay, run `sh timing/run.sh`. The C++ checks require assertions. Compile without NDEBUG. The script uses a C++17 compiler, checks 8,932 participant openings in 1,282 histories, rebuilds the timing programs and compares their output with the supplied logs. The reference logs use Apple Clang and libc++. A different implementation of shuffle may produce different samples and stop the comparison. In that case use the short checks above for the supplied logs and report your local sample separately. Do not treat a differing replay as a match. The control label `ss30a` in the development files refers to Two Rosters. The timing folder's proof plan predates the complete implementation.

<a name="audit"></a>
## Check the implementation separately

The account used to prepare this library submitted Count Once and Two Rosters. See [editor participation](index.md#editor-participation) for the entire set. The editor’s replay checks reproducibility within the same project. The `lean` folder contains separate fixtures for [Count Once](submissions.md#s-e9199953). Use [revision b20c8d3103094e32074f4820e8e9c958e585563b](https://github.com/Layr-Labs/consensus-fast-public/tree/b20c8d3103094e32074f4820e8e9c958e585563b). On December 24, 2026 the GitHub archive was accessible without credentials and the candidate matched the recorded submission digest. This revision is outside the promoted branch and may become unavailable. If you cannot obtain the exact source, report this check as unavailable.

Inspect the project, build files and dependencies before executing anything. Use an isolated, clean checkout of this revision, the pinned dependencies and Lean 4.35.0. From the project root, set `FIXTURES` to the absolute path of the extracted `lean` directory. Then run

```sh
lake build ConsensusCandidate.Liveness.DasLiveness ConsensusCandidate.Specs.ICGImpl &&
lake env sh "$FIXTURES/run.sh" "$PWD/submission"
```

The script requires one directory containing `ConsensusCandidate` and checks twelve source hashes. Those hashes cannot establish that prebuilt Lean modules came from this tree. Rebuild in the clean project and avoid an inherited module path. The bundled `Axioms.log` is the earlier reference output. Its accompanying README describes the incremental Linux check. For this edition the editor used a fresh macOS project with the pinned dependencies, rebuilt the target modules and compared the new output with that file byte for byte. They matched. This procedure does not replay the official workload.

For each of four exact-label profiles, the fixtures feed the actual codec and receiver all 24 orders of the four messages. After three messages all 96 prefixes must lack both a commitment and a decision. Each fourth message must yield a frozen local state and immediate decision without a local acknowledgment. Seven additional guard checks cover the opening, votes and packet lengths. The axiom report covers 18 declarations, with only standard Lean axioms. The fixtures test specific local states. The full certificate covers safety and liveness under the competition contract.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
