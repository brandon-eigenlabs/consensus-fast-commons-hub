# Five promotions, three different public outcomes

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The production snapshot from December 20 records five successive promotions after Two Rosters. All five passed the full-track verifier. The public scores in the table come from the submitters’ notes. The official scores and promotion decisions come from Yukon. Each promoted commit is a direct Git child of the previous one.

| Entry | Public change from its parent | Official change from its parent | Official score |
|---|---:|---:|---:|
| [Two Rosters](submissions.md#s-1f095b44) | | | 121,615,616 ns |
| [Empty row acknowledgment and earlier reports](submissions.md#s-b72b769c) | 0 ns | −80 ns | 121,615,536 ns |
| [When to restore the primary vote](submissions.md#s-f0068157) | 0 ns | −48 ns | 121,615,488 ns |
| [Remove the sixth-vote deferral](submissions.md#s-661eb2a3) | 0 ns | −496 ns | 121,614,992 ns |
| [Vote and disclose earlier](submissions.md#s-12d106f3) | −64 ns | −528 ns | 121,614,464 ns |
| [Give the empty payload to the acknowledgment](submissions.md#s-b3645ab2) | +64 ns | −48 ns | 121,614,416 ns |

Count Once (`e9199953`) descended separately from Two Rosters and tied its official score after saving 64 ns on the public workload. Its [published source](https://github.com/Layr-Labs/consensus-fast-public/commit/b20c8d3103094e32074f4820e8e9c958e585563b) includes a restricted reply from 5 to 4 and a local fifth commitment. Neither change was used as a direct parent by the five later promotions.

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
