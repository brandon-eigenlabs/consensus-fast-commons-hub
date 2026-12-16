# What does a matching fragment tell a receiver?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose x is `00`. Participant 1 sends the first bit of its vote and 2 sends the last bit of its vote. Both bits are 0. If the two honest participants chose the **same** value, it must be x. But 1 could have voted for `01` and 2 for `10`. Both bits would still be right for x.

This difference matters for a proposed extension of [the deferred vote](submissions.md#s-505094bd). If the only case a proof must exclude is two honest voters agreeing on a rival y, complementary fragments may suffice. If a slower party needs someone who actually voted for x, it needs more evidence. [Try all 256 ways to assign one bit to each of two senders](coordinates.md#tables). [Change the labels yourself](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/024/#coordinates).

<a name="checks"></a>
## Five comparisons from the literature

Each row asks what supplies the link from a small message to a full value. The required evidence differs across the five protocols.

| Paper | What the receiver can use | Scope of the inference |
| --- | --- | --- |
| [Fitzi and Hirt, §3](https://crypto.ethz.ch/publications/files/FitHir06.pdf#page=4) | A participant broadcasts a random key and hash. Participants compare these pairs to their inputs and broadcast the comparison vectors. | Different honest inputs are unlikely to yield identical vectors. A collision is possible. [§1.4](https://crypto.ethz.ch/publications/files/FitHir06.pdf#page=2) also explains the danger of letting a faulty broadcaster choose the hash alone. |
| [Liang and Vaidya, Algorithm 1](https://arxiv.org/pdf/1101.3520v1#page=7) | In a size n − t group, every pair reports a mutual match. At least n − 2t members are honest. | [Lemma 2](https://arxiv.org/pdf/1101.3520v1#page=9) uses the coordinates at those honest indices to identify one common input for that generation. The protocol includes checks by processors outside the group. |
| [Patra, Lemma 22](https://crypto.ethz.ch/publications/files/Patra11.pdf#page=7) | The proof derives one common message in a first group. A member of the next group has t + 1 neighbors in the first and can rely on at least one honest comparison. | This establishes the next member’s **own coordinate** if it is honest. The final group uses 2t + 1 neighbors to obtain at least t + 1 honest coordinates. [Figure 1](https://crypto.ethz.ch/publications/files/Patra11.pdf#page=8) shows how both directions of each comparison enter the graph. |
| [Civit et al., §6.2, Theorem 3](https://drops.dagstuhl.de/storage/00lipics/lipics-vol281-disc2023/LIPIcs.DISC.2023.13/LIPIcs.DISC.2023.13.pdf#page=16) | The receiver checks proofs for t + 1 distinct indices under one hash. Each proof links that index’s symbol and the hash to a valid proposal. | DARE-Stark uses proof correctness and collision resistance to conclude that all symbols belong to one value. The receiver can then decode it. |
| [Mizrahi Erbes and Wattenhofer, §5.2, Theorem 5.4](https://arxiv.org/pdf/2502.02320v3#page=14) | Two receivers each find n − t indexed matches to their own values. At least n − 3t honest senders are in both groups. | In PRA these coordinates identify one value. A shared sender fixes **one symbol** seen by both receivers. Its entire vote need not be either receiver’s value when a single coordinate is ambiguous. |

The first two comparisons use synchrony. Patra’s graph requires asynchronous broadcast of the checks. DARE-Stark relies on cryptographic proofs. In the last comparison, [reliable agreement](https://arxiv.org/pdf/2502.02320v3#page=5) requires progress when all honest parties acquire a common input. None of these steps by itself supplies a full ConsensusFast recovery protocol.

<a name="one"></a>
## Why the two set counts differ

Set n = 7 and t = 2. Among five mutually checked participants in Liang and Vaidya’s construction, at least three are honest. Each of those three has compared the others’ symbols against its own codeword. All three codewords agree at those three indices.

In PRA each of two receivers may have its **own** five senders. Only one honest index is guaranteed to be in both sets. A code for which one coordinate determines the input must encode enough information in that coordinate to distinguish all eligible inputs. The [two lines meeting at index 2](fragments.md) show what fails if the receiver instead uses a code requiring two coordinates for that particular test.

The same paper takes a different route in [Lemma 5.6](https://arxiv.org/pdf/2502.02320v3#page=15). An earlier stage limits how many distinct values honest parties can output. For each competing value the code bounds how many indices agree with the target. Counting the possible pairs of rival value and matching index then bounds how many honest senders can mislead a receiver. A bound of this kind needs a restriction proved by the protocol. Seeing few candidates in one sample gives no such guarantee.

<a name="applications"></a>
## Where does the missing information come from?

* **At a single sender.** [Bridge](submissions.md#s-6e19a967) combines a previously announced prefix with a later suffix. A proof must connect both parts to that sender’s selected value. A [four-byte lookup](submissions.md#s-fe1de47f) can also help choose what to vote for if the vote still identifies the full value.
* **Across senders.** [The coded halves experiment](submissions.md#s-6b369eea) describes a deterministic choice from pairs of lists. It needs two honest reporters whose lists lead to the same choice. Both production attempts stopped at setup, so this comparison uses the submitted description. Ask what enforces that common choice before using two half-values as evidence.
* **At a slower receiver.** A state message might supply a complete value later. Establish that an honest participant will still send it after a fast return. [Earlier hint packets](submissions.md#s-53cca95d) can be delayed past the index that refers to them.

The [safety contract](https://github.com/Layr-Labs/consensus-fast-public/blob/a3079d97650f9dc2a7d59726521b7892e4a81bdf/Consensus/Requirements/Safety.lean#L8-L22) requires agreement and a proposed value locally validated by the returning honest participant. Having a matching pair of bits, having an honest voter for x and meeting those return conditions are three different claims.

[Which pairs exclude a common rival?](leads.md#fragment-agreement) · [Which labels force an honest source?](leads.md#fragment-origin)

[What fails with two unresolved votes?](two-symbols.md#example) · [How many labels do we need?](coordinates.md#bound)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
