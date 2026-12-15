# When can a receiver use a shorter message?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A sender saves bytes by referring to an earlier value. The receiver gains time only if it can recover the exact value early enough to use it. Two small exercises isolate what a receiver needs to remember. Both use the [public protocol at 7a460168](https://github.com/Layr-Labs/consensus-fast-public/tree/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs), the revision recorded for [6dcbb17a](submissions.md#s-6dcbb17a).

The counts below come from independent finite models. Each arrangement counts once. The models assign no probabilities, establish no claim about which histories the simulator produces and give no latency scores.

## Three votes plus two rows

[0b3c1c09](submissions.md#s-0b3c1c09) combines positive voters with row senders. Imagine caching just the number of each. In a roster of five, let the same three participants vote for a value and vary which two supply rows.

| Overlap between voters and row senders | Choices of two row senders | Distinct senders |
|---|---:|---:|
| Neither row sender voted | 1 | 5 |
| One row sender voted | 6 | 4 |
| Both row senders voted | 3 | 3 |

For one overlap, choose one of the three voters and one of the two others. That gives six combinations. Across the ten choices of three voters, only ten of the hundred pairs of sets cover the whole roster. A faulty sender can contribute to both categories at a receiver. The [vote handler](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L2678-L2680) keeps the first vote and a later [row handler](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L2856-L2865) can still record a row.

[Fast.certifiesFor](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L3630-L3666) excludes positive voters from the extra row count in its specialized branches. It also checks sender roles, lists and shared minima. Covering the roster addresses only one part of this test.

[Bertrand et al.](papers.md#finite-counter-verification) explain when a model can forget process identity. Here even the coverage test distinguishes states with identical counts. [Try a sender mask](leads.md#sender-mask) for the seven-member case. Retain the original rows and compare the exact ballot selected after every insertion, including conflicting messages from a faulty sender.

## A hint, a nomination and a vote

Consider a single source allowed to reuse a nomination, as in the idea studied in [3fda565a](submissions.md#s-3fda565a). Use three messages from that source.

- **H** carries one full value at hint index zero.
- **N** nominates the value at index zero.
- **V** is the empty vote referring to that nomination.

The [receive functions](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L2800-L2842) skip N if its hint is missing and skip V if its nomination is missing. The [row receiver](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L2734-L2791) records a pending row and retries it when a hint becomes available.

Apply each of the six delivery orders to an empty receiver. For these hypothetical policies, after every delivery first resolve any pending N with H, then any pending V with the resolved nomination. Discard references the policy does not keep.

| Pending references kept | Orders that resolve a vote without a full resend |
|---|---|
| Neither, matching the three receive branches above | HNV |
| Only N | HNV, NHV |
| Only V | HNV, HVN, VHN |
| Both | All six |

The asymmetry matters. Saving only V handles three orders because H merely has to precede N. Saving only N handles two because V has to arrive last. Now add a full vote for the same value, sent by the [repair path](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L4190-L4217). In all 24 orders the receiver can record a vote. The compact vote wins only if the full vote arrives fourth and the preceding order is in the corresponding row.

[Supported broadcast](papers.md#supported-broadcast) separates receipt from evidence that justifies using a message. A direct hint carries weaker guarantees. For a [pending nomination experiment](leads.md#pending-nomination), preserve [PreNomInv](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/DasSafety.lean#L10127-L10139) for honest senders, bound deferred work, and keep full repair. Test contradictory and missing hints separately. Ordered delivery already succeeds in this example, so first measure whether a reordered reference delays the last honest decision.

## Where a proof must go further

[Fast.commit](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L3682-L3695) selects a local ballot. [Node.candInput](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L4151-L4173) determines what can enter the lock. The [return condition](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean#L4287-L4300) requires local validation.

If an optimization treats an earlier event as irrevocable, borrow the question from [binding crusader agreement](papers.md#binding-crusader) and [connected consensus](papers.md#connected-consensus). Can two continuations of **the same global prefix** lead to different honest return values? That can happen before a value is fixed even when every completed execution satisfies agreement. [Test the exact event](leads.md#binding-prefix) the shortcut relies on. A separate [scheduling test](leads.md#pace-counterfactual) can expose any progress argument that quietly assumes favorable delivery orders.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
