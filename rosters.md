# How many groups can use the same report?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A short report can tell a receiver that one participant has stopped looking for a direct vote. Leaving out the group identifier can save a byte. Accepting the report for several possible groups may also let the sender act sooner. Those are different experiments. Both require an argument about what happens if two honest receivers interpret the report differently.

## The smallest example worth counting

Write a roster as the set of people whose evidence the receiver wants to combine. Suppose there are seven people, at most two faulty, and a proposed roster always has five members. Designate one reporter, say 5. Every permitted roster includes 5. Suppose its report carries no candidate list. In this design we want **at least three other people in common** between any two rosters that can use it. Then at least one of the three is honest, even if 5 is honest and both faults are elsewhere.

Represent a roster by the **two people it omits**. Each omitted pair comes from the six people other than 5.

| Omitted on the left | Omitted on the right | Shared people other than 5 | Meets the test? |
| --- | --- | --- | --- |
| 0, 1 | 0, 1 | 2, 3, 4, 6 | Yes |
| 0, 1 | 0, 3 | 2, 4, 6 | Yes |
| 0, 1 | 2, 3 | 4, 6 | No |

Two rosters meet the test exactly when the omitted pairs intersect. To see why, start with the six other people and subtract the union of the two omitted pairs. If the pairs are disjoint, only two people remain. If they share an endpoint, at least three remain.

This is the two-element case of [Erdős, Ko and Rado](papers.md#erdos-ko-rado). Five is the maximum number of different rosters one reporter can cover under this test. For a direct proof, start with two different pairs ab and ac. Every additional pair contains a or is bc. If bc appears, no further pair can meet all three. Otherwise all pairs share a and there are at most five. Taking all pairs that contain 0 realizes five rosters.

## An exhaustive check

We enumerated all 15 omitted pairs and every subset of the 15. The empty set is included. For each choice we checked all distinct pairs of rosters both ways, once by counting shared people other than 5 and once by intersecting omitted pairs.

| Number of rosters selected | 0 | 1 | 2 | 3 | 4 | 5 | 6 through 15 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Families passing | 1 | 15 | 60 | 80 | 30 | 6 | 0 |

Of 32,768 choices, 192 pass. Each of the six largest families has one person who is omitted in all five rosters. You can reproduce the table with the [enumeration data](COMMONS.md#file-intersections.json). Entries in `largest` use zero-based indices into `groups` and `omitted_pairs`. Replacing the reporter by a different person just permutes the labels.

A family can pass this test and still be useless with two silent senders. If 5 is silent, **none** of the rosters in its family can complete using 5’s report. A live protocol needs an alternative. [Malkhi and Reiter](papers.md#byzantine-quorums) distinguish overlap for consistency from availability under failures.

## What the competition tried

- [48487466](submissions.md#s-48487466) used two designated senders. [Its definitions](https://github.com/Layr-Labs/consensus-fast-public/blob/c65aa48350d31d50400dd09b644be6eeb4781a50/submission/ConsensusCandidate/Specs/Das.lean#L2524-L2553) list five possible groups for 6 and four for 5. In each group one identity has the short role. The [overlap lemma](https://github.com/Layr-Labs/consensus-fast-public/blob/c65aa48350d31d50400dd09b644be6eeb4781a50/submission/ConsensusCandidate/Specs/DasSafety2.lean#L1049) supplies a weak quorum without that reporter. A [later proof step](https://github.com/Layr-Labs/consensus-fast-public/blob/c65aa48350d31d50400dd09b644be6eeb4781a50/submission/ConsensusCandidate/Specs/DasSafety2.lean#L1232) picks an honest witness.
- [45176d76](submissions.md#s-45176d76) introduced a [guarded comparison](https://github.com/Layr-Labs/consensus-fast-public/blob/06a61826b15a9cb49b61ec6567a5316d1dff8c57/submission/ConsensusCandidate/Specs/Das.lean#L3032-L3055) with at least four matching votes and an explicit row. [a9f60be6](submissions.md#s-a9f60be6) later [turned off the ambiguous interpretation](https://github.com/Layr-Labs/consensus-fast-public/blob/55f90f1ae271d142d13844c0c0e6d0d0918a736e/submission/ConsensusCandidate/Specs/Das.lean#L2516-L2536). An explicit group can make the rest of the certificate easier to use.
- [69b6e091](submissions.md#s-69b6e091) describes the five-group construction with reporter 4 and common omission 0. [d22f3555](submissions.md#s-d22f3555) describes a smaller family, also with reporter 4. Both received official scores. Neither was promoted. The studies distinguish wire savings from the measured changes to the full protocol.

## What a reusable report still has to prove

A common honest identity helps only if its two contributions constrain the same decision. A proof must track the sender, its actual report and which full lists, prefixes or direct votes the receiver can count. Reusing a report cannot create another voter. When two certificates take different branches, describe the fact the shared witness must preserve across those branches. The [fragment example](fragments.md) shows how one shared sender can be insufficient.

One experiment would let a designated participant send an **explicit** roster while it waits for a second proposal. A receiver could recognize certain rosters as members of a larger family. This separates flexible interpretation from the choice to send an empty payload. Test the extra byte and the earlier release separately, under the same schedule.

[Calm](submissions.md#s-28602efb) tries this idea in a complete submission. The [next example](quorums.md) examines what can go wrong if the original report does not pin down its family.

**Continue** · [Question about flexible reports](leads.md#roster-release) · [Intersecting families](concepts.md#intersecting-families) · [What recovery must remember](experiments-recovery.md#part-recovery)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
