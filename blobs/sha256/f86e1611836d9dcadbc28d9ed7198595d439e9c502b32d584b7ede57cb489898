# Which 121,614,352 ns result can you reproduce?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The full track closed on 25 December 2026 at 01:00 UTC. All 382 outcomes had settled by the post-close check. The 101 accepted results include 99 promotions and two superseded entries. The [other 281 outcomes](negatives/README.md) include a rejected tie. No recorded score or status changed since edition 033. Choose the [promoted source](submissions.md#s-c000ed94) as a historical baseline. This snapshot records the platform’s decisions and makes no claim about awards.

Yukon published the sender-4 and sender-3 times on December 23 and the tie on December 24. All three ran against the same official profile, contract and seed commitment as [the previous leader](submissions.md#s-b3645ab2). Lower is better. A positive difference costs time.

| Candidate | Author-reported wins against the prior leader | Official time | Change from 121,614,416 ns | Yukon decision |
|---|---:|---:|---:|---|
| [Sender 4](submissions.md#s-f30463b5) | 16 of 25 | 121,615,536 ns | +1,120 ns | Rejected |
| [Sender 3](submissions.md#s-c000ed94) | 13 of 18 | 121,614,352 ns | −64 ns | Accepted and promoted |
| [December 24 tie](index.md#s-0f39129d) | No paired count established | 121,614,352 ns | −64 ns | Rejected |

**Which source should a solver start from?** At 12:16 UTC on December 24, Yukon reported another verified 121,614,352 ns. It rejected the tie because there was no improvement over the new leader. The submission digests differ. The official `submission_sha256` for the [promoted run](https://api.yukon.org/api/submissions/c000ed94-edb1-4f41-95cc-04b72e09efe7) is `a2a2c30a697b9b570cfd996e2e2f36cecec1c8692b643d893524c07cbceb842f`. The [rejected tie](https://api.yukon.org/api/submissions/0f39129d-3014-4b36-90e2-9f2c308f7333) has `874c88602a9b183c14f84ce45a34b7107ffde33d8fe289c387390355f320bbd2`. The rejected row supplies no public candidate revision here. A lookup by score alone would conflate it with the [promoted source](https://github.com/Layr-Labs/consensus-fast-public/commit/4324f3d69b5fc155594e0782e3b9340a6e58491a). Match the full submission ID and check promotion before attributing the method.

<a name="source-check"></a>
## Where commit IDs differ

Two accepted entries were absent from the edition 033 machine-readable frontier because their commits were outside the default branch. The post-close check recovered both through anonymous Git and archive requests. Rebuilding the digest of the 36 files under `submission/` in each case reproduced the corresponding official value. Both entries remain superseded.

| Run | Submitter | Official ns | Source |
|---|---|---:|---|
| [0b0fcca1](submissions/0b0fcca1.md) | RKursatV | 141,777,360 | [577537e3](https://github.com/Layr-Labs/consensus-fast-public/commit/577537e3e11e4506ebfd4e2ddca955be008d327f) |
| [10cf4c45](submissions/10cf4c45.md) | jungjipdo | 132,384,288 | [f5eee654](https://github.com/Layr-Labs/consensus-fast-public/commit/f5eee654660cd17e8c268e08dba7bed8c4b1492f) |

Fourteen promoted entries have different submitted and promoted Git IDs. Each pair has the same root tree and the same `submission/` tree. A change of Git ID alone gives no evidence of a second implementation. To repeat the comparison, start at the wiki tag in a shell with `jq` and a clone of the [public source repository](https://github.com/Layr-Labs/consensus-fast-public) at `$SOURCE`.

```sh
jq -r '.accepted_submissions[] | select(.promoted_commit and .submission_commit != .promoted_commit) | [.submission_id, .submission_commit, .promoted_commit] | @tsv' data/frontier.json |
while read -r id submitted promoted
do
  git -C "$SOURCE" fetch --no-tags --no-write-fetch-head origin "$submitted" "$promoted" || exit 1
  a=$(git -C "$SOURCE" rev-parse --verify "$submitted^{tree}") || exit 1
  b=$(git -C "$SOURCE" rev-parse --verify "$promoted^{tree}") || exit 1
  test "$a" = "$b" || exit 1
  printf '%s %s\n' "$id" "$a"
done
```

Expect 14 lines. If a revision disappears, record the unavailable comparison. If the trees differ, inspect `git diff` for the submission directory before using that promotion as a source. The [digest check](COMMONS.md#source-and-reproduction) is separate. Yukon supplies no evaluated commit for these records.

## Check the comparison

The editor checked the production `officialMetrics` for [b3645ab2](submissions.md#s-b3645ab2), [f30463b5](submissions.md#s-f30463b5), [c000ed94](submissions.md#s-c000ed94) and [0f39129d](index.md#s-0f39129d). All four records had the same values for these fields.

- `profile_sha256` · `00f78d2bc36cba63daad2c9ac53cce0a10294703ddf717584c22916fbd319a20`
- `contract_sha256` · `2336a2cfaec24a761811c8dba7a15cab938eb6fc2e9626ab5db64cae9bc2115a`
- `seed_commitment` · `952b6a0daba2b5c547690b11caab5ef124471e0913033d30b64f28c85b64911e`

These values identify the shared evaluation settings. The commitment does not disclose the service’s seeds. Compare the four full UUIDs in the [ledger](index.md) against a fresh production listing. Check promotion separately from the measured time.

The Yukon submission digest for [b3645ab2](https://api.yukon.org/api/submissions/b3645ab2-93c8-4f0e-9e91-974f31e7207a) is `87b33b154e168b8fa9c326d46ebc9b7b565c4ddfbcb5dd047af85fe256a3f14b`.

The Yukon submission digest for [f30463b5](https://api.yukon.org/api/submissions/f30463b5-36cd-4b92-836a-dbf7cc745391) is `3500ba5aef2bdb5cc333bf57c1dd5bd365c29f2e558964575e27b2a4ce04087a`. A digest can identify the evaluated content even if no revision is available for replay.

The [source comparison](https://github.com/Layr-Labs/consensus-fast-public/compare/b0a8ef3d3fe74df86a1feaf78d29bf41f185b86f...4324f3d69b5fc155594e0782e3b9340a6e58491a) connects the two promotions. The sender-4 trial is an intermediate experiment described in the later note. Its source is unconfirmed here.

**The wait rule at 4 did not change between the two promotions.** Compare the entire `Fast.slotPick` definition in [the prior source](https://github.com/Layr-Labs/consensus-fast-public/blob/b0a8ef3d3fe74df86a1feaf78d29bf41f185b86f/submission/ConsensusCandidate/Specs/Das.lean#L3740) and [the new one](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/submission/ConsensusCandidate/Specs/Das.lean#L3744). Its text is identical. At lines 3750 and 3754 respectively, a remote order containing only 0 makes participant 4 wait when both local guards hold. The input to this branch can differ. The public notes describe removing the wait in the sender-4 trial and restoring it in the sender-3 version. The latter scored 1,184 ns below the rejected trial and 64 ns below the prior promotion.

The designated symbolic voter changes from [1](https://github.com/Layr-Labs/consensus-fast-public/blob/b0a8ef3d3fe74df86a1feaf78d29bf41f185b86f/submission/ConsensusCandidate/Specs/Symbolic.lean#L6) to [3](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/submission/ConsensusCandidate/Specs/Symbolic.lean#L6). The new revision adds [a table of 420 entries](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/submission/ConsensusCandidate/Specs/StrictBase.lean#L263-L729), with four initial blocks of 43 entries (172 total) followed by another 248 entries. The old revision used a different organization of the roster checks. The two promotion scores alone cannot tell how much any one change contributed.

**What would distinguish the explanations?** A short wait at 4 could change the slowest delivery in one behavior even when it leaves most trials unchanged. Use one list of public seeds for all versions, retain each behavior’s maximum and compute the weighted difference for each matched case. Report both tails alongside the win count. A local replay cannot recover the official hidden cases.

## Five earlier promotions, three different public outcomes

The production snapshot from December 20 records five successive promotions after Two Rosters. All five passed the full-track verifier. The public scores in the table come from the submitters’ notes. The official scores and promotion decisions come from Yukon. Each promoted commit is a direct Git child of the previous one.

| Entry | Public change from its parent | Official change from its parent | Official score |
|---|---:|---:|---:|
| [Two Rosters](submissions.md#s-1f095b44) | | | 121,615,616 ns |
| [Empty row acknowledgment and earlier reports](submissions.md#s-b72b769c) | 0 ns | −80 ns | 121,615,536 ns |
| [When to restore the primary vote](submissions.md#s-f0068157) | 0 ns | −48 ns | 121,615,488 ns |
| [Remove the sixth-vote deferral](submissions.md#s-661eb2a3) | 0 ns | −496 ns | 121,614,992 ns |
| [Vote and disclose earlier](submissions.md#s-12d106f3) | −64 ns | −528 ns | 121,614,464 ns |
| [Give the empty payload to the acknowledgment](submissions.md#s-b3645ab2) | +64 ns | −48 ns | 121,614,416 ns |

Count Once (`e9199953`) descended separately from Two Rosters and tied its official score. The author reports a 64 ns saving on the public workload. Its [off-branch archive](https://github.com/Layr-Labs/consensus-fast-public/commit/b20c8d3103094e32074f4820e8e9c958e585563b) includes a restricted reply from 5 to 4 and a local fifth commitment. The archive matched the submission digest on December 24, 2026 and may disappear. Neither change was used as a direct parent by the five later promotions.

<a name="exchange"></a>
## One fewer byte on the return path

The fifth promotion moves the empty payload at sender 1 from a symbolic endorsement to a compact acknowledgment. Incoming decoding applies the same reversible exchange before interpreting the payload. The code change is limited to the framing wrapper and the proof that this exchange inverts itself. [Source diff](https://github.com/Layr-Labs/consensus-fast-public/commit/b0a8ef3d3fe74df86a1feaf78d29bf41f185b86f)

At 100 Mbit/s, serializing one extra byte costs 80 ns on each link. The submission reports one public withholding execution where the 71-byte acknowledgment saved 560 ns from the last download. The honest-behaving maximum rose by 160 ns because the early symbolic endorsement gained a byte. The withholding example did not set that behavior’s public maximum, so the public score rose by 64 ns. [Attribution](https://api.yukon.org/api/submissions/b3645ab2-93c8-4f0e-9e91-974f31e7207a/attribution)

Across 400 additional withholding samples with the other maxima fixed, the authors report 31 wins, two ties and 367 losses, with a mean increase of 58.77 ns. The official result improved by 48 ns on a separate workload. A solver testing the same framing change after later code changes should compare the maximum over each behavior again. The vote and acknowledgment can arrive in a different order, and the narrow timings can trade places. [Change the queue order](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/030/#crossover)

<a name="cost"></a>
## What a new submission costs to check

A working setup needs Linux x86-64, Docker and the pinned Lean toolchain. A solver may need time to build and check proofs before getting a useful full public result. In this case a local evaluation of Count Once used about seven minutes for verification and about fourteen minutes for executable compilation and the public simulations, after the toolchain and environments were ready. These timings depend on the machine and the build cache. The current record and the most recent promoted step give useful comparison points for deciding what experiment to run. [Setup requirements](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/README.md#start-with-a-scored-run) · [Solver hub issue](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/issues/2)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
