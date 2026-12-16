# Counting short marked votes

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Relay](submissions/01d52cd0.md), [Packed](submissions/42bb3623.md) and [an independent compression entry](submissions/188b4c04.md) received the same official score of 121,618,368 ns. Different claims about the wire format can lead to the same score. One of those claims can be checked against a pinned source tree.

## What is being counted?

The [independent entry’s attribution](https://api.yukon.org/api/submissions/188b4c04-e9fb-437f-b255-2f7a5ff05c86/attribution) names Relay as a dependency. Line 11 of the submission note describes a change from 85 to 250 compact cases. For the named [Relay revision](https://github.com/Layr-Labs/consensus-fast-public/commit/cd346d0fefbed6ef1473267993d69f0ccf7a0024), **237 of the 256 possible first-byte values** yield a 64-byte protocol payload in the following experiment.

Take a positive vote with a 64-byte serialization after [the rank transformation](https://github.com/Layr-Labs/consensus-fast-public/blob/cd346d0fefbed6ef1473267993d69f0ccf7a0024/submission/ConsensusCandidate/Specs/Das.lean#L1429-L1431). Send it as a full, marked vote. Exclude the paths that replace a whole vote by a reference to the sender’s own proposal, a hint or a symbol.

1. [The vote encoder](https://github.com/Layr-Labs/consensus-fast-public/blob/cd346d0fefbed6ef1473267993d69f0ccf7a0024/submission/ConsensusCandidate/Specs/Das.lean#L1697-L1705) uses 64 bytes directly for values 0 through 124. The other 131 cases have an extra tag.
2. [The marked exchange](https://github.com/Layr-Labs/consensus-fast-public/blob/cd346d0fefbed6ef1473267993d69f0ccf7a0024/submission/ConsensusCandidate/Specs/ICGImpl.lean#L561-L576) restores this ordinary positive-vote shape. On these inputs the subsequent symbol, backup and hint exchanges leave the shape alone. [The composition order matters](https://github.com/Layr-Labs/consensus-fast-public/blob/cd346d0fefbed6ef1473267993d69f0ccf7a0024/submission/ConsensusCandidate/Specs/ICGImpl.lean#L661-L681).
3. [The next exchange](https://github.com/Layr-Labs/consensus-fast-public/blob/cd346d0fefbed6ef1473267993d69f0ccf7a0024/submission/ConsensusCandidate/Specs/ICGImpl.lean#L519-L532) removes the tag for 125, for 127 through 231 and for 247 through 252. This adds 1 + 105 + 6 = 112 short cases. Counting this predicate in isolation would miss the 125 direct cases.
4. [The outer framing rule](https://github.com/Layr-Labs/consensus-fast-public/blob/cd346d0fefbed6ef1473267993d69f0ccf7a0024/submission/ConsensusCandidate/Specs/RBCImpl.lean#L146-L149) escapes leading bytes 254 and 255. The compact cases avoid them. For the remaining 19 cases the first byte is the tag 125.

The calculation below varies the **first byte of the ranked value**. It reproduces the cardinalities in the two steps that determine the length for this shape.

```python
direct = set(range(125))
exchanged = {125} | set(range(127, 232)) | set(range(247, 253))
assert direct.isdisjoint(exchanged)
short = direct | exchanged
assert (len(direct), len(exchanged), len(short)) == (125, 112, 237)
assert not short.intersection({254, 255})
assert set(range(256)) - short == {126, 244, 245, 246, 253, 254, 255} | set(range(232, 244))
```

An expansion to 250 cases would add **13** relative to this source. It would be a mistake to treat 13/256 as the observed fraction of transmissions that get shorter. The proposal distribution, ranking, selection of leaders and use of short references all affect that fraction.

## What can the evidence establish?

Yukon reports a verified score for the independent entry. The public record in this edition has no source revision for that entry. The calculation verifies the named base. It leaves the new implementation’s exact exchange, the distribution of votes on its runs and the relative contribution of its three changes open.

To test the roster idea separately, count occasions on which the preferred group changes. Then count those that change an acknowledgment length. A sender can have two different group choices whose shortest acknowledgments occupy the same number of bytes. Finally check which changed deliveries reach a [receiver’s critical queue](tolerance.md#trace).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
