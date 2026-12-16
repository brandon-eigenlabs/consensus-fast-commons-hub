# What one shared voter can prove about a coded value

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A receiver may be able to reconstruct a value from five reports while another receiver reconstructs a different one. The key question for a shorter vote is how much information the *shared honest reporters* supply to both receivers.

## A seven-node example

Consider a proposed compression rule for seven nodes with two Byzantine faults. Each sender i authenticates one coordinate of its chosen value. An honest sender uses one value throughout. The receiver credits i toward a candidate whenever that coordinate matches. Five matching identities suffice for a local certificate. There is no full-value binding in the packet, no additional consistency exchange and no transferable proof of what another receiver saw.

Use the [polynomial evaluation idea](papers.md#reed-solomon). Encode a value as a line evaluated modulo 11. Two distinct coordinates determine the line. Let x be the line p(t) = 3 + t and y be q(t) = 1 + 2t. They differ at every participant index except 2, where both equal 5.

| Receiver | Supporting identities | Coordinates in that order | Reconstructed value |
| --- | --- | --- | --- |
| 3 | 0, 1, 2, 3, 4 | 3, 4, 5, 6, 7 | x |
| 5 | 0, 1, 2, 5, 6 | 1, 3, 5, 0, 2 | y |

Let 0 and 1 be faulty. They send coordinates for x to 3 and for y to 5. Honest 2, 3 and 4 support x. Honest 5 and 6 support y. Delay the remaining deliveries and give both receivers their candidate's validation. Honest 2 sends the same symbol in both views. Each set of five fits its line exactly, yet the two lines disagree.

Two five-member sets in a seven-member committee share at least three identities. Two may equivocate, leaving just one honest coordinate in common. A code that needs two coordinates for uniqueness cannot use this intersection argument alone. Requiring the primary to be in both sets still admits this example when the primary is 0.

This refutes uniqueness for the proposed local certificate. It does not show two final decisions in a protocol that also checks acknowledgments, nor does it show a defect in the current ConsensusFast protocol or in graded dispersal.

## Count the overlap before compressing

There are 21 choices of five participants from seven and 21 choices of two faulty identities. Check each ordered pair of groups against each fault set. For two groups of five this gives 9,261 comparisons. Exactly 630 leave one honest identity in common. The minimum for groups of sizes a and b is the larger of zero and a + b − 9. These counts describe sets. They give no probability of decisions or of running into a particular delay.

| Size of first set | Size of second | Comparisons | Minimum shared honest identities |
| --- | --- | ---: | ---: |
| 5 | 5 | 9,261 | 1 |
| 6 | 5 | 3,087 | 2 |
| 6 | 6 | 1,029 | 3 |
| 7 | 5 | 441 | 3 |
| 7 | 6 | 147 | 4 |
| 7 | 7 | 21 | 5 |

The [enumeration file](COMMONS.md#file-intersections.json) contains all of the counts and the two vectors above. The [roster calculation](rosters.md) uses a stronger intersection requirement to let one reporter omit the candidate list.

## What the published protocols check

[Jinyuan Chen's COOL, Section 4.1, equations (3)–(5)](https://drops.dagstuhl.de/storage/00lipics/lipics-vol209-disc2021/LIPIcs.DISC.2021.17/LIPIcs.DISC.2021.17.pdf#page=7) compares a pair of coordinates and tracks matching peers. The synchronous protocol continues filtering. Lemma 17 on page 17:13 concerns the surviving groups after the third phase.

[Abraham, Asharov and Chandramouli, Protocol 4.2 and Theorem 4.3](https://drops.dagstuhl.de/storage/00lipics/lipics-vol325-itcs2025/LIPIcs.ITCS.2025.1/LIPIcs.ITCS.2025.1.pdf#page=16) build asynchronous dispersal using pairwise checks, two stages of support and a completion exchange. Their two-round dissemination result on the following page starts with at least t + 1 honest holders of one polynomial and every other honest input empty. Five locally matching fragments do not establish that premise.

## Tests for a shorter vote

1. Enumerate pairs of eligible signer sets and all placements of two faults. For each pair, record the independent coordinates or whole-value commitments that honest identities bind across both views. Count a repeated coordinate once.
2. Separate an optimistic path requiring all seven votes from one requiring five. Six versus five guarantees at least two shared honest identities. Five versus five guarantees only one. Even a successful comparison of two paths leaves the delayed recovery case to prove.
3. Test reordered hints, missing fragments and a faulty primary that advertises different values. Permit a partial match to start a fetch. Credit the ordinary vote only when independent evidence identifies the exact value, then show that honest receivers can obtain that evidence without waiting for a faulty sender.

**Continue** · [Proposed fragment test](leads.md#coordinate-binding) · [COOL](papers.md#cool) · [Graded dispersal](papers.md#graded-dispersal) · [Erasure coding](concepts.md#erasure-coding)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
