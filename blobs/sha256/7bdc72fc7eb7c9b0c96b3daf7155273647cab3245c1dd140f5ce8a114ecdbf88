# How many bits identify the first positive vote?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Assume an honest sender broadcasts some hints while processing validation inputs. It then chooses a value from the primary’s advertisement. How short can its next message be if a different participant must be able to count it as a vote for exactly that value?

There are two distinct problems. The primary can sometimes infer a value from a promise about its own unique advertisement. An outside observer has to allow for a faulty primary that made different advertisements. The bounds below concern the second problem. They do not give a lower bound for consensus in general.

[Change the final code length](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/012/#bounds) · [Inspect the independent Python calculation](COMMONS.md#file-binding.json) · [Study three different short codes](side-information.md)

## A value that arrives after the last hint

Fix one sender, its earlier hints, coin outcomes, prior oracle state and all other information available to the observer. For each possible target x, suppose an honest sender can choose x and finish with a single message. For any two possible x and y, the observer must be able to test a specific proposed x using the same prior evidence. In particular, there must be an allowed observer history where a vote for y cannot be distinguished from a vote for x just by consulting other inputs. This is possible when the observer has heard an advertisement for x and the sender may have seen either x or y.

Here “binding” means the observer accepts a vote for x when the sender chose x and rejects a vote for x when it chose a different value, at this step. A protocol that waits for further evidence gives up this immediate guarantee.

The [promise equality graph](papers.md#promise-equality) connects each such pair by an edge. Without a relevant oracle result, the final messages for x and y have to differ. This is the complete graph case of the one-message equality problem in [de Wolf, Theorem 8.5.1](https://homepages.cwi.nl/~rdewolf/publ/qc/phd.pdf#page=165). [Briët and coauthors, Section 2.1, Lemma 2.1](https://drops.dagstuhl.de/storage/00lipics/lipics-vol044-tqc2015/LIPIcs.TQC.2015.206/LIPIcs.TQC.2015.206.pdf) also explain the classical relation to graph coloring. Their communication models do not include a Byzantine recovery protocol or this challenge’s ideal hash.

With a free choice of the final 64-byte input, excluding even 31 earlier values leaves more than 2^511 possibilities. A fixed-size final message needs at least 512 bits. When message length is visible, all payloads of 0 through 63 bytes together still fall short. In the worst case someone must use at least 64 bytes or wait. Earlier traffic that already depends on the target has to be included in the evidence budget.

## What a finite ideal hash changes

The [CRH model](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/cryptographic-model.md#crh) supplies an injective partial assignment into 2^256 digests. The adversary chooses fresh values. In particular, it can give different inputs equal short prefixes. A fair request for an unfixed key may remain unanswered if all digests have been assigned.

Suppose the common table has s assigned entries. For each candidate, simulate the sender up to its first binding message. Let q be an upper bound on the number of new distinct keys needed per candidate. Include any necessary candidate-dependent setup and verification queries in the budget, or leave enough space to extend the table through those checks.

Choose m possible candidates satisfying

```text
s + m q ≤ 2^256.
```

Replay their finite computations, maintaining one private bookkeeping table across simulations. Give each new requested key an unused digest and reuse previous assignments for repeated keys. This works even if the next query depends on earlier answers. For a single execution use only the assignments actually requested in it. This projection satisfies [CrhFixable](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Crypto/CRH.lean#L80-L95). No execution puts unrequested entries into its oracle. No total injection from arbitrary strings is assumed.

Under this common choice, identical final messages leave the observer with identical answers to any common verification queries. The observer cannot see which requests another participant made. If a candidate-dependent query is required by the observer, its local input must be held fixed in the two histories being compared. Binding therefore needs at least m different final messages. The same reasoning applies to random encodings under a zero-error requirement by fixing supported outcomes.

For an empty initial table, one distinct query per trial leaves a 256-bit lower bound. Even a budget of 2^28 fresh keys per trial leaves 228 bits. The latter budget is an illustration, separate from both the simulator event limit and the 2^128 limit on Byzantine requests in fair traces. To rule out a payload of at most one byte, it suffices to run 258 alternatives, since the empty string and 256 one-byte strings give 257 outputs.

Even allowing a race between all six followers gives no guarantee under the same hypotheses. Require every counted vote to bind separately, with no other target-specific traffic that distinguishes two choices for that sender. Assume all six can be given compatible histories in which the same unknown target arrives after each last hint. For a common oracle assignment and fixed earlier evidence, follower i can reserve short codes for at most K different targets. Even six different codebooks together cover at most 6K targets. For K = 257, take 1,543 alternatives and budget q for the entire six-sender trial plus any necessary checks. At least one target has no short vote from anyone. This leaves open inference that only the primary can make, commitments sent before the cutoff, and decisions relying on jointly decoded votes.

The full digest can serve as a 32-byte equality test if both nodes actually obtain the digest of a canonical encoding of the value. The [injectivity theorem](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Crypto/CRH.lean#L138-L145) then supplies the binding implication. A missing callback must leave the path optional or be covered by a separate nonexhaustion proof. A raw retransmission must be available for a receiver lacking the candidate.

The [cost model](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/performance-evaluation.md) is unfavorable for a new call on the critical path. Replacing 64 bytes with 32 saves 5.12 μs on the first uncontended upload and download at 100 Mbit/s. The modeled evaluation and callback consume 20.5 μs. One request per distinct candidate would require separate callbacks in the [simulator](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/simulator/src/src/resource_models/functionality/crh.c#L32-L49). The [scheduler](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/simulator/src/src/simulator_core/node_runtime/node.c#L84-L100) services those callbacks ahead of ordinary messages. [Submission b94e35c4](index.md#s-b94e35c4) previously identified the callback cost.

## What if the sender already saw every candidate?

Consider a separate coding problem where the earlier hints encode a set S of n candidate values from a universe of M. Any member can be chosen after the hints. Assume the observer must recover the exact selected value from this sender’s hints and final code alone.

Let H count the possible hint transcripts, including order and lengths. Let K count the possible final messages. For a single hint transcript there are at most K possible decoded values. Every candidate set producing that transcript lies inside this block. With n distinct elements there are at most C(K,n) such sets. Thus

```text
H C(K,n) ≥ C(M,n).
```

If K is smaller than n, no scheme of this form works. This is the [counting bound](papers.md#covering-bound) for [covering designs, Gordon and coauthors, page 1 and Theorem 1](https://arxiv.org/pdf/math/9511224#page=1). It applies to an exact dictionary. It does not address arbitrary oracle descriptions of an entire set or extra receiver knowledge.

With one fixed byte for the final reference, K is 256. If all 31 entries can be chosen, the 512-bit universe requires at least 15,627 bits of earlier information, or 1,954 bytes at fixed length. Even if five other fixed proposals are supplied for free, choosing among 26 remaining unknown entries requires 13,106 bits, or 1,639 fixed bytes. A literal dictionary of 31 full 64-byte entries takes 1,984 bytes. These are information budgets before packet headers and timing. If the receiver can also see the length, include the empty message and all shorter codes when counting K. See [finite lossless coding](papers.md#finite-lossless). The [data file](COMMONS.md#file-binding.json) includes the Python calculation under `source`. Save the decoded string as `bounds.py` and run `python3 bounds.py`. The calculator uses integer counts for 8,060 combinations of alphabet width, message length, length visibility and dictionary size.

Three early frames can distribute those bits in different ways. No frame can reveal arbitrary fresh input that the sender has yet to receive. If the primary's value lies past every responder’s last hint, the first argument applies independently to each responder required to bind its own vote. It does not require an algorithm to use any particular sender.

## Why an unconditional early promise is different

An honest primary knows its own unique advertisement x. It can interpret an honest follower’s “I irrevocably voted for your advertisement” after the follower validates the actual advertisement. A promise sent after an empty opening independent of x cannot certify having seen it. If the primary would return either x or y without any responding message from that follower depending on the choice, the [six-response argument](six-response.md) applies under its compatible-history assumptions.

A more subtle problem arises when a follower sees x but two other parties saw y. Assume a seven-response decision on x with five explicit followers and one special follower e. Also allow an ordinary decision on y by a group of five including 0 and e. Suppose two other voters in that group can send their final acknowledgments using e's ambiguous message, and a final receiver may require a direct value-specific confirmation from e. Assume common prior histories, including hints and compatible oracle observations. Write a, b, c, d, g for the other five followers.

* In a middle execution, faulty 0 and a show x to e, d and g and supply y traffic to b and c. Let e emit the message for x. By hypothesis it is also compatible with y. Let b and c acknowledge y before getting any binding correction. Then 0 and a stop. Take a finite supported return v at d after a fair continuation.
* With faults 0 and e, genuine a can see y traffic from 0, e, b and c and decide y. Faulty e can provide the exact confirmation to a while replaying its middle behavior toward b, c, d and g. Delay additional messages from a and 0 to the replayed parties until after v. Agreement forces v = y.
* With faults b and c, genuine 0 can see the seven responses for x from the honest participants and the two faulty voters. Faulty b and c can still replay the middle behavior to e, d and g. Delay additional messages from 0 and a to them until after v. Agreement forces v = x.

This contradicts x ≠ y. It is essential that b and c can acknowledge before binding e to y, that their acknowledgments remain usable and that the needed openings can be replayed. Requiring an ordinary honest voter to check a later complete disclosure changes the premise. Restricting the symbol to the primary’s own inference while other recipients wait for binding data is another option. Neither option gives a free ordinary vote to every receiver.

## A reversible change to the frame

[Earlier whole-entry references](submissions.md#s-a7704e29) already avoid repeating a validated value. [Short candidate lookup](submissions.md#s-fe1de47f) can assist selection before the separate exact vote. [Pre-nomination](index.md#s-5d53ad68) can make the final signal empty when it refers to one previously fixed choice.

For a [48-byte partial entry](side-information.md), the remaining 16 bytes plus an index fit in 17 bytes. There are 160 × 256^16 messages of the first shape. All byte strings of lengths zero through 16 together are too few. A 17-byte code suffices. A protocol can swap the following payload families before applying its normal wire frame.

* A key byte from 80 to 239 followed by exactly 16 bytes.
* The same string preceded by bytes 253 and 19.

Swapping the families twice restores the input, including any pre-existing ordinary message of the shorter shape. Keep the map confined to one message layer. A second application at a nested layer would undo it. The vote resolution, late confirmation and recovery rules can then stay unchanged. This saves two bytes on the long key’s common shape. It provides no guarantee about a target outside the hint stream.


**Continue** · [Try the frame on 444,672 constructed inputs](experiments-latency.md#part-wire-experiments) · [Who supplies missing data after a return?](leads.md#after-output) · [Where the dictionary argument stops](leads.md#final-code)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
