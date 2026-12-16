# How long can a voter leave the value hidden?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A 160 ns gain in the honest case looks small. Even that gain disappears from the weighted mean if the last receiver waits long enough for a missing value. [Try the evidence test](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/028/#hidden), [work through the two rosters](hidden.md#maps) or [download the replay](hidden.json).

<a name="decision"></a>
## What the receiver can use

Participant 1 can send a symbol in place of a positive marked vote. The mark refers to the value 1 saw from participant 0. A faulty 0 may show different values to different receivers. The receiver therefore needs evidence beyond its own copy of 0’s proposal.

In the comparison below all three new policies assign the empty wire payload at 1 to that symbol and send a follow-up three 40,000 ns callbacks later. They use the same opening, called [sharp](timing.md#crossing) in the replay. The control retains the older symbol and report rules. At receivers, the earlier checks run first.

| Policy in the replay | Additional evidence the receiver can use |
| --- | --- |
| Empty | No extra way to interpret a disputed vote |
| Single | Check another five-member roster with an authenticated vote from an outside sender for 1’s advertised backup |
| Rigid | Also allow evidence from all five participants 2 through 6 when each pair of reports has a fixed label that excludes the other sender |

The outside sender might be faulty. Single refers to one substitution. The rule actually uses [two possible rosters](hidden.md#maps). All three policies can use a checked reference in the follow-up. The model uses the compact width when the corresponding initial vote would have used a whole or partial reference. See `rigidorder.h` and the test `vs<=90?vs:restored` in the source bundle. A variant that forces a full literal on this send needs a separate measurement.

<a name="weights"></a>
## What the last receiver costs

The benchmark combines four behavior maxima. Write H, C, W and S for changes in the honest, crash, withholding and split maxima. The weighted change before rounding is (2H + C + W + S) / 5. The rows below are rounded mean differences from the control. Each trial uses a full set of 84 modeled executions for each policy. Negative numbers indicate earlier completion.

| Policy | Suites | H in ns | C in ns | W in ns | S in ns | Weighted change in ns | Wins | Ties | Losses |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Empty | 9,000 | −160.00 | +13.65 | +1,835.95 | −5.12 | +304.90 | 7,031 | 314 | 1,655 |
| Single | 9,000 | −160.00 | +13.65 | −142.13 | −5.12 | −90.72 | 7,780 | 334 | 886 |
| Rigid | 9,000 | −160.00 | +13.65 | −500.43 | −5.12 | −162.38 | 7,935 | 338 | 727 |
| Empty | 4,200 | −160.00 | +13.33 | +1,910.15 | −4.72 | +319.75 | 3,287 | 131 | 782 |
| Single | 4,200 | −160.00 | +13.33 | −32.36 | −4.72 | −68.75 | 3,639 | 139 | 422 |
| Rigid | 4,200 | −160.00 | +13.33 | −415.43 | −4.72 | −145.36 | 3,715 | 141 | 344 |

**Try the calculation.** Hold three changes fixed in the first sample. The mean can improve only if W is smaller than 320 − 13.65 + 5.12 = 311.47 ns. Empty exceeds that allowance despite winning 7,031 of 9,000 paired trials. In the second sample the corresponding allowance is 311.39 ns. The late follow-up comes at the same time in all three new policies. What changes is the evidence available to a receiver before that follow-up arrives.

A separate enumeration checks the modeled roster choices in 630 withholding openings. It selects 763 eligible receiver cases and tries 9,328 possible sets of delivered messages. Single accepts 571 of them, including 443 additional to the older checks. The complete-evidence test adds another 162 beyond Single. The older checks already accept 142 of those, leaving **20 more sets**. These counts do not weight the sets by frequency or measure the critical path. A rarely decisive set can matter disproportionately to a maximum.

<a name="repeat"></a>
## Repeat the timing comparison

Save [the JSON archive](hidden.json) as `hidden.json` in an empty folder. This second exercise needs a C++17 compiler named `c++` and Python 3.10 or later. It uses a separate directory from the [Python fact checks](hidden.md#repeat).

```sh
python3 - <<'PY'
from pathlib import Path
import hashlib,json
replay=Path("replay")
replay.mkdir()
package=json.loads(Path("hidden.json").read_bytes())
for name,record in package["sources"].items():
    if name=="falsify.py":
        continue
    assert name==Path(name).name and name not in ("",".","..")
    content=record["text"].encode()
    assert hashlib.sha256(content).hexdigest()==record["sha256"]
    with (replay/name).open("xb") as f:
        f.write(content)
PY
cd replay
cat README.md repeat.sh stress.sh
```

Review the files, then run `sh repeat.sh >check.log` and `sh stress.sh >check-stress.log`. Compare the two outputs with `witness.log` and `stress.log`. Use `shasum -a 256 -c tables.sha256` to check the opening tables. The reference replay used Apple clang with libc++ on macOS arm64. A different C++ library can shuffle the same generator output differently.

The experiments isolate intermediate variants and approximate some payload sizes and queue costs. They omit general recovery. They do not predict an official score or establish that a receiver can safely commit in arbitrary executions. For the separate recovery question, [examine the two remaining supporters](hidden.md#recover).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
