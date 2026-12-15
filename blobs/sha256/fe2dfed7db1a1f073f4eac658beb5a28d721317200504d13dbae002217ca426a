# Why a backup cannot simply acknowledge four reports

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A 40 μs message handler is worth saving when it holds up the first acknowledgment of a committee. One tempting shortcut lets a backup acknowledge four of five reports while the primary is missing. Waiting for five acknowledgments at the receiver still leaves a conflict with the separate seven-vote fast path.

The example below concerns a proposed change. It gives a conditional counterexample to that combination of return rules. It does not describe a flaw in an accepted protocol.

## The two fast histories

Number the seven participants 0 through 6. Use the same initial proposals, validations and independent early sends in the two histories. Give participants 0 and 2 distinct proposals y and x respectively. Both proposals can be valid everywhere.

* In the first history, the active roster is {2, 3, 4, 5, 6}. Participant 2 sends an early acknowledgment of x after support from {2, 4, 5, 6}. Participant 3’s advertisement is present, but its ballot is still missing. Participant 4 may be the second early acknowledger. The other acknowledgers follow their ordinary checks. Given the five required acknowledgments and their supporting reports, 5 can return x.
* In the second history, 0 advertises y. All seven endorse y, enabling 5 to return y on the unanimous fast path. In particular 0, 1 and 3 can send their endorsements without seeing any of the other participants’ second-wave choices.

An early acknowledgment from 2 is the critical event. It can require participation by the backup pair, the leader and a compatible short row from 6. For this example each of those requirements must be satisfiable in the first history. The report from 6 can instead be an ordinary positive ballot if the rule permits it.

The following dependencies must hold. The first voter actions of 2 and 4 through the reports needed by 2, and the early acknowledgment by 2, must be possible with no messages from 0 or 1 and no second-wave action from 3. Here a second-wave action means one depending on a received advertisement or choice. Value hints sent by 3 while processing local validations can be common to both histories. Participants 5 and 6 must be able to produce their needed reports and complete the first history using the early acknowledgment from 2 without needing any further action from 2 that depends on 3’s ballot. The second history must be possible with only the common early actions of 5 and 6 delivered to 0, 1 and 3 before those three vote. Each history uses supported local choices.

## A delayed primary

The [message interface](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Protocol/Interface.lean#L293-L344) allows independent delivery of previously sent messages. A faulty identity may send different payloads to different recipients in its own name. Each execution below has its own fixed pair of faulty participants.

| Execution | Faulty identities | What the other participants see |
| --- | --- | --- |
| Middle | 5, 6 | Deliver the first history to 2 and 4 through the early acknowledgment by 2. Give 0, 1 and 3 the second history through their own votes. Delay the advertisement from 0 to 2 and 4 and the ballot from 3 to 2. |
| Left | 3, 4 | Let 5 and 6 play the first history. Faulty 3 and 4 supply the remaining reports and acknowledgments needed for x. Honest 2 supplies its genuine early acknowledgment. |
| Right | 2, 4 | Let 5 and 6 play the second history. Faulty 2 and 4 give them the votes for y. Honest 0, 1 and 3 supply their genuine votes. |

In Middle, faulty 5 and 6 give their first-history reports to 2 and 4 only, then stop sending. The two honest groups can finish their indicated prefixes because the early packets, including any required validation hints from 3, match. After the prefixes, continue fairly among the five honest participants, with the required validation propagation. Fix any finite supported return v at 0. Existence of such a continuation is an explicit premise here. It follows from [probabilistic termination](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Liveness.lean) once the finite prefix has been embedded in a fair segmented trace with all proposals and admissible oracle choices.

In Left, 3 and 4 reproduce their Middle histories toward 0, 1 and 2. In particular 3 may send its y ballot there and its x ballot to 5 and 6. Deliver 5 and 6’s initial x-supporting reports to 2 as in Middle. Delay their further traffic to 0, 1 and 2 through 0’s chosen return. Participant 2 need never see an x ballot from 3. Participants 5 and 6 have all five contributions for the first history, allowing 5 to return x.

In Right, 2 and 4 reproduce their Middle histories toward 0, 1 and 3. Delay the later traffic of 5 and 6 to those three through 0’s return. In Middle only the two now-faulty identities had received their early x-supporting reports. Thus 0 can see precisely its Middle transcript again. Participant 5 has the seven votes for the second history and can return y.

[Agreement](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Safety.lean#L8-L16) compares honest observations at any two points of one execution. Left forces x = v and Right forces y = v. This contradicts x ≠ y.

## What the example rules out

Requiring the same final roster on every acknowledgment does not repair this gap. Two early senders who each require the other’s vote still admit the example because 4 can be faulty in both continuations. A direct report from 3 to 5 also leaves the gap open. Participant 3 can authorize x in Left and send a different statement to 0.

A viable change must break a specific dependency. For instance, require at 2 a genuine, irrevocable report from 3 that excludes 3’s ordinary vote for y. A short conditional row can serve this purpose if its other possible uses are compatible with recovery. Another route is to tie an early acknowledgment to the same primary advertisement that the unanimous voters must endorse. That variation has a narrower opportunity when the primary is absent. Changing the unanimous rule itself would also require checking the cost to the [40%-weighted honest-behaving workload](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/docs/performance-evaluation.md#required-scenarios).

## Scope and status

The argument assumes compatible finite oracle histories. The current opening uses local validation hints before processing advertisements. A sharing request at opening binds a dealer and a tag. The [ideal interface](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Crypto/SecretSharing.lean#L145-L177) gives a recipient no proof of another party’s ballot or of a unique tag per faulty dealer. The [priced implementation](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/simulator/src/src/resource_models/functionality/asks.c#L1-L21) also charges three sharing rounds, followed by another exchange for reconstruction. No secret evaluation is needed by the indicated early actions. Delay any unused callbacks through the finite prefixes. An actual protocol relying on additional non-replayable evidence would need a separate analysis.

This is a protocol-design counterexample under the stated histories. It has no formal Lean proof. The concrete completion times are irrelevant to safety. The fair extension and a full refinement from simulator events to abstract traces have not been mechanized.


**Continue** · [An early acknowledgment from a fixed primary](acknowledgments.md) · [Try to break one dependency](leads.md#backup-missing).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
