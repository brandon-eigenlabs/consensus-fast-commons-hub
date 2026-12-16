# The vote arrived. Can the receiver use it?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A sender advertises a value and then sends a short reference to it. The [delivery rule](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/Consensus/Protocol/Interface.lean#L291-L301) checks that the message was sent. It does not require the receiver to have seen earlier packets first. Even after both messages have been sent, an honest receiver can see the reference first.

There are two questions to ask at that point. **Can I parse this packet?** Its sender, length and opcode may give a unique instruction. **Can I recover the vote?** An instruction to use slot 3 can be perfectly clear while slot 3 is still missing.

[Try three codes on four votes](predecessors.md#codes) · [Check what a repeated transmission guarantees](predecessors.md#again) · [Compare the two production entries](experiments-latency.md#part-packet-costs)

<a name="context"></a>
## Missing, stale or confirmed?

Three networking designs illustrate the distinction.

* **Stale data.** In [RFC 4224, §5.1.2](https://www.rfc-editor.org/rfc/rfc4224.html#section-5.1.2), a late update can move a header decompressor back to an obsolete reference. A late packet that leaves the context unchanged can also be decoded against a newer reference than intended. Reverse the order of two updates, then of an update and a dependent packet. An immutable slot in a named stream removes one source of ambiguity. The receiver still has to establish which slot the sender named.
* **Missing data.** [QPACK, §2.1.2](https://www.rfc-editor.org/rfc/rfc9204.pdf#page=7) gives each field section a required number of insertions. The [worked example](https://www.rfc-editor.org/rfc/rfc9204.pdf#page=36) uses dynamic entries 0 and 1 and requires two insertions. On its ordered update stream the count identifies a prefix. Receiving two separately numbered hints at positions 0 and 2 would leave a hole at 1. A vote depending on 1 must still wait or obtain the value another way.
* **Confirmed data.** QPACK also tracks what the peer [acknowledged](https://www.rfc-editor.org/rfc/rfc9204.pdf#page=8) and [limits eviction](https://www.rfc-editor.org/rfc/rfc9204.pdf#page=6) while references remain outstanding. In a different system, [Lumezanu et al., §4.1](https://conferences.sigcomm.org/imc/2010/papers/p294.pdf#page=5) let a receiver report a missing cache entry so the sender can stop referring to it. Their [deployment study](https://conferences.sigcomm.org/imc/2010/papers/p294.pdf#page=6) notes how more references could be in flight before the report arrives. Preventing the next bad reference leaves existing ones to be resolved.

For an [early hint stream](submissions.md#s-53cca95d), record the entries a vote needs, the entries installed by each receiver and the entries the sender can prove that receiver has. These sets can differ. An acknowledgment of a later phase need not establish receipt of every earlier hint. A faulty sender can also present different contents at one slot to different recipients.

<a name="timing"></a>
## When must decoding succeed?

[Kaspi and Merhav, §2](https://arxiv.org/pdf/1301.0079v1#page=6) study instantaneous codes in which two inputs can share a representation if the decoder’s observation always distinguishes them. In a bit stream, even a prefix can cause confusion. In their [lossless example](https://arxiv.org/pdf/1301.0079v1#page=18) for a uniform source, four representations average 1.4 bits, beating the 1.6 bits obtained using just three. Minimizing the number of labels need not minimize their average length. Our [packet exercise](predecessors.md#cost) gives the receiver a visible packet boundary and charges for waiting.

[Etezadi, Khisti and Trott, Figure 1](https://arxiv.org/pdf/1410.2326v1#page=3) ask when a sequential decoder must resume after a burst of erasures. It may skip W additional source vectors. In their discrete Markov model the [upper and lower bounds](https://arxiv.org/pdf/1410.2326v1#page=4) agree when W = 0. A useful question for a vote stream is which subsequent packet must work even if the previous one is unavailable. Their asymptotic error criterion and erasure assumptions give no numerical bound for ConsensusFast.

In the challenge, [delivery fairness](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/Consensus/Requirements/Fairness.lean#L77-L81) concerns messages sent by honest nodes. A vote can arrive before its hint and then be forgotten. [Repeating exactly the same bytes](predecessors.md#again) need not make the receiver process it a second time. State which stored reference, fresh message or independent recovery path closes that gap.

<a name="wire"></a>
## What did the shorter opcode change?

[Submission cec3ed03](submissions.md#s-cec3ed03) describes reversible code exchanges and a mark on an explicit vote that follows a symbolic one. Changing only the encoding of an existing reference can leave its meaning and its dependencies intact. To test a sender-specific exchange, select the inverse from the [authenticated sender](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/docs/cryptographic-model.md#L60-L64). Check every displaced payload, then change the mark separately at fixed width. Try the explicit vote before the symbol as well as after it.

[Submission 62127452](submissions.md#s-62127452) assigns the empty payload to a vote for the sender’s own proposal at 1 and 2. The acknowledgments grow. The sender identity may settle which instruction ε means. Establishing the proposal it refers to still needs evidence. A [related earlier design](submissions.md#s-a7704e29) checks whether the possible origins agree.

For each recipient, log when the packet arrived, when its exact value became known, when it became eligible to count and when the node returned. Check the [return conditions](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/Consensus/Requirements/Safety.lean#L8-L22) separately. Compare the last return across all required participants. A shorter upload can leave the same vote waiting or change which acknowledgment finishes last.

[Can a stale hint change a vote?](leads.md#context-order) · [Which sender should get the shorter code?](leads.md#usable-vote)

[Try giving a vote to the receiver before its hint](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/025/#predecessors) or [reproduce the cost and recovery examples](predecessors.md#repeat).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
