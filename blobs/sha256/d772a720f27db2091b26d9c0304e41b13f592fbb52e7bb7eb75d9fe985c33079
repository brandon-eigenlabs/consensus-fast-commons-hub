# How early can one relay help?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Consider letting a relay acknowledge four of five reports early when the only receiver allowed to use that acknowledgment is the sender of the missing report. That receiver knows its own report. A different receiver cannot assume the missing sender was honest. This distinction matters for the last 40 μs handler.

The argument below has two parts. A conditional recovery rule explains why the exception may be safe. A separate lower bound limits the saving in one crash roster even if a protocol can implement it without any extra proof metadata. The bound assumes a compatible seven-vote shortcut on a different value.

## A receiver that can use the earlier message

Let S be a five-person roster. An early acknowledgment on (S, x, d) attests four positive votes for x from S excluding d. The signer must be one of those four. A full acknowledgment attests positive votes for x from all of S. Receiver d may decide after all five signers acknowledge, including its own full acknowledgment. All early acknowledgments it uses must omit d. For this construction a positive vote is irrevocable. An early acknowledgment may be upgraded to a matching full acknowledgment.

Suppose recovery examines a set T of five complete disclosures. Each disclosure freezes its sender’s vote, acknowledgment or absence of one, and the support it observed. The sender cannot add an acknowledgment inconsistent with that disclosure or return using a new witness later. Check every disclosed witness against the votes of its claimed supporters in T. Reject the entire set on any mismatch. Five honest disclosures always pass because a recipient’s evidence from an honest sender is consistent with that sender’s immutable vote.

A true early decision at honest d implies at least three positive x disclosures in every passing T.

* If d belongs to T, its full witness covers all of S ∩ T, which has at least three members.
* Otherwise, S ∩ T has at least three members and at least one is honest. That signer’s disclosed witness covers all of S excluding at most d. It therefore covers all of S ∩ T again.

Three positive votes give a unique value inside T. A genuine unanimous seven-vote return also gives at least three honest positives in every T. An ordinary five-signer decision excludes an opposing positive majority if one honest signer in T reveals a checked five-member witness of backers, each either a positive vote for its value or a mutually exclusive row. The witness supplies at least three such positions inside T. This last premise needs independent verification when the protocol allows mixed certificates or other row formats.

One may prioritize the locally validated positive majority and otherwise retain an existing recovery rule satisfying those premises. If validation is missing, try a different admissible set or wait. A majority in the fully honest set has an honest validator, so the usual validation-spread premise supplies it eventually. A complete implementation still needs disclosure delivery, progress, lock and later-decision proofs. This is a proof proposal for the recovery choice.

## Why another receiver needs the missing sender

Consider seven participants with at most two static faults. Let S = {2, 3, 4, 5, 6} and O = {0, 1}. Assume two successful reference histories.

* In C the two participants in O are silent. Every member of S can return x in at most three waves.
* In U all seven respond. Every member of S can return y in two waves, with y different from x. The common opening of each S participant can be replayed in both histories. It may include validation hints produced before processing remote advertisements.

Call a message after the common opening a response. It may depend on opening deliveries but no other responses. A third-wave contribution can use responses, and a final receiver can combine all three waves. Count a contribution by its full local history, even if its payload does not explicitly mention all earlier receipts. No third-wave receipt can affect another remote contribution needed before the fast return. This model requires compatible oracle outcomes, locally supported choices, independent delivery, no transferable receipts and a supported fair continuation of the middle execution through a finite honest return. These are the same qualifications as in the [delayed-primary example](absent-primary.md).

Fix a receiver k and another member e of S. For each d in S distinct from k and e, at least one contribution from e used by k must follow a response from d. To see this, suppose all such contributions omit d’s response. Name the remaining members of S h and p.

1. In Middle let k and h be faulty. Give e and p their C opening and response histories. Deliver to e all responses needed for its relevant C sends, including those from k, h and p. Give d and both members of O their U histories through their responses. In particular d need not send a C response to e. Let the faulty pair stop, then continue through a supported return v at 0.
2. In Left let p and d be faulty. They imitate Middle toward e and O while supplying C traffic to k and h. The genuine e has already received the C responses it needs. Delay other traffic from k and h to e and O until after 0’s middle return. Thus k returns x and 0 returns v.
3. In Right let p and e be faulty. They imitate Middle toward d and O while supplying U responses to k and h. The only participants to receive additional C responses from the hidden pair in Middle were e and possibly p. Participant d and both members of O provide genuine U responses. Thus k returns y and 0 returns v again.

Agreement is impossible. Consequently k needs a contribution from each of its four peers e sent after e processed a response from **every member of S except e and k**. Several contributions from e cannot avoid this condition. The latest required one follows the union of all earlier receipts. This result uses no syntactic distinction between a vote, a row, an acknowledgment and a compressed reference.

## A bound for the broadcast schedule

Use the [profile costs](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/docs/performance-evaluation.md#costs-and-resources). Assume every response that could distinguish C from U is released no earlier than λ = 51,301,600 ns. This is the end of 31 queued validation handlers and the first distinguishing 40 μs handler following the batch at 50,021,600 ns. The model also assumes ordinary messages are the only distinguishing source, each costs 40,000 ns at its recipient, and the live broadcasts reach every other live participant in FIFO order. The [broadcast loop](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/simulator/src/src/simulator_core/engine/engine.c#L205-L239) visits destinations in ascending order, skipping the sender and including the silent pair.

Write u = 5,680 ns for transmitting a 71-byte empty frame and D = 50,000,000 ns for propagation. Copy r takes at least r uploads and one download interval after release. A datagram using a shared header in the [network queue](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/simulator/src/src/resource_models/network/network.c#L22-L48) requires two earlier, still waiting packets for that same destination. Their uploads already cost at least two intervals after the new release. A shared header therefore preserves this lower bound even if the final downlink charge is smaller.

The earliest response to any live relay uses at least copy three. The earliest relay transmission after three responses is α = λ + D + 4u + 3 × 40,000. A relay covering all four responses must wait another handler. Receiver 6 gets copy six. With only full relays the lower bound including initialization is

`α + 40,000 + D + 7u + 4 × 40,000 + 10,000 = 151,694,080 ns`.

A relay with exactly three responses can help a single target, the one whose response it lacks. To serve every other receiver it must later broadcast an upgrade. Every such receiver processes both messages. A relay can choose at most one early target because its observed set can only grow. This gives five possible choices per relay, one for each of four targets or no early target.

The [calculation](COMMONS.md#file-relay-floor.json) contains the checker in `source` and the reference in `output`. Review the source, save its decoded text as `relay_floor.py` and run `python3 relay_floor.py` with assertions enabled. Compare the result with `output`. For each of the 3,125 patterns, the script charges the earliest possible release for each necessary message independently, sorts the resulting arrival lower bounds, and applies serial handler service. It discards irrelevant traffic, downlink contention, sender interference, actual ballot sizes and the need to attain these optimistic timings simultaneously. A recipient can only finish later if one of these arrival bounds increases.

Only two patterns give a lower bound below 151,694,080 ns. Exactly one of 2 and 3 sends early to 6, and every other sender waits for all reports. In either pattern the bottleneck moves to 5. Its lower bound is **151,688,400 ns**, a saving of at most 5,680 ns in this roster, or 1,136 ns at one-fifth weight relative to the ideal full-relay schedule. That difference is an upper bound on the saving from the changed dependencies. The calculation leaves performance on other classes open.

## What a practical experiment would need

The early relay must process the other three responses before 6’s. Its ordinary upgrade must reach 6 late enough to avoid an extra handler there but early enough for the other receivers. In particular, if 2 and 6 are the only immediate responders and every other response is a full handler later, 2 cannot help 6 early. Relay 3 could start with 2’s response, but an immediately arriving response from 6 would defeat the omission. Delaying 6 can also delay 2’s ordinary transmission. A new schedule has to solve all three timing constraints together.

An opening that already rules out the competing U value, a new source of binding evidence, or a changed successful two-wave family requires a fresh argument. A withholder who contacts only some recipients also changes the hypotheses. The role calculations, fair extension and protocol correspondence have not been verified in Lean.

**Continue** · [Which decision preconditions are local?](papers.md#action-preconditions) · [The four-reply test](four-acks.md) · [Checking an earlier relay](leads.md#relay-target)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
