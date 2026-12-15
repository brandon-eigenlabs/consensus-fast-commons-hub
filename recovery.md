# What recovery must remember

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose a node sends a provisional preference for **x** as soon as a primary advertisement arrives. It can still cast a different binding vote later. Can another participant use the preference as its seventh vote?

In the version studied here, that change would break the argument that a later honest candidate must equal the early decision. The following example shows exactly where the argument runs out. It concerns a hypothetical change to [5be852ee](submissions.md#s-5be852ee). The published [unanimity rule](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3835-L3839) requires seven binding votes.

## A schedule to test

Let 0 through 4 be honest and 5 and 6 Byzantine. Every honest participant validates two distinct proposals **x** and **y**. Assume that an early preference from 1 may satisfy the amended rule at 0. A later, different vote by 1 still counts as an ordinary positive vote everywhere else. Keep the group and lock recovery rules unchanged.

| Sender | Message available to 0 | Binding vote available to 1 through 4 |
|---|---|---|
| 0 | x | x |
| 1 | Provisional x | y |
| 2, 3, 4 | x from each | x from each |
| 5, 6 | x from each | y from each |

One way to arrange the honest choices uses the [priority selectors](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3481-L3511). Give 1 its own advertisement for **y** and 0’s advertisement for **x**. After it sends the proposed preference, deliver 0’s vote before 1’s local hint. Give 2 both advertisements before 0’s vote. Let 3 and 4 see 0’s advertisement and their local checkpoints before that vote. Delay 1’s actual vote to 0. No honest identity is forged.

Now 0 can return **x** under the proposed rule. Each of 1 through 4 sees four votes for **x** and three for **y**. With no rows, neither reaches the five required by [the local commit test](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3710-L3722).

## Follow the open commitment

Assume a finite prefix lets the honest participants finish their round-zero recovery trigger. Their ordinary messages from earlier steps can still be delayed. In particular, delay 0’s full group state and its candidate. The following events concern the other four honest receivers.

1. Each reports that it made no group commitment. Deliver those four states to all four receivers. Add a report from 5 claiming a commitment to **y** by the group {1, 2, 3, 4, 5}. The claim is a message from 5 alone.
2. There are five states. Only four oppose **y**, fewer than the five needed to close it. The purported group has size five. Under [the open-list and backing tests](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3817-L3827), **y** remains open. Its backers are 1, 5 and 6.
3. The weak threshold is three. Each receiver has validated **y**. The [nonempty branch of candidate selection](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L4155-L4167) can choose **y**. A change that only affects the empty-list fallback never runs here.
4. The four honest candidates for **y** and one from 5 can support [positive marks](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/Das.lean#L3848-L3874). Four such marks plus one from 5 can support a conflicting decision at 1.

The key gap appears at step 3. A weak quorum contains an honest reporter. In this example the only honest reporter for **y** is 1, and 1 was allowed to change its mind. [The existing lemma about candidates](https://github.com/Layr-Labs/consensus-fast-public/blob/ebac57528f985cf61fa3c89c4e6b1075e8d0e5fd/submission/ConsensusCandidate/Specs/DasSafety2.lean#L1118-L1145) uses a binding vote by **every** honest participant.

This is a hand analysis with an explicit recovery-prefix assumption. A complete counterexample in Lean would have to construct a reachable execution of a precisely specified modified implementation. We have no such mechanization and make no claim of an error in the existing proofs or a general impossibility result.

## What would fix the argument?

For each proposed shortcut, ask whether the one honest member of a weak supporting set could be the sender allowed to change its mind. Excluding that sender from the supporting set raises a second question. Can a legitimate earlier commitment still provide the required support if two participants remain silent? Retaining safety by waiting forever would lose progress.

[Abraham and colleagues](papers.md#revisiting-recovery) show examples of both kinds of failure during leader changes. [Thelma](papers.md#thelma) compares the evidence available from two paths. [Ditto](papers.md#ditto) studies a handoff with different cryptographic assumptions. The useful common question is what an observer can safely infer about another participant’s earlier decision.

**Continue** · [Test a provisional preference](leads.md#provisional-recovery) · [Trace a nomination used as a reference](submissions.md#s-30d31164) · [Review recovery evidence](concepts.md#recovery-evidence)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
