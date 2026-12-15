# Can the primary save its sixth response?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A participant at the head of the broadcast order receives responses before everyone else. In a seven-node unanimous run it can still finish last because it has six responses to process. Dropping one response would appear to save 40 μs. With authenticated point-to-point messages, one missing response also creates an ambiguity for recovery.

This is a conditional argument about potential changes to a primary-based fast path. It uses neither an honest-proposer validity condition nor signatures. It does not claim a lower bound for every admissible protocol.

## Two return histories

Fix seven identities, two static Byzantine faults and primary 0. Let 6 be the participant whose response might be skipped. Consider two successful two-wave histories P and R in which 0 returns distinct values x and y respectively. A response means a message that may depend on a remote opening. Independent announcements, local validation hints and unconditional promises can precede it.

Assume the following.

* Participant 6 has the same independent opening behavior in both histories. Every contribution from 6 needed for 0’s return can be sent independently of remote openings. Later deliveries involving 6 can be postponed.
* The independent first-wave sends of 1 through 4 are compatible across the two histories. Their required responses may use first-wave deliveries and local validations, but need no remote response. The same holds for 5 in whichever reference history is being completed. In particular, a validation hint from 6 must not be relayed through anyone else after a second network hop in a way that depends on 0’s proposal.
* A faulty participant may reproduce different histories to different recipients in its own name. The reference prefixes permit the local choices and consistent oracle outcomes used below. After the finite mixed prefix, a supported fair continuation with all honest proposals gives a finite return at 6. For the precise assumptions on fair continuation and the ideal interfaces see the [model checks](wave-assumptions.md).

No party outside 0 needs to return in P or R. The two histories need not use the same five responses. The same identity 6 must be skippable in both.

## A witness who cannot distinguish x and y

| Execution | Fixed faults | Required behavior |
| --- | --- | --- |
| Middle | 0 and 5 | Send the P openings to 1 and 2, the R openings to 3 and 4, and nothing to 6. Let 1 and 2 emit their P responses and 3 and 4 their R responses. Then let 0 and 5 remain silent. |
| Left | 3 and 4 | Supply P traffic to honest 0 and 5. Reproduce Middle toward 1, 2 and 6. |
| Right | 1 and 2 | Supply R traffic to honest 0 and 5. Reproduce Middle toward 3, 4 and 6. |

In Middle the honest participants can exchange any required common openings. Before delivering cross-group responses, arrange each participant’s required first-wave deliveries and local validations. Continue to a supported finite return v at 6.

In Left delay additional traffic from 0 and 5 to 1, 2 and 6 until after v. The genuine 1 and 2 can send their P responses to 0. The faulty 3 and 4 can supply their P messages to 0 and 5 while reproducing their Middle behavior to the remaining honest participants. Honest 6 can supply any required independent packets. This gives 0 its P return x and 6 its Middle return v. Agreement forces x = v.

The symmetric arrangement in Right gives 0 the R return y and 6 the same return v. Thus y = v too. This contradicts x ≠ y. Each execution uses one fixed fault assignment, and each equality compares two honest returns within a single execution as required by [Agreement](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Requirements/Safety.lean#L8-L16).

## A sampling consequence for returning 0’s own value

Consider an idealized fresh-input distribution. Fix the proposals of 1 through 6, their pre-validation opening choices and the order of the 31 values in 6’s remote-validation batch. Five entries are the proposals of 1 through 5. The other 26 positions comprise 0’s input and 25 private values. Assume these 26 assignments are exchangeable, and all hypothetical histories under comparison meet the compatibility conditions above. Shuffling which of these 26 values belongs to 0 leaves 6’s local opening unchanged. Other participants can receive different validation batches in the reference histories.

Two different choices of 0’s value cannot both permit 0 to return its own value while skipping a response from 6. The probability of that shortcut is therefore at most 1/26. By a union bound over the six peers, even selecting the skipped peer adaptively gives at most 6/26. In a hypothetical suite of independent runs, there are 15 honest-behaving fault pairs for which 0 is required to return. The chance of succeeding this way in every such run is at most (6/26)¹⁵, about 2.8 × 10⁻¹⁰.

The [workload](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/performance-evaluation.md#workload-and-fault-model) supplies the batch sizes. Exchangeability and independence in the calculation are separate assumptions. The number is not a probability statement about the fixed development or graded seeds. The argument also leaves open value-selection strategies that sometimes return a value other than the primary’s input.

## Timing consequence

Assume that all 31 validations precede any ordinary remote opening at each responder. The [input and message processing cost](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/simulator/src/src/resource_models/compute/compute.c#L24-L36) is 40,000 ns each in this profile. With a batch at 50,021,600 ns, the earliest response release is 51,301,600 ns. A 71-byte frame needs 5,680 ns on each of the upload and download links. Assuming six serial message handlers at the primary, the first response cannot finish all six handlers any earlier than

```text
51,301,600 + 50,000,000 + 2 × 5,680 + 6 × 40,000 + 10,000
= 101,562,960 ns including initialization.
```

The [network queue](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/simulator/src/src/resource_models/network/network.c#L22-L48) charges a shared packet header only when two earlier datagrams to that destination are still waiting for upload. Those earlier uploads already cost at least as much as the saved header. If the earliest response has a one-byte payload, ordinary 72-byte framing raises this bound by 160 ns to 101,563,120 ns. Internal sharing traffic cannot simply be credited as a response. The [priced sharing interface](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/simulator/src/src/resource_models/functionality/asks.c#L1-L21) charges three rounds before notifying the protocol.

This calculation bounds that particular response schedule. It does not address changed validation costs, prior non-equivocation evidence, other decision values or alternate ways to process independent evidence. A remaining practical opportunity is making sure an early short response is available and that no extra handlers enter the queue before all six arrive.


**Continue** · [Check the assumptions on delays](wave-assumptions.md) · [Compare first and last returns](leads.md#delivery-gap) · [What if a sender could not equivocate?](papers.md#weak-strong)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
