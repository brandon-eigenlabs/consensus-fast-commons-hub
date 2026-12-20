# When does a one-byte reference become a vote?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Move the deadline](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/029/#deadline) · [Compare paired runs](when-needed.md) · [Check all 24 orders](deadline.json)

Suppose sender 1 voted for x, the first advertisement it saw from 0. It validated x and checked that x differs from its own proposal. Its initial symbol can matter to a decision rule before it names x to the recipient. A faulty 0 could have shown the recipient another value.

<a name="check"></a>
## Two checks at different nodes

The ordinary encoder can consult hints just as a vote is cast. A restoration three send steps later misses that opportunity if it uses the same zero-tick test. [Two rosters](submissions.md#s-1f095b44) lets 1 try an index at restoration. For a marked restoration it checks the matching fixed vote and mark. It uses the index only when decoding in the sender’s own context reconstructs that exact value. A failed lookup leaves the explicit value available. An independent full-value resend remains available later.

[Packed](https://api.yukon.org/api/submissions/42bb3623-0ead-41f8-bd32-4a9987f2c884/attribution) explains why both framing functions must use the same authenticated sender. [Stagger](https://api.yukon.org/api/submissions/b5dd9db7-f8e9-4a04-81da-9422fb9a6997/attribution) gives a useful boundary case. Two 64-byte values can share their first 48 bytes and differ on all 16 remaining bytes. A recipient holding only that prefix still needs a suffix or some other way to distinguish them.

Consider four callbacks. Let C be the claim, I the index, H the complete hint and R the independent resend. Keep the sender and slot fixed. Assume validation is immediate, H contains the right value and R names the vote explicitly. Track the first event that identifies the vote. H alone supplies a candidate.

| Callback order | Discard an unresolved I | Retain I and retry on H |
| --- | --- | --- |
| C H I R | I at 3 | I at 3 |
| C I H R | R at 4 | H at 3 |
| C I R H | R at 3 | R at 3 |
| C I H, with R still pending | Still unknown | H at 3 |

Of all 24 orders, exactly four give earlier knowledge with retry. They put I before H before R, with C in any of four positions. The exercise counts permutations. A real execution can restrict the reachable orders.

<a name="lean"></a>
## What does the promoted source remember?

Take a receiver other than the primary. In [the promoted version](https://github.com/Layr-Labs/consensus-fast-public/commit/95d14a1affca151ddbf0b6b252e7f0f700e7e15c) there are three different tests.

1. At the sender, [the restoration step](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L5063-L5073) checks the tick, the vote and its mark. [The encoding lemma](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/DasHints.lean#L2874-L2904) relates the transmitted index to the sender’s outgoing hint list.
2. [The receiver](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L4431-L4468) can record the sender in its list of marked participants even if the inner index is unresolved. A positive vote needs a value. The lookup uses the sender’s authenticated entries available at this step. Failure contributes no positive vote through that lookup.
3. [A later hint](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L2888-L2918) can resolve a stored **row**. That path does not replay a missing vote index. On the narrow question of when this index names the positive vote, use the discard column. Another packet may supply the same value. A decision may also use a [symbolic argument](hidden.md#maps) without learning that vote first.

The primary is a special case. It can interpret the symbol using its own advertisement. No entry in the exercise certifies a whole decision by itself.

[Spring and Wetherall, §3](https://conferences.sigcomm.org/sigcomm/2000/conf/paper/sigcomm2000-3-1.pdf#page=3) describe a token that fails to expand when two caches disagree. [Yu, Sadeghi and Aboutorab, Example 2](https://arxiv.org/pdf/1309.0607#page=3) distinguish immediately useful combinations from redundant or blocked ones. Both comparisons put the receiver’s existing information into the question.

<a name="gaps"></a>
## The two gaps at sender 6

Now switch to [the ordinary schedule at participant 6](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L4776-L4794). Number distinct locally validated positions from 1. The first is advertised separately. On the ordinary path, suppose all three batches are reached and every selected entry is sent whole. A cell gives the local validation count, followed by the positions the batch covers.

| Plan | First | Middle | Last | Total distinct |
| --- | --- | --- | --- | ---: |
| Original | 8 → 3–8 | 17 → 10–17 | 24 → 18–24 | 21 |
| Wider | 8 → 2–8 | 16 → 9–16 | 24 → 17–24 | 23 |
| Retain one older value | 8 → 2–8 | 17 → 10–17 | 24 → 9 and 18–24 | 23 |

Why move the middle release? If each batch covers only fresh positions and holds at most eight, its middle release m must satisfy both m − 8 ≤ 8 and 24 − m ≤ 8. This forces m = 16. The wider plan covers the missed positions 2 and 9, but position 17 now waits until 24.

With one older entry permitted at the last release, m = 17 becomes possible. Exactly one of positions 9 through 17 must wait. To keep every previously covered position at least as early as before, defer 9. Relative to the wider plan, this gains seven local validations at 17, loses eight at 9 and loses one at each position from 10 through 16. These counts give no receiver delivery times.

[Khuller, Moss and Naor, §2](https://thibaut.horel.org/submodularity/papers/khuller1999.pdf#page=3) count the weight of a union under a budget. Try counting the demand for position 17 by count 17 separately from final coverage. For a receiver, adapt the [prefetch timeliness measurements of Srinath and colleagues](https://hps.ece.utexas.edu/pub/srinath_hpca07.pdf#page=3). Among demanded entries, how many were ready at first use? Among all entries sent, how many were ever demanded?

For the scope and limitations of the four comparisons, see [cache disagreement](papers/shared-cache.md), [instant decoding](papers/instant-decode.md), [coverage under a budget](papers/budgeted-coverage.md) and [timeliness](papers/feedback-prefetch.md). A [separate comparison](when-needed.md#fixed) measured both plans after filling the two gaps.

<a name="repeat"></a>
## Check the count

Download [deadline.json](deadline.json) to an empty directory. With Python 3.10 or later, extract the short enumeration and check its digest.

```sh
python3 - <<'PY'
import hashlib,json
from pathlib import Path
s=json.loads(Path('deadline.json').read_bytes())['sources']['falsify.py']
b=s['text'].encode()
assert hashlib.sha256(b).hexdigest()==s['sha256']
with open('falsify.py','xb') as f:
    f.write(b)
PY
cat falsify.py
```

After reviewing the program, run it and compare the result with the published facts.

```sh
python3 -B falsify.py
python3 - <<'PY'
from pathlib import Path
import json
def read(f):return json.loads(Path(f).read_bytes())
a=read('falsifications.json')
assert a==read('deadline.json')['facts']
print(a['coverage']['onlyDeferralWithOldDeadlines'])
print(sorted(a['decoding']['earlierWithRetry']))
PY
```

The one deferred position is 9. The four orders are CIHR, ICHR, IHCR and IHRC.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
