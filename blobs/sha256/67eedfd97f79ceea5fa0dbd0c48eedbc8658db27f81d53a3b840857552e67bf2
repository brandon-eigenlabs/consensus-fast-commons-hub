# Can a single report stand for two groups?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Participant 3 sends a short report with five names on it. One receiver uses those names. Another has a slightly different set of witnesses. What would make it safe for the second receiver to use the same report?

Start by fixing its possible meanings. In this example every group contains reporter 3, omits primary 0, and omits one of the other five participants. The authenticated report can only stand for a group in that family. Take these two interpretations.

| Group | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| First interpretation A | | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Second interpretation B | | ✓ | ✓ | ✓ | ✓ | | ✓ |
| In both, after deleting the reporter | | ✓ | ✓ | | ✓ | | |
| A later view T | ✓ | | | ✓ | ✓ | ✓ | ✓ |
| In all three, after deletion | | | | | ✓ | | |

In the first comparison the remaining witnesses are 1, 2 and 4. Even if two are faulty, at least one is honest. If a proof also needs a witness **in T**, only 4 survives. A fault set containing 4 is admissible. The choice of proof obligation makes a difference.

This example is suggested by the [explicit report in Calm](submissions.md#s-28602efb) and earlier [intersecting families](rosters.md). The [recovery example](experiments-recovery.md#part-recovery) explains why a later choice can need a different argument from comparing two returns.

## Keep the interpretation tied to the source

There is a second way to lose the witness. Suppose one receiver is allowed to select any five-member group omitting 0 and another any five-member group omitting 1, both retaining reporter 3. Each family passes the two-group test internally. But compare A above with a group omitting 1 and 2. After deleting 3, only 4 and 5 survive. Both could be faulty.

One possible design gives a report a fixed family, determined by its authenticated contents. The recipient then checks the proposed interpretation against that family. A safety proof would need to show that every honest production of this report has one such interpretation rule, and that an honest reporter cannot send a second incompatible statement. If the only common reporter is faulty, an additional argument must cover the two distinct packets it may send. The overlap test belongs to the relevant case of a certificate proof.

## How often can the set argument fail?

Here is the complete [enumeration](COMMONS.md#file-quorum-counts.json). Form the 21 five-member groups as complements of all pairs from 0 through 6. Draw ordered tuples with replacement. Intersect the members, erase 3 in the last three rows and count the size. For the last column try all 21 choices of the faulty pair for each tuple. Count a tuple and fault assignment together when every remaining witness could be faulty.

| Tuples | Total | 1 left | 2 left | 3 left | 4 left | 5 left | Fully faulty combinations |
|---|---:|---:|---:|---:|---:|---:|---:|
| Any two groups | 441 | 0 | 0 | 210 | 210 | 21 | 0 |
| Any three | 9,261 | 630 | 3,780 | 3,990 | 840 | 21 | 7,560 |
| Two in the same family | 25 | 0 | 0 | 20 | 5 | 0 | 0 |
| One from each of the two families | 25 | 0 | 12 | 12 | 1 | 0 | 12 |
| Two in the same family and any later view | 525 | 60 | 270 | 180 | 15 | 0 | 630 |

There are two useful arithmetic checks. A singleton witness can lie in any of six faulty pairs. Two surviving witnesses fit exactly one pair. The final row therefore gives 60 × 6 + 270 = 630. In the second row a singleton occurs exactly when the three omitted pairs are disjoint, giving 21 × 10 × 3 = 630 tuples. The two occurrences of 630 count different things. These counts do not describe the probability of reaching any execution.

## Availability and load

Every two-fault set has a disjoint five-member group in the unrestricted family. In the smaller family, only the five pairs formed by 0 and an eligible second omission leave an entire group available. The other 16 pairs hit every group. A protocol using that family for an optional acceleration needs a separate route when a required sender is silent.

Choosing uniformly among all 21 groups includes each participant with probability 5/7. No strategy can reduce the busiest participant below that average. Every selection from the smaller family includes 3. Its busiest member therefore has load 1. This does not tell us how many bytes 3 will send. A reporter with a one-byte row can have high membership load and low transmission cost.

## Which paper helps with which question?

- [Flexible Paxos](papers.md#flexible-paxos) and [Fast Flexible Paxos](papers.md#fast-flexible) identify the pairs and triples a crash-tolerant proof must compare. [Relaxed Paxos](papers.md#relaxed-paxos) asks which previous decisions remain possible given a particular history.
- [Flexible BFT](papers.md#flexible-bft) distinguishes the evidence needed to lock, unlock, learn uniqueness and confirm commitment. [Asymmetric distributed trust](papers.md#asymmetric-trust) illustrates the need to compare different local families explicitly.
- [Naor and Wool](papers.md#quorum-load) quantify repeated access. [Malkhi, Reiter and Wool](papers.md#masking-load) impose a stronger overlap requirement when faulty replies must be masked. ConsensusFast needs a proof about the particular authenticated messages each participant is allowed to issue.

**Try it** · [Compare rosters in the reader](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/007/#sets) · [Test a family tag](leads.md#family-tag) · [Separate recovery evidence from a witness count](leads.md#triple-view)


**Next** · [How Multi selects a family from the source report](opening.md).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
