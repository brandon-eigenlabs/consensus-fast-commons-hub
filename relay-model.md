# Is the third acknowledgment worth waiting for?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The [three-relay rule](three-relays.md#groups) can stop a receiver from waiting for a fourth acknowledgment. It also requires some senders to use a longer message if they cannot certify both observations. A saving at one receiver can delay someone else. Does the saving reach the maximum?

## Compare the same executions

Each execution starts with seven participants. A synthetic suite has 21 pairs of potential faults in each of four behaviors. First take the slowest honest decision in each behavior across all 21 pairs. Combine those maxima with weights 2 for honest and 1 each for crash, withholding and split. Round up to a whole nanosecond. Compare variants using the same inputs and delivery choices. A negative change means the new version finished sooner.

Keep the opening fixed for this comparison. If the first remote advertisement comes from 6, participants 2 and 3 can send an early group report omitting 0 and 6. Participant 5 waits. In the original schedule, 2 and 5 were the early reporters in this case. The schedule variation in the table below concerns subsequent hints. It preserves the first ordinary batches at 1 and 3, places their next two releases at 14 and 21 validations for sender 1 and at 16 and 23 for sender 3, and caps the fresh part of the second fallback batch at four.

The model gives each participant its own proposal and shuffles 31 further validation events, including six peer proposals. The two sensitivity checks use 18 proposed exchanges per participant and accept one only if it moves a peer proposal in the requested direction in place of a different validation.

<a name="results"></a>
## What changed?

The control uses the later opening. The first variant adds the three-relay rule. The second variant adds both the rule and the new schedule. The first two comparisons use different controls. The weighted differences below are nanoseconds. Each interval uses 1.96 times the paired standard error. Earlier and later orders move peer proposals within the synthetic validation stream. Each suite tests 84 executions.

| Order | Suites | Relay over control | Schedule over relay | Both over control |
|---|---:|---:|---:|---:|
| Shuffled | 4,200 | −41.03 ± 11.26 | −78.77 ± 17.49 | −119.80 ± 20.35 |
| Earlier | 1,400 | −14.93 ± 11.29 | −37.73 ± 16.82 | −52.65 ± 20.18 |
| Later | 1,400 | −46.31 ± 19.92 | −164.63 ± 37.63 | −210.94 ± 42.05 |

Both relay variants used 608 relay returns across the 4,200 shuffled suites. Receivers 2, 3 and 4 used 191, 194 and 223. Senders 2 through 6 contributed 417, 414, 385, 608 and 0 confirmations. These counts measure received evidence in the model. There is no restriction to the identities observed in these samples.

With shuffled inputs, the relay alone won in 60 suites, lost in 10 and tied in 4,130. It saved as much as 4,528 ns and cost as much as 96 ns. Adding both changes to the control won in 1,103 suites and lost in 73. The worst loss was 6,944 ns. This is why a mean saving does not imply a win on a particular batch of inputs.

<a name="repeat"></a>
## Reproduce all nine model logs

Download [the source, run scripts and expected logs](relay-program.json). Each entry contains one file as text and its SHA-256 digest. In an empty directory containing only that JSON, run the following Python 3 code to write the files into a new subdirectory. It checks all names and hashes and executes none of them. Verify the signed JSON itself against [the inventory](inventory.json) for provenance.

~~~python
from pathlib import Path
import hashlib
import json
import re

files = json.loads(Path('relay-program.json').read_bytes())
out = Path('relay-model')
out.mkdir()
for name, entry in files.items():
    assert re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._-]*', name)
    data = entry['text'].encode('utf-8')
    assert hashlib.sha256(data).hexdigest() == entry['sha256']
    with (out / name).open('xb') as target:
        target.write(data)
print(len(files), 'files')
~~~

Read `REPRODUCE.md` and inspect the scripts and source. The small test runs guard checks and two suites per driver. The full script also regenerates both opening tables, reruns all nine comparisons and compares every output log byte for byte. It writes its build products under `results/`. The measurements used Apple Clang 21.0.0 with libc++ and Python 3. The exact shuffle can differ with another C++ standard library.

~~~sh
cd relay-model
sh reproduce.sh check
sh reproduce.sh
~~~

The first six logs study the hint schedule alone under two openings. The last three use the later opening only. Their filenames start with `pair24-`. In those logs `ss23-base` adds the relay alone, `ss24-ss23` adds the schedule on top of the relay, and `ss24-base` changes both. These are identifiers for the models, independent of the number on the library edition.

## Limits on the inference

The model accounts for serialization at 80 ns per byte, framing, callbacks and the fast paths. It uses nominal opening costs. It assumes the primary vote and its advertisement both arrive at the same selected recipients before subsequent votes. They may arrive separately in the actual protocol. The model omits general recovery. Its estimates cannot establish an official score or the safety of any shortcut.

The program checks 112 sender guards and 81,920 combinations of receipts across the five choices of switching participant. For the argument about honest senders, see [the two quorums](three-relays.md#groups), [how a genuine witness can vary](relay-facts.md#three) and [the failure with fewer attestations](relay-conflict.md#example).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
