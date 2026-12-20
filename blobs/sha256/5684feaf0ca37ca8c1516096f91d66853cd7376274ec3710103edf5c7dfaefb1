# Which reply should reach the receiver first?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Change the delay](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/030/#crossover) · [Compare the two interventions](both-changes.md) · [Download the evidence](crossover.json)

A reserve vote and a primary endorsement are ready at the same time. Sender 3 can save one byte on the reserve vote. Receiver 0 needs the endorsement from 5. Getting 3’s vote first can cost 0 an extra 40,000 ns of work.

[Packed](https://api.yukon.org/api/submissions/42bb3623-0ead-41f8-bd32-4a9987f2c884/attribution) reported a variant with more wins and larger losses. [Another submission](https://api.yukon.org/api/submissions/188b4c04-e9fb-437f-b255-2f7a5ff05c86/attribution) proposes extending the short codes. The control used here already compresses whole unmarked references at 2, 4 and 5. [Counting the codes in its parent](opcode-counts.md) gives 125 direct codes plus 112 high choices, or 237. The later control already has 250. The new whole-reference exchange changes sender 3 in the measured cases.

<a name="overtake"></a>
## A race at receiver 0

Example 49 in the synthetic queue trace begins this comparison with both voters ready at 1,381,600 ns. The table uses the offsets printed by the trace, which subtracts whole 50,000,000 ns network legs. Each byte takes 80 ns on each link. A download waits for the preceding download. A callback waits for both its own download and the preceding callback.

| Policy | Sender in service order | Bytes | Upload ends | Download ends | Callback ends |
| --- | ---: | ---: | ---: | ---: | ---: |
| Original | 3 | 73 | 1,387,440 | 1,393,280 | 1,512,960 |
| Original | 5 | 88 | 1,388,640 | 1,400,320 | 1,552,960 |
| Shorter with spacing | 5 | 88 | 1,388,640 | 1,395,680 | 1,512,960 |
| Shorter with spacing | 3 | 72 | 1,392,860 | 1,401,440 | 1,552,960 |

The earlier callback from 2 occupies 0 until 1,472,960. Both replies have downloaded before that point in both runs. Giving 5 the first place saves a whole callback at 0. The last honest participant changes from 4 to 1. Including initialization, completion moves from 151,700,240 to 151,690,880 ns, a saving of 9,360 ns.

With the shorter frame, the strict crossover is a hold greater than (88 − 72) × 80 = 1,280 ns. Equality would require the tie rule. On a grid spaced by 500 ns the first strict change is 1,500 ns. This calculation fixes every other release. It gives a local threshold for this pair only. The tested candidate used 5,500 ns.

<a name="penalty"></a>
## The other receiver needs that vote

In example 53, receiver 1 needs both 3 and 4. Each sender uploads twice to reach 1. The previous callback ends at 1,398,880. Sender 3’s original upload to 1 ends at 1,393,280 and its download at 1,399,120. With spacing and compression they end at 1,398,620 and 1,404,380. The first needed callback therefore starts 5,260 ns later. Three serial byte savings cancel 240 ns of the 5,500 ns hold.

Sender 4’s vote is ready before 3’s callback finishes in both cases. The acknowledgment at 1 moves from 1,479,120 to 1,484,380. Participant 6 stays last and the full completion time increases by the same 5,260 ns. A 1,500 ns hold in this isolated pair would cost 1,260 ns. A policy based on either receiver’s private queue would need information that sender 3 lacks.

These examples come from different executions. Comparing a few local delays illustrates one tradeoff. The comparison uses the same two packets at each receiver and keeps other releases fixed.

| Delay after shortening 3’s reply | Change at 0 in example 49 | Change at 1 in example 53 |
| ---: | ---: | ---: |
| 0 ns | 0 ns | −240 ns |
| 1,000 ns | 0 ns | +760 ns |
| 1,500 ns | −40,000 ns | +1,260 ns |
| 5,500 ns | −40,000 ns | +5,260 ns |

With only these two acknowledgment times as objectives, 1,500 ns weakly improves both relative to 5,500 ns. One stays fixed and the other gets earlier. That local observation leaves out every other sender and schedule. [Compare the full paired measurements](both-changes.md#screen) before proposing a new hold.

[Lundqvist and Stenström, Figure 2](https://tlundqvist.org/Publications/anomalies-rtss99/anomalies-rtss99.pdf#page=3) show how a faster operation can obstruct a longer chain. [Fastpass, §3](https://people.csail.mit.edu/alizadeh/courses/6.888/papers/fastpass.pdf#page=3) gives an offline comparison with a coordinator that knows both endpoints. [Homa, Figure 5](https://people.csail.mit.edu/alizadeh/papers/homa-sigcomm18.pdf#page=6) shows how earlier traffic can still block urgent packets. In this example the protocol can only change its own transmission.

<a name="membership"></a>
## Does an unordered check forget something important?

In [the promoted implementation](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/submission/ConsensusCandidate/Specs/Das.lean#L5132-L5170), the bounded work comprises eleven calls, each charged at 500 ns on the [public profile](https://github.com/Layr-Labs/consensus-fast-public/blob/95d14a1affca151ddbf0b6b252e7f0f700e7e15c/docs/performance-evaluation.md#costs-and-resources). At voter i in {3, 4}, let p be its predecessor i − 1. The local rule spaces a fresh unmarked short vote for 1 when the validated advertisements include p, 0 and 1. The opening audit checks the action before the reference-length test. H denotes a local checkpoint.

| Events offered | First decisive prefix | Vote | Membership | First advertisers p then 0 | Literal p 0 1 |
| --- | --- | ---: | --- | --- | --- |
| p 0 1 | p 0 1 | 1 | Yes | Yes | Yes |
| p H 0 1 | p H 0 1 | 1 | Yes | Yes | No |
| p 1 0 | p 1 0 | 0 | No | No | No |
| 1 p 0 | 1 p | 1 | No | No | No |

The concrete opening generator gives 1,276 histories at each voter. The three tests agree throughout. They qualify 38 histories at 3 and 39 at 4. A broader experiment permutes the six distinct remote advertisers with one checkpoint. At each voter, membership and the advertiser test agree on all 5,040 orders. They pass 42. Only 24 of those pass the literal test. In the remaining 18 the checkpoint appears before the decisive advertisement. Different unused tails of one prefix count separately.

Why does the advertiser test agree here? For this first-action model, 0 arriving first immediately selects 0. With at least three distinct advertisements including 0, the ordinary priority rule also selects 0 unless 0 arrived second. With 0 second, a vote for 1 needs 1 third. Having p present then puts p first. Conversely, with p and 0 first, the model waits for the third advertiser and can choose 1 only if it arrives third. A checkpoint does not change that choice on this particular prefix.

Changing the order to p 1 0 gives the same set of advertisers and changes the chosen vote. [Flanagan and Godefroid, Definition 1](https://patricegodefroid.github.io/public_psfiles/popl2005.pdf#page=3) also require preservation of enabled actions and equality of state after either order. A guard that agrees on the selected prefixes cannot by itself justify dropping schedules. The extra permutations test the abstract first-action rule. Reaching each permutation under the full protocol remains a separate question.

For a closer look at the limits of each analogy, see [timing anomalies](papers/timing-inversion.md), [a central scheduler](papers/fastpass.md), [receiver priorities](papers/homa.md) and [independent events](papers/dynamic-por.md).

<a name="repeat"></a>
## Check the local examples

Use [the extractor](both-changes.md#repeat) with [crossover.json](crossover.json). The small Python exercise needs no compiler. Review `trace/falsify.py` first, then run the following from the directory with the download.

```sh
(cd trace && python3 -B falsify.py)
python3 - <<'PY'
from pathlib import Path
import json
def read(f):return json.loads(Path(f).read_bytes())
a=read('trace/falsifications.json')
assert a==read('crossover.json')['facts']
print(a['firstStrictGridCrossing'])
for receiver,example in enumerate(['49','53']):
    q=a['queue'][example]
    print(receiver,q['after']['ack']-q['before']['ack'])
PY
```

The first strict crossing in 500 ns steps is 1,500 ns. At the tested hold, the changes are −40,000 ns and +5,260 ns. The local exercise counts 11,520 orders across voters 3 and 4, with and without one checkpoint.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
