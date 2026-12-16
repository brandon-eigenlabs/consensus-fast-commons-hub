# Six explicit endorsements and a seventh sender

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose a seven-participant protocol tolerates two Byzantine faults. The primary can resolve an endorsement that simply refers to its advertisement. A follower may need the actual value to learn whether that endorser saw the same advertisement. What can a recovering observer prove from five disclosures?

## A check on the sender sets

[Guerraoui and Vukolić, Property 2 and Theorem 5](https://vukolic.com/RQS-DC.pdf#page=33) give a useful diagnostic. Try representing the fastest evidence by the six identities that explicitly name a value. Use the same fast set twice, which Property 2 permits.

- Both fast sets are {0, 2, 3, 4, 5, 6}.
- A recovery set is {0, 1, 2, 3, 4}.
- Their common identities are {0, 2, 3, 4}. Two possible fault sets {0, 2} and {3, 4} cover the intersection.

That model of the evidence fails Property 2. The two fault sets belong to different possible histories. No history needs four Byzantine participants. Counting all seven senders instead leaves five common identities, which two pairs cannot cover. That arithmetic leaves a proof obligation. What durable fact did participant 1 contribute, and can every recovery observer use it?

The theorem concerns a particular fast consensus guarantee with distinct roles, at least two proposers and three learners, and eventual synchrony for termination. The calculation alone gives no lower bound on a participant’s return time in ConsensusFast.

## What evidence could survive recovery?

- [FinWhale, Definition 1 and rules on pp. 2:7–2:8](https://drops.dagstuhl.de/storage/00lipics/lipics-vol397-disc2026/LIPIcs.DISC.2026.2/LIPIcs.DISC.2026.2.pdf#page=7) uses six references at seven participants with two faults and one allowed straggler. Each names a block. When a leader equivocates, the conflicting blocks supply evidence that can change how a later validator counts possible faults. Can a mismatch between two authenticated reports establish the same fact locally?
- [Kudzu, Section 5.1, Lemmas 6–8](https://drops.dagstuhl.de/storage/00lipics/lipics-vol356-disc2025/LIPIcs.DISC.2025.42/LIPIcs.DISC.2025.42.pdf#page=12) bounds how many honest first votes can dissent from a fast result. Its own replica bound allows zero stragglers at seven with two faults. Once a faulty primary is established, which incompatible reports from distinct followers exhaust the remaining fault budget?
- [Kampa, Section 6, Table 7](https://ceur-ws.org/Vol-3460/papers/DLT_2023_paper_18.pdf#page=7) separates early return for a preferred bit from adopting that bit for fallback. With two Byzantine faults among seven, the early threshold is seven and adoption starts at three. Can all observers identify the same preferred value if the primary equivocates?
- [Vander Vos and Cason, Algorithm 1 and Lemma 2](https://arxiv.org/pdf/2608.13434#page=4) preserve a value identifier at a round transition. Their proof relies on more than five times as many replicas as faults. What must a participant record before sending its first recovery report if a full value arrives later?
- [Cohen et al., Section 2.1, condition N1](https://drops.dagstuhl.de/storage/00lipics/lipics-vol146-disc2019/LIPIcs.DISC.2019.12/LIPIcs.DISC.2019.12.pdf#page=9) compare nearby input vectors under split delivery. To test a proposed ambiguity, fix each shared honest observer’s messages, inputs and random choices. Can the two alleged executions still produce different permitted results? Their probability bound concerns synchronous binary agreement and joint halting.

## Try changing one voter

Open the [three-quorum explorer](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/013/#cover). Keep five participants in the recovery set and all seven in both fast sets. Then drop a participant in the recovery set from one fast set. Restore that participant and drop a participant outside the recovery set. Only one of the two changes reduces the intersection.

The explorer counts ordered pairs of possible fault sets of size zero, one or two. There are 29 such sets and 841 ordered pairs. For each intersection, count the common participants that the union of a pair misses. The [full table](COMMONS.md#file-covers.json) also restricts both sets to exactly two participants, as in the benchmark. There are 441 such pairs.

| Size of the shared set | Covers allowing up to two faults in each history | Covers with exactly two in each | Smallest number missed |
| ---: | ---: | ---: | ---: |
| 3 | 36 | 30 | 0 |
| 4 | 6 | 6 | 0 |
| 5 | 0 | 0 | 1 |

Here is a check by hand. For four shared participants, every cover must assign two of them to the first fault set and the other two to the second. The first pair has six choices. For five shared participants, four slots leave at least one identity outside the union. There are five choices of the survivor and six choices of the first pair, hence 30 closest pairs. A separate enumeration checked all 128 intersections against all 841 ordered pairs.

## A candidate rule for one symbolic voter

Consider a primary at 0. Participant 1 can send an authenticated message referring to the first advertisement from 0 that it accepted. The message leaves out that proposal’s bytes. For an honest primary this is easy to interpret. The hard case is an honest participant that receives a different value from 0. This is a design question for [binding](concepts.md#binding), even if every packet is authenticated.

One possible rule requires the primary’s advertisement and vote for the same value x, the symbol from 1 and an explicit endorsement of x by each participant from 2 to 6. An honest explicit endorser can mark x only when its actual vote is x and it saw the advertisement for x. Keep these facts frozen. Allow recovery to ask each follower for the marked value or an explicit statement that the follower made no such mark.

If 1 is honest and marked another value, then 0 must be faulty. At most one of the five explicit followers can also be faulty. Consequently at least four of them honestly marked x. If 0 is honest, an honest 1 using the symbol must instead have marked x. The distinction is useful because the recovery code can test *agreement of reports* without knowing which case actually occurred. Delivery of an unmarked report helps rule out a possible shortcut. Silence supplies no such information.

The counting test leaves several obligations open. A proof has to cover a faulty symbol sender, ordinary certificates that use different rosters, an honest node which never receives a faulty party’s report, late explicit retransmissions, and the recovery candidate of the symbolic voter itself. Check that the new rule preserves external validity and progress in each case. This page describes an investigation. The calculation above does not certify an executable rule.

[Research questions](leads.md) · [Bibliography](papers.md) · [Latest competition studies](submissions.md) · [Library home](README.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
