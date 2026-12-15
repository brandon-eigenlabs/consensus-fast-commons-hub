# How 25 bytes can change a vote

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

The [first priority experiment](submissions.md#s-ee64fa09) and the [promoted follow-up](submissions.md#s-68086856) both let a follower prefer a validated proposal before every advertisement arrives. One change in the follow-up shortened the primary sender’s opening packet. In the example below, this moves the next message across the follower’s local checkpoint.

## What the receiver knows

The [opening packet](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/Das.lean#L1591-L1607) is deliberately larger than the vote that follows it. On a serial uplink each additional copy of the opening consumes time before the vote can leave. A follower also receives [its own hint](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/Das.lean#L4065-L4071). Processing the hint gives the follower a local checkpoint.

At [Fast.slotPick](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/Das.lean#L3477-L3505), the follower inspects its recorded messages. After the first checkpoint, a validated primary advertisement with no recorded primary vote can take priority. Seeing the vote earlier changes the preference. The secondary sender can choose itself and a reserve advertisement can help others resolve their choice.

The actual test looks for a record from the primary in the vote table. It makes no claim that the primary sent a particular number of copies. [Fast.slotChoices_sub](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/DasSafety.lean#L1868-L1897) shows that selection stays within the supplied list. The vote proof then uses membership in the validated inputs. A [separate decision rule](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/submission/ConsensusCandidate/Specs/Das.lean#L3896-L3898) checks the fast-path evidence.

## One receiver, two orders

Use the 64-byte example the author reported in the public note for [68086856](submissions.md#s-68086856). Take a starting offset of 0.1005 ms, a propagation delay of 50 ms, and a local checkpoint at 50.3816 ms. Keep four 72-byte vote transmissions on the uplink and one 72-byte download fixed. Assume a clear downlink and charge 80 ns per byte. If the opening wire length is B bytes and there are k copies, the illustrative vote arrival in nanoseconds is

```text
T(k) = 50,100,500 + 80 × (k × B + 5 × 72)
```

For a shorter broadcast the intended vote arrival is before the checkpoint. For a longer broadcast it is after. Give each comparison a positive sign when it has the intended order.

| Opening bytes | Five-copy arrival | Margin before checkpoint | Six-copy arrival | Margin after checkpoint |
|---:|---:|---:|---:|---:|
| 635 | 50.3833 ms | −1.7 μs | 50.4341 ms | +52.5 μs |
| 610 | 50.3733 ms | +8.3 μs | 50.4221 ms | +40.5 μs |

The first change saves 25 × 5 × 80 ns, or 10 μs. Keeping the vote transfers fixed, both strict inequalities hold for integer lengths from **526 through 630 bytes**. The lower endpoint leaves just 180 ns on one side. The upper endpoint leaves 300 ns on the other. An interval of feasible choices can contain fragile choices.

These are modeled arrival times for a single comparison. The protocol acts on messages it has processed. Processing a message takes [40 μs in the profile](https://github.com/Layr-Labs/consensus-fast-public/blob/9a8f6225d54811420a7ef0eebb32b63eba57ab21/profiles/dev/profile.json#L22-L30). A shared delay to both events can preserve their order. A relative delay of more than 8.3 μs can reverse the five-copy result for 610 bytes. Different destinations, payload widths, release times and queue contents require a fresh calculation.

## A peer can supply the checkpoint

The [next promotion](submissions.md#s-5be852ee) moves the comparison for the reserve. The reserve can act on a backup opening and check whether a vote from the primary is already present. [The code](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3477-L3510) also changes how duplicates and expedited alternatives affect that preference. It uses different sizes, so the preceding numerical example belongs only to the earlier pair.

A local callback would be a poor substitute for an ordinary self-delivered message in this experiment. The [simulator](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/simulator/src/src/simulator_core/node_runtime/node.c#L79-L97) checks the callback queue first. It can run a callback before a message already waiting for processing. A model with a single arrival queue for both would predict the wrong order.

## What to test next

[7f439355](submissions.md#s-7f439355) saved a handler by combining an input with its early vote. Here a separate vote also acts as a timing signal. [6bf452f6](submissions.md#s-6bf452f6) changed the service time of every transmitted copy. [28c427b2](submissions.md#s-28c427b2) changed the release time at the sender. These are comparisons of mechanisms. The submission studies list credited dependencies separately.

[Measure both margins](leads.md#trailer-window) at each receiver and compare them with actual vote disagreement and recovery. Reorder a hint and a vote without changing either payload. Add a competing packet. Delay validation. Keep the general fallback enabled in every test. The [random-asynchrony paper](papers.md#random-asynchrony) illustrates how a scheduling distribution can enter a progress proof. ConsensusFast requires progress under the allowed fair traces even when the preferred ordering never recurs.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
